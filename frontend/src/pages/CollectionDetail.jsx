import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function CollectionDetail() {
    const { slug } = useParams();
    const [collection, setCollection] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        api.get(`/collections/${slug}/`)
            .then((res) => setCollection(res.data))
            .catch(() => setCollection(null))
            .finally(() => setLoading(false));
    }, [slug]);

    if (loading) {
        return <p className="py-40 text-center text-gold text-xs uppercase tracking-[0.3em]">Curating Collection…</p>;
    }

    if (!collection) {
        return (
            <div className="py-40 text-center">
                <h2 className="font-display text-2xl mb-4 text-ink">Collection not found</h2>
                <Link to="/products" className="text-xs uppercase tracking-widest text-gold underline underline-offset-4">
                    Return to Catalog
                </Link>
            </div>
        );
    }

    const heroImage = collection.cover_image || collection.image || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1920&q=80';
    const products = collection.products || [];

    return (
        <div className="bg-[#FAF9F5] min-h-screen">
            {/* ── Editorial Hero with Background Image Overlay ── */}
            <section className="relative h-[65vh] min-h-[440px] flex items-center justify-center overflow-hidden">
                {/* Background Banner */}
                <div className="absolute inset-0">
                    <img
                        src={heroImage}
                        alt={collection.name}
                        className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
                    />
                    {/* Multi-layered luxury gradient for legibility */}
                    <div className="absolute inset-0 bg-neutral-950/45 mix-blend-multiply" />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-neutral-950/20 to-neutral-950/40" />
                </div>

                {/* Floating Content Card */}
                <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto">
                    <nav className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold/90 mb-4 font-medium">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <span>Collections</span>
                    </nav>

                    <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-tight mb-4 drop-shadow-sm">
                        {collection.name}
                    </h1>

                    {collection.description && (
                        <p className="text-xs sm:text-sm text-neutral-200/90 font-light leading-relaxed max-w-xl mx-auto tracking-wide">
                            {collection.description}
                        </p>
                    )}

                    <div className="mt-8 flex items-center justify-center gap-3">
                        <span className="h-[1px] w-8 bg-gold/60" />
                        <span className="text-[11px] uppercase tracking-widest text-neutral-300 font-medium">
                            {products.length} {products.length === 1 ? 'Design' : 'Exclusive Designs'}
                        </span>
                        <span className="h-[1px] w-8 bg-gold/60" />
                    </div>
                </div>
            </section>

            {/* ── Product Grid Section ── */}
            <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
                {products.length === 0 ? (
                    <div className="text-center py-20 bg-white border border-line rounded-2xl max-w-lg mx-auto shadow-sm">
                        <h3 className="font-display text-2xl text-ink mb-2">Awaiting New Additions</h3>
                        <p className="text-ink/60 text-xs leading-relaxed max-w-xs mx-auto mb-6">
                            Pieces from this capsule are currently being set in our atelier.
                        </p>
                        <Link
                            to="/products"
                            className="inline-block bg-neutral-900 hover:bg-gold text-white hover:text-ink text-xs uppercase tracking-widest font-semibold px-8 py-3 rounded-full transition-colors"
                        >
                            Browse Available Pieces
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                        {products.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}