// SPDX-License-Identifier: Unlicense

import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import HtmlWebpackPlugin from "html-webpack-plugin";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default {
    devtool: "source-map",
    entry: {
        "index": {
            import: "./src/index.tsx",
        },
        "eventlet-pack-test": {
            filename: "eventlet-pack-test/[name].bundle.js",
            import: "./src/eventlet-pack-test/index.ts",
        },
        "events-pack-test": {
            filename: "events-pack-test/[name].bundle.js",
            import: "./src/events-pack-test/index.ts",
        },
        "fireworks-director": {
            filename: "fireworks-director/[name].bundle.js",
            import: "./src/fireworks-director/index.ts",
        },
        "hue-cycler": {
            filename: "hue-cycler/[name].bundle.js",
            import: "./src/hue-cycler/index.ts",
        },
        "perf-comparison": {
            filename: "perf-comparison/[name].bundle.js",
            import: "./src/perf-comparison/index.ts",
        },
    },
    mode: "development",
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: [
                    {
                        loader: "ts-loader",
                        options: {
                            // Declarations belong to the tsc build (built/), not the bundle (webpacked/)
                            compilerOptions: {
                                declaration: false,
                                declarationMap: false,
                            },
                        },
                    },
                ],
            },
        ],
    },
    output: {
        filename: "[name].bundle.js",
        path: resolve(__dirname, "webpacked"),
        library: "[name]",
        libraryTarget: "umd",
        clean: true,
    },
    plugins: [
        new HtmlWebpackPlugin({
            chunks: ["index"],
            template: "./src/index.html",
        }),
        new HtmlWebpackPlugin({
            chunks: ["fireworks-director"],
            filename: "fireworks-director/index.html",
            template: "./src/fireworks-director/index.html",
        }),
        new HtmlWebpackPlugin({
            chunks: ["hue-cycler"],
            filename: "hue-cycler/index.html",
            template: "./src/hue-cycler/index.html",
        }),
        new HtmlWebpackPlugin({
            chunks: ["perf-comparison"],
            filename: "perf-comparison/index.html",
            template: "./src/perf-comparison/index.html",
        }),
    ],
    resolve: {
        extensions: [".ts", ".tsx", ".js"],
        extensionAlias: {
            ".js": [".ts", ".tsx", ".js"],
            ".mjs": [".mts", ".mjs"],
        },
        // fallback: { "events": require.resolve("events/") }
    },
};
