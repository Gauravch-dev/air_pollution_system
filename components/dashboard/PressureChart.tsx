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
    { time: "1", value: 1010 },
    { time: "2", value: 1008 },
    { time: "3", value: 1006 },
    { time: "4", value: 1012 },
    { time: "5", value: 1014 },
    { time: "6", value: 1012 },
    { time: "7", value: 1008 },
    { time: "8", value: 1009 },
    { time: "9", value: 1011 },
    { time: "10", value: 1013 },
];

export function PressureChart() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div className="w-full bg-[#131b2e] rounded-3xl h-64" />;

    return (
        <div className="w-full bg-[#131b2e] rounded-3xl p-6 border border-white/5 relative h-64 flex flex-col justify-between">
            <div className="flex items-center gap-4 mb-2">
                <h3 className="text-gray-400 text-sm font-medium">Pressure</h3>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-1 bg-pink-500 rounded-full"></div>
                        <span className="text-xs text-gray-400">Pressure (hPa) <span className="text-white ml-1">1006 hPa</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-1 bg-gray-600 rounded-full"></div>
                        <span className="text-xs text-gray-400">Pressure (mmHg) <span className="text-white ml-1">756 mmHg</span></span>
                    </div>
                </div>
            </div>

            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorPressure" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ec4899" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                        <YAxis
                            hide
                            domain={['dataMin - 5', 'dataMax + 5']}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f1f5f9' }}
                            itemStyle={{ color: '#f1f5f9' }}
                            cursor={{ stroke: '#ec4899', strokeWidth: 1 }}
                        />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#ec4899"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorPressure)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Y-axis labels manually placed to match design if needed, or let charts handle it. Design has them on left. */}
            {/* For simplicity we hide axis and just show curve as sparkline-ish visualization matching the clean look */}
        </div>
    );
}
