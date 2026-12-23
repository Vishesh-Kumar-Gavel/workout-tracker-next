'use client'
import { useEffect, useState } from "react";

function useTime() {
    return Date.now();
}
export default function Stopwatch() {
    const [startTime] = useState(useTime());
    const [timeElapsed, setTimeElapsed] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeElapsed(Math.round((Date.now() - startTime) / 1000))
        }, 1000)
        return ()=> clearInterval(interval);
    }, [startTime]);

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