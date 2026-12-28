// SPDX-License-Identifier: Unlicense

import yml from "eslint-plugin-yml";

export const ymlConfigs = [
    ...yml.configs["flat/standard"],
    {
        files: ["**/*.yml", "**/*.yaml"],
        rules: {
            // "yml/block-mapping": "error", // Enabled in standard
            // "yml/block-mapping-colon-indicator-newline": "error", // Enabled in standard
            // "yml/block-mapping-question-indicator-newline": "error", // Enabled in standard
            // "yml/block-sequence": "error", // Enabled in standard
            // "yml/block-sequence-hyphen-indicator-newline": "error", // Enabled in standard
            // "yml/file-extension": "error",
            // "yml/flow-mapping-curly-newline": "error", // Enabled in standard
            // "yml/flow-mapping-curly-spacing": "error", // Enabled in standard
            // "yml/flow-sequence-bracket-newline": "error", // Enabled in standard
            // "yml/flow-sequence-bracket-spacing": "error", // Enabled in standard
            // "yml/indent": "error", // Enabled in standard
            // "yml/key-name-casing": "error",
            // "yml/key-spacing": "error", // Enabled in standard
            // "yml/max-len": "error",
            // "yml/no-boolean-key": "error",
            // "yml/no-empty-document": "error", // Enabled in recommended
            // "yml/no-empty-key": "error", // Enabled in recommended
            // "yml/no-empty-mapping-value": "error", // Enabled in recommended
            // "yml/no-empty-sequence-entry": "error", // Enabled in recommended
            // "yml/no-irregular-whitespace": "error", // Enabled in recommended
            // "yml/no-multiple-empty-lines": "error", // Enabled in standard
            // "yml/no-tab-indent": "error", // Enabled in recommended
            // "yml/no-trailing-spaces": "error", // Enabled in standard
            // "yml/no-trailing-zeros": "error", // Enabled in standard
            "yml/plain-scalar": "off", // Enabled in standard
            // "yml/quotes": "error", // Enabled in standard
            // "yml/require-string-key": "error",
            // "yml/sort-keys": "error",
            // "yml/sort-sequence-values": "error",
            // "yml/spaced-comment": "error", // Enabled in standard
            // "yml/vue-custom-block/no-parsing-error": "error", // Enabled in recommended
        },
    },
];
