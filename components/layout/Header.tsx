'use client';

import { Search, ChevronLeft, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const popularLocations = [
    'Katowice',
    'Kraków',
    'Warszawa',
    'Bydgoszcz',
    'Szczecin',
    'Wrocław',
];

export function Header() {
    return (
        <header className="flex flex-col gap-6 px-8 py-6">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-6">
                <Button variant="ghost" className="gap-2 text-gray-400 hover:text-white pl-0 shrink-0">
                    <ChevronLeft className="h-4 w-4" />
                    Back to map
                </Button>

                <div className="flex flex-1 items-center gap-4">
                    <div className="relative w-full max-w-4xl flex items-center">
                        <div className="relative flex-1 group">
                            <div className="absolute left-4 top-2 text-[10px] text-gray-500 font-medium">Type city or region name</div>
                            <Input
                                type="text"
                                className="bg-[#0b1121] border-blue-900/30 text-white pt-6 pb-2 pl-4 pr-64 h-14 rounded-xl focus-visible:ring-1 focus-visible:ring-blue-500 focus-visible:border-blue-500 transition-all shadow-[0_0_15px_rgba(37,99,235,0.1)]"
                                defaultValue="London, England"
                            />

                            <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#131b2e] p-1 rounded-lg flex items-center gap-1 border border-white/5">
                                <Button
                                    variant="ghost"
                                    className="h-8 px-4 text-xs font-medium bg-[#1e293b] text-gray-200 hover:bg-[#26334d] hover:text-white rounded-md shadow-sm transition-all"
                                >
                                    Region name
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="h-8 px-4 text-xs font-medium text-gray-500 hover:text-gray-300 hover:bg-[#1e293b]/50 rounded-md transition-all"
                                >
                                    Coordinates
                                </Button>
                            </div>
                        </div>

                        <Button className="h-14 w-14 ml-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] shrink-0">
                            <Search className="h-6 w-6" />
                        </Button>
                    </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                    {/* Placeholder for user/profile actions if needed */}
                </div>
            </div>

            {/* Popular Locations */}
            <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
                <span className="text-sm text-gray-500 whitespace-nowrap">Popular locations:</span>
                <div className="flex gap-2">
                    {popularLocations.map((loc) => (
                        <Button
                            key={loc}
                            variant="ghost"
                            className="h-8 rounded-lg bg-[#131b2e] text-gray-400 hover:bg-blue-600 hover:text-white text-xs px-3 font-normal border border-white/5"
                        >
                            {loc}
                        </Button>
                    ))}
                </div>
            </div>
        </header>
    );
}
