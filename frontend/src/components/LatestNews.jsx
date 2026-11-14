import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function LatestNews() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/blog/')
            .then((res) => {
                const data = res.data.results || res.data;
                setPosts((Array.isArray(data) ? data : []).slice(0, 4));
            })
            .catch(() => setPosts([]))
            .finally(() => setLoading(false));
    }, []);

    if (!loading && posts.length === 0) return null;

    return (
        <section className="bg-white py-20 lg:m-0 px-4 sm:px-6">
            {/* Header matching screenshot */}
            <div className="text-center mb-14">
                <h2 className="text-3xl lg:text-5xl font-normal  text-neutral-900">
                    — Recent Blogs —
                </h2>
                <p className="text-xl text-neutral-400 italic mt-1 font-serif">
                    Elegance attitude longines
                </p>
            </div>

            {loading ? (
                <p className="text-center text-xs tracking-widest uppercase text-neutral-400 py-16">Loading…</p>
            ) : (
                <div className="max-w-8xl lg:mx-10 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {posts.map((post) => {
                        const formattedDate = new Date(post.created_at || Date.now()).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                        });

                        return (
                            <article
                                key={post.id}
                                className="bg-white border border-neutral-100 flex flex-col justify-between shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow duration-300"
                            >
                                <div>
                                    {/* Cover Image + Tag badge */}
                                    <div className="relative aspect-4/3 overflow-hidden bg-neutral-100">
                                        <Link to={`/blog/${post.slug || post.id}`} className="block w-full h-full">
                                            <img
                                                src={post.cover_image || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80'}
                                                alt={post.title}
                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                            />
                                        </Link>
                                        <span className="absolute bottom-0 right-0 bg-black text-white text-[9px] uppercase tracking-widest font-medium px-3 py-1.5">
                                            {post.category?.name || 'JEWELLERY'}
                                        </span>
                                    </div>

                                    {/* Text Body */}
                                    <div className="p-6">
                                        <Link to={`/blog/${post.slug || post.id}`}>
                                            <h3 className="text-[25px] font-normal text-neutral-800 leading-snug line-clamp-2 hover:text-neutral-500 transition-colors">
                                                {post.title}
                                            </h3>
                                        </Link>
                                        <p className="text-[17px] text-neutral-400 mt-2 leading-relaxed line-clamp-2">
                                            {post.excerpt || post.content?.slice(0, 90) || 'Let the beauty of what you love be what you do. Simply dummy text…'}
                                        </p>
                                    </div>
                                </div>

                                {/* Card Footer: Date & Author */}
                                <div className="px-6 pb-6 pt-2 border-t border-neutral-50 flex items-center text-[16px] text-neutral-400">
                                    <span>{formattedDate}</span>
                                    <span className="mx-1.5">|</span>
                                    <span>By {post.author_name || 'Alexis Richards'}</span>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
}