// SPDX-License-Identifier: Unlicense

import pluginReact from "@eslint-react/eslint-plugin";

export const reactConfigs = [
    pluginReact.configs.recommended,
    {
        rules: {
            // "@eslint-react/dom-no-dangerously-set-innerhtml": "error", // Enabled in recommended as warn
            // "@eslint-react/dom-no-dangerously-set-innerhtml-with-children": "error", // Enabled in recommended
            // "@eslint-react/dom-no-find-dom-node": "error", // Enabled in recommended
            // "@eslint-react/dom-no-flush-sync": "error", // Enabled in recommended
            // "@eslint-react/dom-no-hydrate": "error", // Enabled in recommended
            // "@eslint-react/dom-no-missing-button-type": "error",
            // "@eslint-react/dom-no-missing-iframe-sandbox": "error",
            // "@eslint-react/dom-no-render": "error", // Enabled in recommended
            // "@eslint-react/dom-no-render-return-value": "error", // Enabled in recommended
            // "@eslint-react/dom-no-script-url": "error", // Enabled in recommended as warn
            // "@eslint-react/dom-no-string-style-prop": "error",
            // "@eslint-react/dom-no-unknown-property": "error",
            // "@eslint-react/dom-no-unsafe-iframe-sandbox": "error", // Enabled in recommended as warn
            // "@eslint-react/dom-no-unsafe-target-blank": "error",
            // "@eslint-react/dom-no-use-form-state": "error", // Enabled in recommended
            // "@eslint-react/dom-no-void-elements-with-children": "error", // Enabled in recommended
            // "@eslint-react/error-boundaries": "error", // Enabled in recommended
            // "@eslint-react/exhaustive-deps": "error", // Enabled in recommended as warn
            // "@eslint-react/globals": "error",
            // "@eslint-react/immutability": "error",
            // "@eslint-react/jsx-no-children-prop": "error", // Enabled in recommended as warn
            // "@eslint-react/jsx-no-children-prop-with-children": "error", // Enabled in recommended
            // "@eslint-react/jsx-no-comment-textnodes": "error", // Enabled in recommended as warn
            // "@eslint-react/jsx-no-key-after-spread": "error", // Enabled in recommended
            // "@eslint-react/jsx-no-leaked-dollar": "error", // Enabled in recommended as warn
            // "@eslint-react/jsx-no-leaked-semicolon": "error", // Enabled in recommended as warn
            // "@eslint-react/jsx-no-namespace": "error", // Enabled in recommended
            // "@eslint-react/jsx-no-useless-fragment": "error",
            // "@eslint-react/naming-convention-context-name": "error", // Enabled in recommended as warn
            // "@eslint-react/naming-convention-id-name": "error", // Enabled in recommended as warn
            // "@eslint-react/naming-convention-ref-name": "error", // Enabled in recommended as warn
            // "@eslint-react/no-access-state-in-setstate": "error", // Enabled in recommended
            // "@eslint-react/no-array-index-key": "error", // Enabled in recommended as warn
            // "@eslint-react/no-children-count": "error", // Enabled in recommended as warn
            // "@eslint-react/no-children-for-each": "error", // Enabled in recommended as warn
            // "@eslint-react/no-children-map": "error", // Enabled in recommended as warn
            // "@eslint-react/no-children-only": "error", // Enabled in recommended as warn
            // "@eslint-react/no-children-to-array": "error", // Enabled in recommended as warn
            // "@eslint-react/no-class-component": "error",
            // "@eslint-react/no-clone-element": "error", // Enabled in recommended as warn
            // "@eslint-react/no-component-will-mount": "error", // Enabled in recommended
            // "@eslint-react/no-component-will-receive-props": "error", // Enabled in recommended
            // "@eslint-react/no-component-will-update": "error", // Enabled in recommended
            // "@eslint-react/no-context-provider": "error", // Enabled in recommended as warn
            // "@eslint-react/no-create-ref": "error", // Enabled in recommended
            // "@eslint-react/no-direct-mutation-state": "error", // Enabled in recommended
            // "@eslint-react/no-duplicate-key": "error",
            // "@eslint-react/no-forward-ref": "error", // Enabled in recommended as warn
            // "@eslint-react/no-implicit-children": "error", // Requires type information
            // "@eslint-react/no-implicit-key": "error", // Requires type information
            // "@eslint-react/no-implicit-ref": "error", // Requires type information
            // "@eslint-react/no-leaked-conditional-rendering": "error", // Requires type information
            // "@eslint-react/no-missing-component-display-name": "error",
            // "@eslint-react/no-missing-context-display-name": "error",
            // "@eslint-react/no-missing-key": "error", // Enabled in recommended
            // "@eslint-react/no-misused-capture-owner-stack": "error",
            // "@eslint-react/no-nested-component-definitions": "error", // Enabled in recommended
            // "@eslint-react/no-nested-lazy-component-declarations": "error", // Enabled in recommended
            // "@eslint-react/no-set-state-in-component-did-mount": "error", // Enabled in recommended as warn
            // "@eslint-react/no-set-state-in-component-did-update": "error", // Enabled in recommended as warn
            // "@eslint-react/no-set-state-in-component-will-update": "error", // Enabled in recommended as warn
            // "@eslint-react/no-unnecessary-use-prefix": "error", // Enabled in recommended as warn
            "@eslint-react/no-unsafe-component-will-mount": "error", // Recommended as warn
            "@eslint-react/no-unsafe-component-will-receive-props": "error", // Recommended as warn
            "@eslint-react/no-unsafe-component-will-update": "error", // Recommended as warn
            // "@eslint-react/no-unstable-context-value": "error",
            // "@eslint-react/no-unstable-default-props": "error",
            // "@eslint-react/no-unused-class-component-members": "error", // Enabled in recommended as warn
            // "@eslint-react/no-unused-props": "error", // Requires type information
            // "@eslint-react/no-unused-state": "error",
            // "@eslint-react/no-use-context": "error", // Enabled in recommended as warn
            // "@eslint-react/purity": "error", // Enabled in recommended as warn
            // "@eslint-react/refs": "error",
            // "@eslint-react/rsc-function-definition": "error", // Enabled in recommended
            // "@eslint-react/rules-of-hooks": "error", // Enabled in recommended
            // "@eslint-react/set-state-in-effect": "error", // Enabled in recommended as warn
            // "@eslint-react/set-state-in-render": "error", // Enabled in recommended
            // "@eslint-react/static-components": "error", // Enabled in recommended
            // "@eslint-react/unstable-exhaustive-deps": "error", // Unstable, excluded from all presets
            // "@eslint-react/unsupported-syntax": "error", // Enabled in recommended
            // "@eslint-react/use-memo": "error", // Enabled in recommended
            // "@eslint-react/use-state": "error", // Enabled in recommended as warn
            // "@eslint-react/web-api-no-leaked-event-listener": "error", // Enabled in recommended as warn
            // "@eslint-react/web-api-no-leaked-fetch": "error", // Enabled in recommended as warn
            // "@eslint-react/web-api-no-leaked-intersection-observer": "error", // Enabled in recommended as warn
            // "@eslint-react/web-api-no-leaked-interval": "error", // Enabled in recommended as warn
            // "@eslint-react/web-api-no-leaked-resize-observer": "error", // Enabled in recommended as warn
            // "@eslint-react/web-api-no-leaked-timeout": "error", // Enabled in recommended as warn
        },
    },
];
