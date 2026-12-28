// SPDX-License-Identifier: Unlicense

import { headerConfigs } from "./header.mjs";
import { jsConfigs } from "./js.mjs";
import { perfectionistConfigs } from "./perfectionist.mjs";
import { reactConfigs } from "./react.mjs";
import { stylisticConfigs } from "./stylistic.mjs";
import { tseslintConfigs } from "./tseslint.mjs";
import { ymlConfigs } from "./yml.mjs";

export default [
    ...jsConfigs,
    ...tseslintConfigs,
    ...reactConfigs,
    ...headerConfigs,
    ...perfectionistConfigs,
    ...stylisticConfigs,
    ...ymlConfigs,
    {
        linterOptions: {
            reportUnusedDisableDirectives: "error",
            reportUnusedInlineConfigs: "error",
        },
    },
    {
        ignores: ["built/**", "webpacked/**"],
    },
];
