import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Blog() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/blog/')
            .then((res) => setPosts(res.data.results || res.data || []))
            .catch(() => setPosts([]))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="max-w-8xl mx-auto px-6 lg:mx-15 py-20 lg:py-28">
            <div className="text-center mb-16">
                <p className="eyebrow mb-3">Journal</p>
                <h1 className="font-display text-4xl sm:text-5xl text-ink">The Aurelle Edit</h1>
            </div>

            {loading ? (
                <p className="text-center text-gold text-sm tracking-widest uppercase py-24">Loading…</p>
            ) : posts.length === 0 ? (
                <p className="text-center text-ink/60 py-20">No stories published yet.</p>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {posts.map((post) => (
                        <article
                            key={post.id}
                            className="bg-white border border-line rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-shadow duration-300"
                        >
                            <div>
                                {/* Substantial 16:9 Image Container */}
                                <Link to={`/blog/${post.slug || post.id}`} className="block overflow-hidden bg-blush aspect-[16/9]">
                                    {post.cover_image ? (
                                        <img
                                            src={post.cover_image}
                                            alt={post.title}
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-ink/20 font-display text-3xl">
                                            Aurelle
                                        </div>
                                    )}
                                </Link>

                                <div className="p-8 sm:p-10">
                                    {/* Author & Date metadata */}
                                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-ink/40 mb-4 font-medium">
                                        <span>
                                            {new Date(post.created_at).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'long',
                                                year: 'numeric',
                                            })}
                                        </span>
                                        <span>•</span>
                                        <span>{post.author_name || 'Aurelle Studio'}</span>
                                    </div>

                                    {/* Headline */}
                                    <Link to={`/blog/${post.slug || post.id}`}>
                                        <h2 className="font-display text-2xl sm:text-3xl text-ink leading-snug hover:text-gold transition-colors mb-4">
                                            {post.title}
                                        </h2>
                                    </Link>

                                    {/* Snippet Content */}
                                    <p className="text-ink/70 text-sm leading-relaxed line-clamp-3 font-light">
                                        {post.content}
                                    </p>
                                </div>
                            </div>

                            {/* Card Footer with Post Comment CTA */}
                            <div className="px-8 pb-8 sm:px-10 sm:pb-10 pt-4 border-t border-line/50 flex items-center justify-between">
                                <Link
                                    to={`/blog/${post.slug || post.id}#comments`}
                                    className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-gold text-white hover:text-ink text-xs uppercase tracking-widest font-semibold px-6 py-3 rounded transition-all duration-300 shadow-sm"
                                >
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                    </svg>
                                    Post Comment
                                </Link>

                                <Link
                                    to={`/blog/${post.slug || post.id}`}
                                    className="text-xs uppercase tracking-widest font-semibold text-ink/70 hover:text-neutral-900 thread-link"
                                >
                                    Read Article →
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}