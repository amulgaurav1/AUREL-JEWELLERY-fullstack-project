import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Collections() {
    const [collections, setCollections] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/collections/')
            .then((res) => setCollections(res.data.results || res.data || []))
            .catch(() => setCollections([]))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="bg-[#FAF9F5] min-h-screen py-20 lg:py-28">
            <div className="max-w-8xl lg:mx-18 mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
                    <p className="eyebrow mb-3">Curated Capsules</p>
                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink font-light tracking-tight mb-4">
                        The Collections
                    </h1>
                    <p className="text-ink/60 text-xs sm:text-sm font-light leading-relaxed">
                        Each capsule is thoughtfully developed around a design philosophy—combining sculptural form,
                        rare gemstones, and ethical bench craft.
                    </p>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                        {[1, 2, 3].map((n) => (
                            <div key={n} className="rounded-3xl bg-white border border-line/60 p-4 animate-pulse">
                                <div className="aspect-[4/5] bg-neutral-100 rounded-2xl mb-4" />
                                <div className="h-5 bg-neutral-100 rounded w-2/3 mx-auto mb-2" />
                                <div className="h-3 bg-neutral-100 rounded w-1/3 mx-auto" />
                            </div>
                        ))}
                    </div>
                ) : collections.length === 0 ? (
                    <div className="text-center py-24 bg-white border border-line rounded-3xl max-w-lg mx-auto shadow-sm">
                        <p className="font-display text-2xl text-ink mb-2">No Collections Found</p>
                        <p className="text-xs text-ink/60 font-light mb-6">New capsule lines are currently being prepared in the atelier.</p>
                        <Link
                            to="/products"
                            className="inline-block bg-neutral-900 hover:bg-gold text-white hover:text-ink text-xs uppercase tracking-widest font-semibold px-8 py-3.5 rounded-full transition-all duration-300"
                        >
                            Browse All Products
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                        {collections.map((c) => {
                            const image = c.banner_image || c.cover_image || c.image;
                            const count = c.product_count ?? c.products?.length ?? 0;

                            return (
                                <Link
                                    key={c.id}
                                    to={`/collections/${c.slug}`}
                                    className="group relative bg-white border border-line hover:border-neutral-400 rounded-3xl overflow-hidden p-3.5 flex flex-col justify-between transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
                                >
                                    {/* Image Container with Elegant Editorial Aspect Ratio */}
                                    <div className="relative aspect-[4/5] bg-blush/40 rounded-2xl overflow-hidden mb-6">
                                        {image ? (
                                            <img
                                                src={image}
                                                alt={c.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center font-display text-3xl text-ink/20">
                                                Aurelle
                                            </div>
                                        )}

                                        {/* Luxury Gradient Tint */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                        {/* Floating Badge */}
                                        <span className="absolute top-3.5 right-3.5 bg-white/90 backdrop-blur-md text-ink text-[10px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded-full shadow-sm border border-white/60">
                                            {count} {count === 1 ? 'Piece' : 'Pieces'}
                                        </span>

                                        {/* Bottom Action Pill on Hover */}
                                        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                            <div className="w-full bg-white/95 backdrop-blur-md text-neutral-900 text-center py-2.5 rounded-xl text-xs uppercase tracking-widest font-semibold shadow-lg">
                                                View Collection →
                                            </div>
                                        </div>
                                    </div>

                                    {/* Card Metadata */}
                                    <div className="text-center px-4 pb-4">
                                        <h3 className="font-display text-2xl text-ink group-hover:text-gold transition-colors duration-300">
                                            {c.name}
                                        </h3>
                                        {c.description ? (
                                            <p className="text-ink/60 text-xs font-light line-clamp-2 mt-2 leading-relaxed">
                                                {c.description}
                                            </p>
                                        ) : (
                                            <p className="text-ink/40 text-[11px] uppercase tracking-widest mt-1 font-light">
                                                Handcrafted Capsule
                                            </p>
                                        )}
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}