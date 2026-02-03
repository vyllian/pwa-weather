import * as d3 from "d3";
import type {HourlyForecast} from "@/core/types/WeatherForecast.ts";
import {useEffect, useMemo, useRef, useState} from "react";
import {motion} from "framer-motion";
import {getTemperatureTillMidnight} from "@/core/utils/transformWeather.ts";

function TemperaturePlot(
    {
        forecast
    }: {
        forecast: HourlyForecast[]
    }
) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [size, setSize] = useState({height: 0, width: 0});
    const [hourTemp, setHourTemp] = useState<{ hour: number, temp: number }[]>(getTemperatureTillMidnight(forecast));

    useEffect(() => {
        if (!containerRef.current) return;
        const observer = new ResizeObserver((entries) => {
            const {width, height} = entries[0].contentRect;
            setSize((prev) => {
                if (Math.abs(prev.width - width) < 1 && Math.abs(prev.height - height) < 1) {
                    return prev;
                }
                return {width, height};
            });
        });
        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        setHourTemp(getTemperatureTillMidnight(forecast))
    }, [forecast]);

    const margin = {top: 0, right: 30, bottom: 40, left: 30};
    const innerWidth = size.width - margin.left - margin.right;
    const innerHeight = size.height - margin.top - margin.bottom;

    const xScale = d3.scaleLinear().domain([0, hourTemp.length - 1]).range([0, innerWidth]);
    const yScale = d3.scaleLinear()
        .domain([
            (d3.min(hourTemp, d => d.temp) ?? 0) - 2,
            (d3.max(hourTemp, d => d.temp) ?? 0) + 2
        ]).range([innerHeight, 0]);

    const pathData = useMemo(() => {
        const lineGenerator = d3.line<{ hour: number, temp: number }>()
            .x((_, i) => xScale(i))
            .y((d) => yScale(d.temp))
            .curve(d3.curveCatmullRom.alpha(0.5));

        return lineGenerator(hourTemp) || '';
    }, [hourTemp, xScale, yScale]);

    useEffect(() => {
        function msUntilNextHour() {
            const now = new Date();
            return (
                (60 - now.getMinutes()) * 60 * 1000 -
                now.getSeconds() * 1000 -
                now.getMilliseconds()
            );
        }

        const timeout = setTimeout(() => {
            setHourTemp(getTemperatureTillMidnight(forecast));
            const interval = setInterval(() => {
                setHourTemp(getTemperatureTillMidnight(forecast));
            }, 60 * 60 * 1000);
            return () => clearInterval(interval);
        }, msUntilNextHour());

        return () => clearTimeout(timeout);
    }, [forecast]);

    return (
        <div
            ref={containerRef}
            className="w-full h-full"
        >
            <svg
                width="100%"
                height="100%"
                // viewBox={`0 0 ${size.width} ${size.height}`}
            >
                <g transform={`translate(${margin.left}, ${margin.top})`}>
                    <motion.path
                        d={pathData}
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        initial={{pathLength: 0, opacity: 0}}
                        animate={{pathLength: 1, opacity: 1}}
                        transition={{duration: 2, ease: "easeOut"}}
                    />

                    {hourTemp.map((d, i) => (
                        <g key={i} transform={`translate(${xScale(i)}, 0)`}>
                            <text
                                y={yScale(d.temp) - 15}
                                textAnchor="middle"
                                fill="white"
                                className="text-sm font-bold"
                            >
                                {d.temp}°
                            </text>
                            <line
                                y1={yScale(d.temp)}
                                y2={innerHeight}
                                stroke="white"
                                strokeDasharray="4 4"
                                opacity="0.5"
                            />
                            <foreignObject x="-20" y={innerHeight} width="40" height="20">
                                <div
                                    className="flex flex-col items-center text-xs text-white text-center leading-tight"
                                >
                                    <p className="opacity-50 uppercase mt-1">
                                        {i === 0 ? 'now' : `${d.hour}:00`}
                                    </p>
                                </div>
                            </foreignObject>
                            <circle cy={yScale(d.temp)} r="4" fill="white"/>
                        </g>
                    ))}
                </g>
            </svg>
        </div>
    )
}

export default TemperaturePlot;