"use client";

import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    YAxis,
} from "recharts";
import { useState, useEffect } from "react";

const data = [
    { time: "1", humid: 80, precip: 5 },
    { time: "2", humid: 85, precip: 2 },
    { time: "3", humid: 90, precip: 8 },
    { time: "4", humid: 88, precip: 12 },
    { time: "5", humid: 82, precip: 15 },
    { time: "6", humid: 75, precip: 10 },
    { time: "7", humid: 83, precip: 5 },
    { time: "8", humid: 88, precip: 2 },
    { time: "9", humid: 92, precip: 0 },
    { time: "10", humid: 95, precip: 0 },
];

export function PrecipitationChart() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div className="w-full bg-[#131b2e] rounded-3xl h-64" />;

    return (
        <div className="w-full bg-[#131b2e] rounded-3xl p-6 border border-white/5 relative h-64 flex flex-col justify-between">
            <div className="flex items-center gap-4 mb-2">
                <h3 className="text-gray-400 text-sm font-medium">Precipitation</h3>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-1 bg-green-500 rounded-full"></div>
                        <span className="text-xs text-gray-400">Relative humidity <span className="text-white ml-1">83%</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-1 bg-green-200 rounded-full"></div>
                        <span className="text-xs text-gray-400">Precipitation <span className="text-white ml-1">9 mm/h</span></span>
                    </div>
                </div>
            </div>

            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorPrecip" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                        <YAxis hide domain={[0, 100]} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f1f5f9' }}
                            itemStyle={{ color: '#f1f5f9' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="humid"
                            stroke="#22c55e"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorPrecip)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
