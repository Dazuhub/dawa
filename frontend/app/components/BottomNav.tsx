'use client';

import { Home, Grid, FileText, Settings, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Home', href: '/', icon: Home },
        { name: 'Categories', href: '/category/medicines', icon: Grid },
        { name: 'Blog', href: '/blog', icon: FileText },
        { name: 'Admin', href: '/admin', icon: Settings },
        { name: 'Profile', href: '/profile', icon: User },
    ];

    return (
        <div className="md:hidden fixed bottom-0 left-0 w-full bg-surface border-t border-border pb-safe z-50">
            <div className="flex items-center justify-around h-16">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${isActive ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
                                }`}
                        >
                            <div className={`p-1 rounded-xl transition-all ${isActive ? 'bg-primary/10' : ''}`}>
                                <Icon size={20} className={isActive ? 'fill-primary/20' : ''} />
                            </div>
                            <span className="text-[10px] font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
