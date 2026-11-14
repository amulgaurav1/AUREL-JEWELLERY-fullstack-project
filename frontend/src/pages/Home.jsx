import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import HeroSlider from '../components/HeroSlider';
import FeaturedTabs from '../components/FeaturedTabs';
import LatestNews from '../components/LatestNews';
import PromoBanners from '../components/PromoBanners';
import NewArrivals from '../components/NewArrivals';

export default function Home() {
    const [collections, setCollections] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const sliderRef = useRef(null);

    useEffect(() => {
        Promise.all([api.get('/collections/'), api.get('/products/')])
            .then(([c, p]) => {
                setCollections(c.data.results || c.data);
                setProducts(p.data.results || p.data);
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="py-32 text-center font-body text-sm tracking-widest uppercase text-gold">Loading…</div>;

    return (
        <div>
            <HeroSlider />

            {/* Curated Collections */}
            <section className="w-full py-32">
                <div className="max-w-8xl mx-auto px-6 sm:px-6 lg:px-14">
                    <div className="text-center mb-20">
                        <p className="eyebrow mb-4">Curated</p>
                        <h2 className="font-display text-5xl md:text-6xl">Popular Collections</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {collections.map((c) => (
                            <Link key={c.id} to={`/collections/${c.slug}`} className="group text-center">
                                <div className="aspect-[4/5] overflow-hidden bg-blush mb-5">
                                    {c.banner_image && (
                                        <img
                                            src={c.banner_image}
                                            alt={c.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                    )}
                                </div>
                                <h3 className="font-display text-2xl thread-link">{c.name}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            <PromoBanners />

            <FeaturedTabs />

            <section>
                <div className="text-center mt-25">
                    <p className="eyebrow mb-4">Just In</p>
                    <h2 className="font-display text-5xl md:text-6xl">New Arrivals</h2>
                </div>
                <NewArrivals products={products} />
            </section>




            <section>
                <LatestNews />
            </section>
        </div>
    );
}