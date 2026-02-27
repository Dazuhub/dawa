import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import SpecialOffersBanner from './components/SpecialOffersBanner';
import Link from 'next/link';

export default async function Home() {
  // Fetch mock products from our Express backend
  let products = [];
  try {
    const res = await fetch('http://localhost:5000/api/products', {
      cache: 'no-store' // Ensure we get fresh data
    });
    if (res.ok) {
      products = await res.json();
    }
  } catch (error) {
    console.error('Failed to fetch products:', error);
  }

  // Categories corresponding to the Goodlife clone
  const topCategories = [
    { name: 'Medicines', icon: '💊', color: '#eff6ff', slug: 'medicines' },
    { name: 'Personal Care', icon: '🧴', color: '#fef2f2', slug: 'personal-care' },
    { name: 'Consult', icon: '👨‍⚕️', color: '#f0fdf4', slug: 'consult' },
    { name: 'Medical Gadgets', icon: '🩺', color: '#fffbeb', slug: 'medical-gadgets' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Dynamic Hero Section */}
        <div className="w-full max-w-7xl mx-auto px-6 mt-8">
          <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 rounded-b-[1rem] mb-12 overflow-hidden relative after:content-[''] after:absolute after:-right-[5%] after:-bottom-[20%] after:w-1/2 after:h-[150%] after:bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] after:rounded-full after:pointer-events-none">
            <div className="max-w-2xl relative z-10 pl-0 md:pl-12 px-6">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">Your Health, <br />Our Priority.</h1>
              <p className="text-lg opacity-90 mb-8">
                Get genuine medicines, wellness products, and personal care essentials delivered to your doorstep.
              </p>
              <button className="bg-surface text-primary px-8 py-3.5 rounded-full font-semibold text-base inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-5px_rgba(255,255,255,0.3)]">
                Shop Now
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </section>
        </div>

        {/* Quick Categories */}
        <section className="w-full max-w-7xl mx-auto px-6 mb-16">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-6">
            {topCategories.map((cat, index) => (
              <Link
                href={`/category/${cat.slug}`}
                key={index}
                style={{ backgroundColor: cat.color }} // Keeping inline custom hex code since it varies by card
                className="p-8 rounded-2xl text-center cursor-pointer transition-all border border-border hover:-translate-y-1.5 hover:shadow-md group block"
              >
                <div className="text-4xl mb-4 transition-transform group-hover:scale-110">{cat.icon}</div>
                <h3 className="text-lg font-semibold text-text-primary">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </section>

        {/* Special Offers Promotional Banner */}
        <SpecialOffersBanner />

        {/* Featured Products List */}
        <section className="w-full max-w-7xl mx-auto px-6">
          <h2 className="text-[1.75rem] font-bold mb-8 text-text-primary flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-6 before:bg-primary before:rounded-sm">Top products</h2>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4 md:gap-8 mb-16">
            {products.length > 0 ? (
              products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              // Loading skeletons if fetch fails or is pending
              Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="skeleton rounded-2xl h-[350px]"></div>
              ))
            )}
          </div>
        </section>

        {/* Informational Banner */}
        <section className="w-full max-w-7xl mx-auto px-6 mb-16">
          <div className="bg-primary-dark text-white rounded-2xl py-12 px-8 flex flex-col items-center text-center gap-6">
            <h2 className="text-3xl font-bold">Speak to a Pharmacist</h2>
            <p className="max-w-2xl opacity-90 text-lg">
              Need help choosing the right medication or interpreting your prescription? Our certified pharmacists are available 24/7 to assist you.
            </p>
            <button className="bg-accent text-text-primary px-8 py-3.5 rounded-full font-bold text-base transition-all hover:scale-105">
              Consult Now
            </button>
          </div>
        </section>
      </main>

      {/* Simple Footer */}
      <footer className="bg-surface border-t border-border py-12 mt-auto">
        <div className="w-full max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center flex-wrap gap-8">
            <div>
              <div className="text-2xl font-bold text-primary flex items-center gap-2 mb-4">
                DAWA<span className="text-text-primary">RX</span>
              </div>
              <p className="text-text-secondary max-w-xs">Your trusted online pharmacy for authentic medicines and wellness products.</p>
            </div>
            <div className="flex gap-8">
              <div className="flex flex-col gap-2">
                <strong className="mb-2 text-text-primary">Quick Links</strong>
                <a href="#" className="text-text-secondary hover:text-primary transition-colors">About Us</a>
                <a href="#" className="text-text-secondary hover:text-primary transition-colors">Contact</a>
                <a href="#" className="text-text-secondary hover:text-primary transition-colors">FAQs</a>
              </div>
              <div className="flex flex-col gap-2">
                <strong className="mb-2 text-text-primary">Legal</strong>
                <a href="#" className="text-text-secondary hover:text-primary transition-colors">Terms of Service</a>
                <a href="#" className="text-text-secondary hover:text-primary transition-colors">Privacy Policy</a>
                <a href="#" className="text-text-secondary hover:text-primary transition-colors">Return Policy</a>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-12 pt-6 text-center text-text-secondary text-sm">
            &copy; {new Date().getFullYear()} DawaRx. All rights reserved. Goodlife Pharmacy Clone.
          </div>
        </div>
      </footer>
    </div>
  );
}
