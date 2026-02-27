'use client';

import { useState } from 'react';
import { Package, FileText, DollarSign, PlusCircle, Settings, Users } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('blogs');

    return (
        <div className="min-h-screen bg-background flex flex-col md:flex-row">
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-64 bg-surface border-r border-border flex flex-col pt-6 z-20 sticky top-0 md:h-screen">
                <div className="px-6 pb-6 border-b border-border">
                    <Link href="/" className="text-2xl font-bold text-primary flex items-center gap-2">
                        DAWA<span className="text-text-primary">Admin</span>
                    </Link>
                    <p className="text-xs text-text-secondary mt-1">Pharmacy Management</p>
                </div>
                <nav className="flex-1 px-4 py-6 flex flex-row md:flex-col gap-2 overflow-x-auto">
                    <button
                        onClick={() => setActiveTab('blogs')}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-left ${activeTab === 'blogs' ? 'bg-primary text-white shadow-md' : 'text-text-secondary hover:bg-primary/5 hover:text-primary'}`}
                    >
                        <FileText size={20} />
                        <span className="hidden md:inline">Manage Blogs</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('inventory')}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-left ${activeTab === 'inventory' ? 'bg-primary text-white shadow-md' : 'text-text-secondary hover:bg-primary/5 hover:text-primary'}`}
                    >
                        <Package size={20} />
                        <span className="hidden md:inline">Inventory Items</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('pricing')}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-left ${activeTab === 'pricing' ? 'bg-primary text-white shadow-md' : 'text-text-secondary hover:bg-primary/5 hover:text-primary'}`}
                    >
                        <DollarSign size={20} />
                        <span className="hidden md:inline">Pricing & Offers</span>
                    </button>
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-6 md:p-10 pb-24 md:pb-10 overflow-y-auto w-full max-w-[100vw] overflow-x-hidden">

                {activeTab === 'blogs' && (
                    <div className="animate-in fade-in duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <h1 className="text-3xl font-bold text-text-primary">Blog Management</h1>
                            <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-dark transition-all">
                                <PlusCircle size={18} />
                                New Post
                            </button>
                        </div>

                        <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm">
                            <h2 className="text-lg font-semibold mb-4 border-b border-border pb-4">Create / Edit Blog Post Placeholder</h2>
                            <div className="flex flex-col gap-4 max-w-2xl">
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-1">Article Title</label>
                                    <input type="text" placeholder="Enter post title..." className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-text-secondary mb-1">Category</label>
                                        <select className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50">
                                            <option>Wellness</option>
                                            <option>Health Guide</option>
                                            <option>Nutrition</option>
                                        </select>
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-text-secondary mb-1">Image URL</label>
                                        <input type="text" placeholder="https://..." className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-1">Content Output</label>
                                    <textarea placeholder="Write your article here..." rows={6} className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"></textarea>
                                </div>
                                <div className="flex justify-end mt-2">
                                    <button className="bg-accent text-text-primary font-bold px-6 py-2 rounded-lg hover:brightness-105 transition-all w-full md:w-auto">
                                        Save Post
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'inventory' && (
                    <div className="animate-in fade-in duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <h1 className="text-3xl font-bold text-text-primary">Inventory Additions</h1>
                            <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-dark transition-all">
                                <PlusCircle size={18} />
                                Add Product
                            </button>
                        </div>
                        <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm">
                            <h2 className="text-lg font-semibold mb-4 border-b border-border pb-4">Add New Product Placeholder</h2>
                            <div className="flex flex-col gap-4 max-w-2xl">
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-1">Product Name</label>
                                    <input type="text" placeholder="Panadol Advance..." className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-1">Store Category</label>
                                    <select className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50">
                                        <option value="medicines">Medicines</option>
                                        <option value="personal-care">Personal Care</option>
                                        <option value="consult">Consult</option>
                                        <option value="medical-gadgets">Medical Gadgets</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-1">Cover Image Source</label>
                                    <input type="text" placeholder="Upload or direct URL" className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                                </div>
                                <div className="flex justify-end mt-2">
                                    <button className="bg-primary text-white font-bold px-6 py-2 rounded-lg hover:brightness-110 shadow-md transition-all w-full md:w-auto">
                                        Submit Listing
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'pricing' && (
                    <div className="animate-in fade-in duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <h1 className="text-3xl font-bold text-text-primary">Pricing Updates</h1>
                        </div>
                        <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm">
                            <h2 className="text-lg font-semibold mb-4 border-b border-border pb-4">Update Item Price Placeholder</h2>
                            <div className="flex flex-col gap-4 max-w-2xl">
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-1">Select Product ID / SKU</label>
                                    <input type="text" placeholder="Search product..." className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-1">New Price (KES)</label>
                                    <input type="number" placeholder="0.00" className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                                </div>
                                <div className="flex justify-end mt-2 line-clamp-2">
                                    <button className="bg-success text-white font-bold px-6 py-2 rounded-lg hover:opacity-90 transition-all w-full md:w-auto">
                                        Update Price Globally
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}
