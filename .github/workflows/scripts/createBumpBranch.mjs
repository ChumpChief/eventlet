// SPDX-License-Identifier: Unlicense

import { readFile } from "node:fs/promises";

export default async ({ context, exec }, dryRun) => {
    if (!context.ref.includes("refs/heads/")) {
        throw new Error("Expected a branch!");
    }
    const baseBranchName = context.ref.replace("refs/heads/", "");
    const bumpBranchName = `bump/${ baseBranchName }${ dryRun ? "-DO_NOT_MERGE" : "" }`;

    // Fail early, before creating the bump branch, if there is nothing to release.
    // (changesets v3: `changeset version` exits 1 when no changesets are pending, but
    // exit 1 is also used for all other failures, so check for changeset files up front
    // instead of trying to interpret the exit code.)
    const { stdout: changesetFiles } = await exec.getExecOutput("git", ["ls-files", "--", ".changeset/"]);
    // (Exclude README.md: `changeset init` in a derived repo tracks
    // .changeset/README.md, which is not a changeset.)
    const hasChangesets = changesetFiles.split("\n").some((line) => {
        const name = line.trim();
        return name.endsWith(".md") && !name.endsWith("README.md");
    });
    if (!hasChangesets) {
        throw new Error(`No unreleased changesets on ${ baseBranchName }; nothing to release. Add changesets and re-run this workflow.`);
    }

    // Check if the bump branch already exists
    const branchExists = (await exec.exec("git show-ref", ["--quiet", `refs/heads/${ bumpBranchName }`], { ignoreReturnCode: true })) === 0;
    // TODO: Maybe don't permit proceeding if the branch exists?  Definitely not in dry-run mode.
    if (branchExists) {
        // Check out the existing bump branch and reset it to the latest head
        console.log(`Branch ${ bumpBranchName } already exists, resetting it to ${ context.sha }...`);
        await exec.exec("git checkout", [bumpBranchName]);
        await exec.exec("git reset", ["--hard", context.sha]);
    } else {
        // Create the branch and check it out
        console.log(`Creating branch ${ bumpBranchName }...`);
        await exec.exec("git checkout", ["-b", bumpBranchName]);
    }

    console.log("Bumping the version...");
    // Note: the no-changesets case is handled by the pre-check above; any failure here
    // is a real error and should fail the job (changesets v3 exits 1 in both cases).
    await exec.exec("pnpm changeset version");

    // Commmit changes
    console.log("Committing the bump...");
    await exec.exec("git add", ["."]);
    await exec.exec("git config", ["--global", "user.name", "chumpchief-release-bot[bot]"]);
    await exec.exec("git config", ["--global", "user.email", "166319868+chumpchief-release-bot[bot]@users.noreply.github.com"]);
    await exec.exec("git commit", ["-m", `Version bump on ${ baseBranchName }`]);

    const { stdout: diffOutput } = await exec.getExecOutput(
        "git diff-tree",
        ["--no-commit-id", "--name-only", "-r", "HEAD", "--", "./**/package.json"],
    );
    const packageJsonsChanged = diffOutput.trim().split("\n");
    console.log("Changed package JSONS:");
    console.log(packageJsonsChanged);

    const readJsonableFile = async (filePath) => JSON.parse(await readFile(filePath, "utf8"));
    console.log(`Getting version number from ${ packageJsonsChanged[0] }`);
    const newVersionNumber = (await readJsonableFile(packageJsonsChanged[0])).version;
    console.log(`Version number: ${ newVersionNumber }`);

    let releaseNotes = "Updates can be found in the changelogs for each package:\n";
    for (const packageJsonPath of packageJsonsChanged) {
        console.log(`Reading name of ${ packageJsonPath }`);
        const packageName = (await readJsonableFile(packageJsonPath)).name;
        const changelogPath = packageJsonPath.replace("package.json", "CHANGELOG.md");
        releaseNotes += `* ${ packageName }: ([changelog](${ changelogPath }))\n`;
    };

    // Push the branch
    console.log("Pushing the bump commit...");
    if (branchExists) {
        // Need to force if we're updating an existing branch
        await exec.exec("git push", ["origin", "-f", bumpBranchName]);
    } else {
        await exec.exec("git push", ["origin", bumpBranchName]);
    }

    return {
        baseBranchName,
        bumpBranchName,
        newVersionNumber,
        releaseNotes,
    };
};
