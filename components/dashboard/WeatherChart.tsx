"use client";

import { useState, useEffect } from "react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    Line,
    ComposedChart,
} from "recharts";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RefreshCcw } from "lucide-react";

// Mock data roughly matching the curve in screenshot
const data = [
    { time: "05", temp: 9, dew: 6, humidity: 21, pressure: 1006 },
    { time: "08", temp: 11, dew: 7, humidity: 15, pressure: 1005 },
    { time: "11", temp: 17, dew: 8, humidity: 9, pressure: 1005 },
    { time: "14", temp: 23, dew: 12, humidity: 9, pressure: 1006 },
    { time: "17", temp: 21, dew: 14, humidity: 15, pressure: 1008 },
    { time: "20", temp: 16, dew: 10, humidity: 20, pressure: 1010 },
    { time: "23", temp: 12, dew: 8, humidity: 25, pressure: 1012 },
    { time: "02", temp: 8, dew: 5, humidity: 40, pressure: 1012 },
    { time: "05", temp: 7, dew: 4, humidity: 45, pressure: 1011 },
    { time: "08", temp: 11, dew: 6, humidity: 25, pressure: 1010 },
    { time: "11", temp: 18, dew: 9, humidity: 15, pressure: 1009 },
];

export function WeatherChart() {
    const [activeTab, setActiveTab] = useState("Temperature");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div className="h-full w-full bg-[#131b2e] rounded-3xl" />;

    return (
        <div className="h-full w-full flex flex-col bg-[#131b2e] rounded-3xl p-6 border border-white/5 relative">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-gray-400 text-sm font-medium">72h Detailed Numeric Weather</h3>
                {/* Date Tabs (Mock) */}
                <div className="flex gap-8 text-sm text-gray-500">
                    <span className="text-white font-medium border-b-2 border-blue-500 pb-1">13.04</span>
                    <span>14.04</span>
                    <span>15.04</span>
                </div>
            </div>

            {/* Legend / Controls */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                    { label: "Temperature", color: "bg-blue-500" },
                    { label: "Pressure", color: "bg-pink-500" },
                    { label: "Wind", color: "bg-orange-500" },
                    { label: "Precipitation", color: "bg-green-500" }
                ].map((item) => (
                    <div key={item.label} className="p-4 rounded-xl bg-[#0b1121] border border-white/5 flex flex-col gap-1 cursor-pointer hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-2">
                            <div className={cn("w-2 h-2 rounded-full", item.color)}></div>
                            <span className="text-xs text-gray-400">{item.label}</span>
                        </div>
                        {/* Mock current stats */}
                        <div className="flex justify-between items-end mt-2">
                            <span className="text-white font-bold text-lg">21°</span>
                            <span className="text-[10px] text-gray-600">Avg</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex-1 w-full min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                        <XAxis
                            dataKey="time"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            padding={{ left: 20, right: 20 }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            domain={['auto', 'auto']}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f1f5f9' }}
                            itemStyle={{ color: '#f1f5f9' }}
                            cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '5 5' }}
                        />

                        {/* Main Temperature Line */}
                        <Area
                            type="monotone"
                            dataKey="temp"
                            stroke="#3b82f6"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorTemp)"
                        />

                        {/* Secondary Dew Point Line */}
                        <Line
                            type="monotone"
                            dataKey="dew"
                            stroke="#a855f7"
                            strokeWidth={2}
                            strokeDasharray="4 4"
                            dot={false}
                        />

                        {/* Bar/Volume representation for Humidity (Bar doesn't work well with Area in same scale cleanly without dual axis, using Line for mockup simplicity or custom shape) */}
                        {/* Visual fluff: Points on the line */}
                        <Line
                            type="monotone"
                            dataKey="temp"
                            stroke="transparent"
                            dot={{ r: 4, fill: '#1e293b', stroke: '#3b82f6', strokeWidth: 2 }}
                            activeDot={{ r: 6, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }}
                        />

                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
