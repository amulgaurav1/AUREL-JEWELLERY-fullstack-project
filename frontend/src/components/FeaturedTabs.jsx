import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from './ProductCard';

export default function FeaturedTabs() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/products/?is_featured=true')
            .then((res) => setProducts((Array.isArray(res.data.results || res.data) ? (res.data.results || res.data) : []).slice(0, 8)))
            .catch(() => setProducts([]))
            .finally(() => setLoading(false));
    }, []);

    if (!loading && products.length === 0) return null;

    return (
        <section className="bg-white py-16 px-4 max-w-7xl mx-auto lg:m-9 lg:p-4 lg:max-w-none">
            {/* Header */}
            <div className="text-center mb-12">
                <h2 className="text-3xl font-normal tracking-wide text-neutral-900">— Feature Products —</h2>
                <p className="text-xs text-neutral-500 italic mt-1">Elegance an attitude longines</p>
            </div>

            {/* Main Layout: Banner Left + Products Right */}
            <div className="flex flex-col lg:flex-row gap-6 items-stretch">
                {/* Left Promo Banner */}
                <div className="lg:w-1/3 relative min-h-[420px] bg-[#f7f2ec] overflow-hidden flex flex-col justify-between p-8">
                    <div className="relative z-10">
                        <span className="text-[10px] tracking-widest uppercase text-neutral-500">— GET 25% DISCOUNT</span>
                        <h3 className="text-2xl font-serif text-neutral-900 mt-2 leading-snug">Elegant luxury<br />ring collection</h3>
                        <Link to="/collections" className="inline-block mt-4 bg-black text-white text-[11px] uppercase tracking-wider px-5 py-2.5 hover:bg-neutral-800">
                            Shop Collections
                        </Link>
                    </div>
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" alt="Collection" className="absolute inset-0 w-full h-full object-cover object-center" />
                </div>

                {/* Right Products Grid */}
                <div className="lg:w-2/3">
                    {loading ? (
                        <p className="text-center text-xs tracking-widest uppercase text-neutral-400 py-20">Loading…</p>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                            {products.map((p) => <ProductCard key={p.id} product={p} />)}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}