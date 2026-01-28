import { Header } from "@/components/layout/Header";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { WeatherChart } from "@/components/dashboard/WeatherChart";
import { ForecastList } from "@/components/dashboard/ForecastList";
import { PressureChart } from "@/components/dashboard/PressureChart";
import { PrecipitationChart } from "@/components/dashboard/PrecipitationChart";
import { CloudRain, Droplets, Sun, Wind } from "lucide-react";

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B1121]">
      <Header />

      <div className="flex-1 px-8 py-4 space-y-6">
        {/* Main Location Header */}
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-xl font-semibold text-white">Krakow, Malopolskie</h1>
            <div className="text-sm text-gray-500 mt-1 space-x-4">
              <span>50°03'41"N</span>
              <span>19°56'11"E</span>
            </div>
          </div>
          <div className="text-sm text-blue-400">
            Friday 14.04, 16:44 CEST
          </div>
        </div>

        <div className="border-t border-white/5 my-6"></div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-12 gap-6 pb-8">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            {/* Top Left: 4 Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <MetricCard
                title="Temperature"
                icon={<Sun className="h-5 w-5" />}
                value={13}
                unit="°C"
                subValue="7°C"
                subTime="05:31"
                rangeData={{ min: 0, max: 25, current: 13, minLabel: "05:31", maxLabel: "14:22" }}
                colorClass="bg-gradient-to-r from-teal-400 to-blue-500"
              />
              <MetricCard
                title="Wind"
                icon={<Wind className="h-5 w-5" />}
                value={21}
                unit="m/s"
                subValue="13m/s"
                subTime="13:30"
                rangeData={{ min: 0, max: 40, current: 21, minLabel: "13:30", maxLabel: "17:59" }}
                colorClass="bg-gradient-to-r from-orange-400 to-red-500"
              />
              <MetricCard
                title="Precipitation"
                icon={<CloudRain className="h-5 w-5" />}
                value={9}
                unit="mm/h"
                subValue="2mm/h"
                subTime="4:21"
                rangeData={{ min: 0, max: 20, current: 9, minLabel: "4:21", maxLabel: "15:31" }}
                colorClass="bg-gradient-to-r from-blue-400 to-indigo-500"
              />
              <MetricCard
                title="Humidity"
                icon={<Droplets className="h-5 w-5" />}
                value={70}
                unit="%"
                subValue="62%"
                subTime="4:207:311"
                rangeData={{ min: 0, max: 100, current: 70, minLabel: "4:20", maxLabel: "16:51" }}
                colorClass="bg-gradient-to-r from-cyan-400 to-blue-600"
              />
            </div>

            {/* Bottom Left: Forecast List */}
            <ForecastList />
          </div>

          <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
            {/* Main Chart */}
            <div className="h-[400px]">
              <WeatherChart />
            </div>

            {/* Secondary Charts split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PressureChart />
              <PrecipitationChart />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
