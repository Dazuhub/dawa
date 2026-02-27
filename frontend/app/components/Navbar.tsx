'use client';

import { Search, ShoppingCart, User, Heart, Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    const categories = [
        { name: 'Medicines', slug: 'medicines' },
        { name: 'Personal Care', slug: 'personal-care' },
        { name: 'Consult', slug: 'consult' },
        { name: 'Medical Gadgets', slug: 'medical-gadgets' }
    ];

    return (
        <nav className="sticky top-0 z-50 bg-surface shadow-sm">
            {/* Top Strip */}
            <div className="bg-primary text-white py-1 text-sm text-center">
                <div className="w-full max-w-7xl mx-auto px-6">
                    <p>Free delivery on orders over KES 3000 | 100% Genuine Products</p>
                </div>
            </div>

            {/* Main Navbar */}
            <div className="py-4">
                <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button className="md:hidden" aria-label="Menu">
                            <Menu size={24} className="text-primary" />
                        </button>
                        <Link href="/" className="text-2xl font-bold text-primary flex items-center gap-2">
                            DAWA<span className="text-text-primary">RX</span>
                        </Link>
                    </div>

                    <div className="flex-1 max-w-lg mx-8 relative hidden md:block">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                        <input
                            type="text"
                            placeholder="Search for medicines, brands, and more..."
                            className="w-full py-3 px-4 pl-10 border border-border rounded-full text-sm transition-all bg-background focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/10 focus:bg-surface"
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="hidden md:flex flex-col items-center text-text-secondary text-xs font-medium transition-all hover:text-primary relative group">
                            <User size={24} className="mb-1" />
                            <span>Account</span>
                        </button>
                        <button className="hidden md:flex flex-col items-center text-text-secondary text-xs font-medium transition-all hover:text-primary relative group">
                            <Heart size={24} className="mb-1" />
                            <span>Saved</span>
                        </button>
                        <button className="flex flex-col items-center text-text-secondary text-xs font-medium transition-all hover:text-primary relative group">
                            <div className="relative mb-1">
                                <ShoppingCart size={24} />
                                <span className="absolute -top-1 -right-2 bg-error text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
                            </div>
                            <span>Cart</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Categories Navigator */}
            <div className="border-t border-border py-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div className="w-full max-w-7xl mx-auto px-6">
                    <ul className="flex gap-8 list-none min-w-max">
                        {categories.map(cat => {
                            const isActive = pathname.includes(`/category/${cat.slug}`);
                            return (
                                <li key={cat.slug}>
                                    <Link
                                        href={`/category/${cat.slug}`}
                                        className={`text-sm font-medium transition-all relative pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary after:transition-all hover:text-primary hover:after:w-full inline-block ${isActive ? 'text-primary after:w-full' : 'text-text-primary after:w-0'}`}
                                    >
                                        {cat.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </nav>
    );
}
