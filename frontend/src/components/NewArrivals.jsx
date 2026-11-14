import { useEffect, useRef } from 'react';
import ProductCard from './ProductCard';

export default function NewArrivals({ products = [] }) {
    const sliderRef = useRef(null);

    const scroll = (direction) => {
        const slider = sliderRef.current;
        if (!slider) return;
        const scrollDistance = slider.clientWidth + 24;
        slider.scrollBy({
            left: direction === 'next' ? scrollDistance : -scrollDistance,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider || products.length === 0) return;

        const interval = setInterval(() => {
            const maxScroll = slider.scrollWidth - slider.clientWidth;
            if (slider.scrollLeft >= maxScroll - 15) {
                slider.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                slider.scrollBy({ left: slider.clientWidth + 24, behavior: 'smooth' });
            }
        }, 4000);

        return () => clearInterval(interval);
    }, [products]);

    if (!products.length) return null;

    return (
        <section className="bg-blush/40 py-32 lg:mx-6 overflow-hidden">
            <div className="max-w-8xl mx-auto px-6 relative">
                {/* <div className="text-center mb-20">
                    <p className="eyebrow mb-4">Just In</p>
                    <h2 className="font-display text-5xl md:text-6xl">New Arrivals</h2>
                </div> */}

                {/* Left Arrow Button */}
                <button
                    onClick={() => scroll('prev')}
                    aria-label="Previous"
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-20 text-ink/40 hover:text-ink transition-colors"
                >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                {/* Right Arrow Button */}
                <button
                    onClick={() => scroll('next')}
                    aria-label="Next"
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-20 text-ink/40 hover:text-ink transition-colors"
                >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </button>

                {/* Horizontal 4-Card Slider Track */}
                <div
                    ref={sliderRef}
                    className="flex gap-6 overflow-x-auto lg:mx-6 scroll-smooth px-8 snap-x snap-mandatory"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {products.map((p) => (
                        <div
                            key={p.id}
                            className="w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-(3*24px))/4)] shrink-0 snap-start"
                        >
                            <ProductCard product={p} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}