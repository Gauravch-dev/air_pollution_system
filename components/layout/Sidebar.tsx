'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Map as MapIcon,
  ShieldCheck,
  HelpCircle,
  Settings,
  LayoutGrid,
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Numeric Weather', href: '/' },
  { icon: ShieldCheck, label: 'Verifiability', href: '/verifiability' },
  { icon: HelpCircle, label: 'FAQ', href: '/faq' },
  { icon: MapIcon, label: 'Meteo Maps', href: '/maps' },
  { icon: LayoutGrid, label: 'API', href: '/api-docs' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-screen w-64 flex-col justify-between border-r border-white/10 bg-[#0B1121] p-6">
      <div className="space-y-10">
        {/* Logo area */}
        <div className="flex items-center gap-2 px-2">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-white bg-clip-text text-transparent">
            NWF
          </div>
          <div className="flex flex-col text-[10px] leading-tight text-muted-foreground uppercase tracking-wider">
            <span>Numeric</span>
            <span>Weather Forecast</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all hover:bg-white/5 hover:text-white',
                  isActive
                    ? 'bg-white/10 text-white shadow-sm ring-1 ring-white/10'
                    : 'text-gray-400'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="space-y-2">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-400 transition-all hover:bg-white/5 hover:text-white"
        >
          <Settings className="h-5 w-5" />
          Settings
        </Link>
      </div>
    </div>
  );
}
