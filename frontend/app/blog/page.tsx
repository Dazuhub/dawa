import Navbar from '../components/Navbar';
import Link from 'next/link';

export default async function BlogPage() {
    // Fetch mock blogs from backend
    let posts = [];
    try {
        const res = await fetch('http://localhost:5000/api/blogs', {
            cache: 'no-store'
        });
        if (res.ok) {
            posts = await res.json();
        }
    } catch (error) {
        console.error('Failed to fetch blogs:', error);
    }

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12">
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-[#4a2a68] mb-4">Goodlife Health Articles</h1>
                    <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                        Expert advice, wellness tips, and the latest health news from our qualified professionals.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {posts.length > 0 ? (
                        posts.map((post: any) => (
                            <article key={post.id} className="bg-surface rounded-2xl overflow-hidden shadow-sm border border-border transition-all hover:-translate-y-2 hover:shadow-xl group flex flex-col">
                                <div className="relative h-48 overflow-hidden bg-gray-100">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary">
                                        {post.category}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="text-xs text-text-secondary mb-3 flex items-center gap-2">
                                        <span>{post.date}</span>
                                        <span>•</span>
                                        <span>{post.readTime}</span>
                                    </div>
                                    <h2 className="text-xl font-bold text-text-primary mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                                        {post.title}
                                    </h2>
                                    <p className="text-text-secondary line-clamp-3 mb-6 flex-1 text-sm">
                                        {post.excerpt}
                                    </p>
                                    <Link href={`/blog/${post.id}`} className="mt-auto text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                                        Read Full Article
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="5" y1="12" x2="19" y2="12"></line>
                                            <polyline points="12 5 19 12 12 19"></polyline>
                                        </svg>
                                    </Link>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center text-text-secondary">
                            No blog posts available at the moment. Please check back later!
                        </div>
                    )}
                </div>
            </main>

            <footer className="bg-surface border-t border-border py-12 mt-auto pb-24 md:pb-12">
                <div className="w-full max-w-7xl mx-auto px-6 text-center text-text-secondary text-sm">
                    &copy; {new Date().getFullYear()} DawaRx Blog. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
