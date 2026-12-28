// SPDX-License-Identifier: Unlicense

import { type FC, useCallback, useEffect, useRef, useState } from "react";

import { Firework, FireworksDirector } from "../model/index.js";

export type FireworksViewProps = {
    readonly fireworksDirector: FireworksDirector;
};

type Explosion = {
    x: number;
    y: number;
    radius: number;
    color: string;
    opacity: number;
};

export const FireworksView: FC<FireworksViewProps> = ({ fireworksDirector }) => {
    const launchedFireworksRef = useRef(new Set<Firework>());
    const explosionsRef = useRef(new Set<Explosion>());

    const [launchedFireworksDebug, setLaunchedFireworksDebug] = useState(0);
    const [explosionsDebug, setExplosionsDebug] = useState(0);

    useEffect(() => {
        const handleLaunched = (firework: Firework) => {
            const handleExploded = (radius: number, color: string) => {
                firework.exploded.remove(handleExploded);
                explosionsRef.current.add({
                    x: firework.position.x,
                    y: firework.position.y,
                    radius,
                    color,
                    opacity: 1,
                });
                setExplosionsDebug(explosionsRef.current.size);
                launchedFireworksRef.current.delete(firework);
                setLaunchedFireworksDebug(launchedFireworksRef.current.size);
            };
            launchedFireworksRef.current.add(firework);
            setLaunchedFireworksDebug(launchedFireworksRef.current.size);
            firework.exploded.add(handleExploded);
        };
        fireworksDirector.launched.add(handleLaunched);
        return () => {
            fireworksDirector.launched.remove(handleLaunched);
        };
    }, [fireworksDirector]);

    useEffect(() => {
        let requestId: number;
        const fadeExplosions = () => {
            for (const explosion of explosionsRef.current) {
                explosion.opacity -= 0.01;
                if (explosion.opacity <= 0) {
                    explosionsRef.current.delete(explosion);
                    setExplosionsDebug(explosionsRef.current.size);
                }
            }
            requestId = requestAnimationFrame(fadeExplosions);
        };
        requestId = requestAnimationFrame(fadeExplosions);
        return () => {
            cancelAnimationFrame(requestId);
        };
    });

    const renderScene = useCallback((canvasElem: HTMLCanvasElement | null) => {
        if (canvasElem === null) {
            return undefined;
        }
        const context = canvasElem.getContext("2d")!;
        // Make up positive
        context.translate(0, canvasElem.height);
        context.scale(1, -1);
        let requestId: number;
        const doRender = () => {
            context.fillStyle = "black";
            context.fillRect(0, 0, canvasElem.width, canvasElem.height);
            context.fillStyle = "#888";
            for (const firework of launchedFireworksRef.current) {
                context.beginPath();
                context.arc(firework.position.x, firework.position.y, 5, 0, 2 * Math.PI);
                context.fill();
            }
            for (const explosion of explosionsRef.current) {
                context.fillStyle = explosion.color;
                context.globalAlpha = explosion.opacity;
                context.beginPath();
                context.arc(explosion.x, explosion.y, explosion.radius, 0, 2 * Math.PI);
                context.fill();
                context.globalAlpha = 1;
            }
            requestId = requestAnimationFrame(doRender);
        };
        requestId = requestAnimationFrame(doRender);
        return () => {
            cancelAnimationFrame(requestId);
        };
    }, []);

    return (
        <>
            <canvas width={ 500 } height={ 500 } ref={ renderScene }></canvas>
            <div>
                Current launched firework count: { launchedFireworksDebug }<br></br>
                Current explosion count: { explosionsDebug }
            </div>
        </>
    );
};
