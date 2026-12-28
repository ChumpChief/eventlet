// SPDX-License-Identifier: Unlicense

import { type FC, useEffect, useRef, useState } from "react";

import type { ObservableColor } from "../model/index.js";

export type CircleViewProps = {
    readonly observableColor: ObservableColor;
};

export const CircleView: FC<CircleViewProps> = ({ observableColor }) => {
    const [circleColor, setCircleColor] = useState<string>(observableColor.colorString);
    // We need a consistent function reference to unregister with later
    const onColorChangedRef = useRef(() => {
        setCircleColor(observableColor.colorString);
    });
    useEffect(() => {
        const onColorChanged = onColorChangedRef.current;
        observableColor.colorChanged.add(onColorChanged);
        return () => {
            observableColor.colorChanged.remove(onColorChanged);
        };
    }, [observableColor]);
    return (
        <div>
            <div
                style={
                    {
                        display: "inline-block",
                        width: "50px",
                        height: "50px",
                        borderRadius: "50%",
                        backgroundColor: circleColor,
                    }
                }
            >
            </div>
            <button onClick={ () => { observableColor.colorChanged.add(onColorChangedRef.current); } }>
                Start listening to hue changes
            </button>
            <button onClick={ () => { observableColor.colorChanged.remove(onColorChangedRef.current); } }>
                Stop listening to hue changes
            </button>
        </div>
    );
};
