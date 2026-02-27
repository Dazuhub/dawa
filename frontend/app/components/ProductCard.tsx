import Image from 'next/image';

interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    image: string;
}

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className="bg-surface rounded-2xl overflow-hidden shadow-sm transition-all border border-border flex flex-col relative group hover:-translate-y-1 hover:shadow-lg hover:border-primary-light">
            <div className="relative pt-[100%] bg-background overflow-hidden">
                {/* Placeholder badge for demonstration */}
                <span className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
                    Top Seller
                </span>
                <img
                    src={product.image}
                    alt={product.name}
                    className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                />
            </div>

            <div className="p-4 md:p-6 flex flex-col flex-1">
                <span className="text-xs text-text-secondary uppercase tracking-wider mb-2">{product.category}</span>
                <h3 className="text-base md:text-lg font-semibold mb-2 text-text-primary line-clamp-2 flex-1" title={product.name}>{product.name}</h3>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                    <span className="text-lg md:text-xl font-bold text-primary">KES {product.price.toLocaleString()}</span>
                    <button
                        className="bg-primary-light text-white w-9 h-9 rounded-full flex items-center justify-center transition-all group-hover:bg-primary group-hover:scale-110"
                        aria-label={`Add ${product.name} to cart`}
                        title="Add to Cart"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 9h14l1 10H4L5 9z" />
                            <path d="M10 9V5a2 2 0 0 1 4 0v4" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
