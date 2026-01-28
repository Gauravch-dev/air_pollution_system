"use client";

import { CloudRain, Sun, CloudSun } from "lucide-react";

const forecastData = [
    { day: "Saturday", date: "15.04", probability: "89%", minTemp: 7, maxTemp: 11, icon: CloudRain },
    { day: "Sunday", date: "16.04", probability: "71%", minTemp: 12, maxTemp: 21, icon: Sun },
    { day: "Monday", date: "17.04", probability: "68%", minTemp: 7, maxTemp: 21, icon: CloudSun },
];

export function ForecastList() {
    return (
        <div className="w-full mt-8">
            <div className="flex items-center justify-between text-gray-500 text-xs text-left mb-6 px-4">
                <div className="w-1/3">Next days</div>
                <div className="w-1/4 text-center">Forecast probability</div>
                <div className="w-1/4 text-center">Temperature</div>
                <div className="w-10"></div>
            </div>

            <div className="space-y-2">
                {forecastData.map((item, index) => (
                    <div
                        key={item.day}
                        className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-colors group cursor-pointer border border-transparent hover:border-white/5"
                    >
                        <div className="w-1/3 flex items-center gap-2">
                            <span className="text-white font-medium text-sm">{item.day}</span>
                            <span className="text-gray-500 text-xs">{item.date}</span>
                        </div>

                        <div className="w-1/4 text-center text-gray-400 text-sm">
                            {item.probability}
                        </div>

                        <div className="w-1/4 flex justify-center items-center gap-3 text-sm">
                            <span className="text-gray-400">{item.minTemp}°C</span>
                            <span className="text-gray-600">-</span>
                            <span className="text-white font-medium">{item.maxTemp}°C</span>
                        </div>

                        <div className="w-10 flex justify-end">
                            <item.icon className="h-5 w-5 text-white" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
