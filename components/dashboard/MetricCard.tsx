"use client";

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface MetricRange {
    min: number;
    max: number;
    current: number;
    minLabel: string;
    maxLabel: string;
    unit?: string;
}

interface MetricCardProps {
    title: string;
    icon: ReactNode;
    value: string | number;
    unit: string;
    subValue?: string; // e.g., "7°C" small below
    subTime?: string; // e.g., "05:31"
    rangeData: MetricRange;
    className?: string;
    colorClass?: string; // For the specific accent color (blue, teal, etc.)
}

export function MetricCard({
    title,
    icon,
    value,
    unit,
    subValue,
    subTime,
    rangeData,
    className,
    colorClass = "bg-blue-500",
}: MetricCardProps) {
    // Calculate percentage for the slider position
    const percentage = Math.min(
        100,
        Math.max(
            0,
            ((rangeData.current - rangeData.min) / (rangeData.max - rangeData.min)) *
            100
        )
    );

    return (
        <div
            className={cn(
                "relative flex flex-col justify-between rounded-3xl bg-[#131b2e] p-6 border border-white/5 shadow-xl overflow-hidden",
                className
            )}
        >
            {/* Header */}
            <div className="flex items-center gap-3 text-gray-400 mb-4">
                {icon}
                <span className="text-sm font-medium">{title}</span>
            </div>

            {/* Main Value */}
            <div className="mb-8">
                <div className="text-4xl font-medium text-white">
                    {value} <span className="text-2xl text-gray-500 font-light">{unit}</span>
                </div>
            </div>

            {/* Footer / Range Slider */}
            <div className="mt-auto space-y-2">
                {/* Labels above slider (often generic or secondary data in design) */}
                <div className="flex justify-between text-[10px] text-gray-500 font-medium uppercase tracking-wider">
                    <span>{subValue}</span>
                    <span>{subTime}</span>
                </div>

                {/* Custom Range Bar */}
                <div className="relative h-1.5 w-full bg-[#1e293b] rounded-full">
                    {/* The colored fill (can be gradient) */}
                    <div
                        className={cn("absolute h-full rounded-full opacity-50", colorClass)}
                        style={{ width: `${percentage}%` }}
                    />
                    {/* The Knob */}
                    <div
                        className={cn(
                            "absolute top-1/2 -translate-y-1/2 h-3 w-3 rounded-full border-2 border-[#131b2e] shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10",
                            colorClass
                        )}
                        style={{ left: `${percentage}%` }}
                    />
                </div>

                <div className="flex justify-between text-[10px] text-gray-600 font-medium mt-1">
                    <span>{rangeData.minLabel}</span>
                    <span>{rangeData.maxLabel}</span>
                </div>
            </div>
        </div>
    );
}
