// SPDX-License-Identifier: Unlicense

import header from "@tony.ganchev/eslint-plugin-header";
import yml from "eslint-plugin-yml";

// The plugin strips only the comment marker ("//" or "#") from a line
// comment, so the pattern keeps its leading space.  The plugin matches
// the whole comment block against a single pattern, so the two license
// families are expressed as one regex disjunction.  Each header carries
// an SPDX-License-Identifier line, and the GPL variants additionally
// require a "Copyright <year> <holder>" line above it, with <year> a
// single four-digit year of file creation that is never updated; the
// Unlicense requires the SPDX line alone.  No template is provided on
// purpose: a missing header is not auto-fixed, so the author must
// explicitly choose the license.
const headerPattern
    = /^ (?:Copyright \d{4} .+\r?\n SPDX-License-Identifier: (?:GPL-3\.0-or-later|LGPL-3\.0-or-later|AGPL-3\.0-or-later)|SPDX-License-Identifier: Unlicense)$/;

// Require a blank line after the header.
const headerRule = [
    "error",
    {
        header: {
            commentType: "line",
            lines: [headerPattern],
        },
        trailingEmptyLines: { minimum: 2 },
    },
];

export const headerConfigs = [
    {
        plugins: { "@tony.ganchev": header },
        rules: {
            "@tony.ganchev/header": headerRule,
        },
    },
    {
        files: ["**/*.yml", "**/*.yaml"],
        plugins: { "@tony.ganchev": header, yml },
        language: "yml/yaml",
        rules: {
            "@tony.ganchev/header": headerRule,
        },
    },
];
