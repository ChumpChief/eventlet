// SPDX-License-Identifier: Unlicense

import { createElement } from "react";
import { createRoot } from "react-dom/client";

import { FireworksDirector } from "./model/index.js";
import { FireworksView } from "./view/index.js";

const fireworksDirector = new FireworksDirector();
const appRootDiv = document.createElement("div");
appRootDiv.classList.add("app-root");
const reactRoot = createRoot(appRootDiv);
reactRoot.render(createElement(FireworksView, { fireworksDirector }));

document.body.append(appRootDiv);
