import Navbar from '../../components/Navbar';
import ProductCard from '../../components/ProductCard';

// Using Promise for params to match standard Next.js 15 Server Component behavior
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const categoryMap: { [key: string]: string } = {
        'medicines': 'Medicines',
        'personal-care': 'Personal Care',
        'consult': 'Consult',
        'medical-gadgets': 'Medical Gadgets'
    };

    const currentCategoryLabel = categoryMap[slug] || 'Products';

    // Fetch category specific mock products
    let products = [];
    try {
        const res = await fetch(`http://localhost:5000/api/products/category/${categoryMap[slug] || slug}`, {
            cache: 'no-store'
        });
        if (res.ok) {
            products = await res.json();
        }
    } catch (error) {
        console.error('Failed to fetch products:', error);
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-4xl font-bold mb-8 text-text-primary flex items-center gap-3 before:content-[''] before:block before:w-1.5 before:h-8 before:bg-primary before:rounded-sm">
                    {currentCategoryLabel}
                </h1>

                <div className="border-b border-border mb-8 pb-4">
                    <p className="text-text-secondary">
                        Showing all products in the <strong>{currentCategoryLabel}</strong> category.
                    </p>
                </div>

                <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4 md:gap-8 mb-16">
                    {products.length > 0 ? (
                        products.map((product: any) => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <div className="col-span-full py-16 text-center bg-surface border border-border rounded-xl shadow-sm">
                            <h3 className="text-xl font-medium text-text-primary mb-2">No products found</h3>
                            <p className="text-text-secondary">Try selecting a different category from the navigation.</p>
                        </div>
                    )}
                </div>
            </main>

            <footer className="bg-surface border-t border-border py-12 mt-auto">
                <div className="w-full max-w-7xl mx-auto px-6 text-center text-text-secondary text-sm">
                    &copy; {new Date().getFullYear()} DawaRx. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
