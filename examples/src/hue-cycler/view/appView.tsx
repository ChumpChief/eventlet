// SPDX-License-Identifier: Unlicense

import type { FC } from "react";

import type { ObservableColor } from "../model/index.js";

import { CircleView } from "./circleView.js";

export type AppViewProps = {
    readonly observableColors: ObservableColor[];
};

export const AppView: FC<AppViewProps> = ({ observableColors }) => {
    const circleViews = observableColors.map(
        // eslint-disable-next-line @eslint-react/no-array-index-key -- The array is created once with a fixed length and never reordered, so index keys are stable
        (observableColor, index) => <CircleView observableColor={ observableColor } key={ index } />,
    );
    return (
        <div>
            { circleViews }
        </div>
    );
};
