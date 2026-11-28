`use client`
import { useEffect, useRef, useState } from "react";

export default function Stopwatch() {
    const startTime = useRef(Date.now());
    const [timeElapsed, setTimeElapsed] = useState(0);

    function roundTo(num: number, decimals: number): number {
        const factor = Math.pow(10, decimals);
        return Math.round((num + Number.EPSILON) * factor) / factor;
    }

    useEffect(() => {
        setInterval(() => {
            setTimeElapsed(Math.round((Date.now() - startTime.current) / 1000))
        }, 1000)
    }, []);

    return <>
        <div className="flex flex-row gap-1.5">
            <div>Duration</div>
            <div>
                {Math.floor(timeElapsed / (60 * 60))}:
                {Math.floor(timeElapsed / 60) % 60}:
                {timeElapsed % 60}
            </div>
        </div>
    </>
}