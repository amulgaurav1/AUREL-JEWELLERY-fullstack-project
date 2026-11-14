import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import slide1 from '../assets/hero/slide1.webp';
import slide2 from '../assets/hero/slide2.webp';
import slide3 from '../assets/hero/slide3.webp';

const slides = [
    {
        image: slide1,
        tagline: 'Live the moment',
        heading: 'World Jewelry',
        subtext: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod',
        buttonText: 'See Collection',
        buttonLink: '/products',
    },
    {
        image: slide2,
        tagline: "Love's embrace",
        heading: 'Timeless Rings',
        subtext: 'Crafted with intention, designed to be worn every day',
        buttonText: 'Shop Rings',
        buttonLink: '/products',
    },
    {
        image: slide3,
        tagline: 'New Arrivals',
        heading: 'The Autumn Edit',
        subtext: 'Our latest pieces, in gold and gemstone',
        buttonText: 'Explore',
        buttonLink: '/collections',
    },
];

export default function HeroSlider() {
    const [index, setIndex] = useState(0);

    const next = useCallback(() => {
        setIndex((i) => (i + 1) % slides.length);
    }, []);

    const prev = () => {
        setIndex((i) => (i - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        const timer = setInterval(next, 6000);
        return () => clearInterval(timer);
    }, [next]);

    const slide = slides[index];

    return (
        <section className="relative bg-ivory overflow-hidden">
            <div className="relative h-[85vh] min-h-[560px]">
                <img
                    src={slide.image}
                    alt={slide.heading}
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-ivory/20" />

                <button
                    onClick={prev}
                    aria-label="Previous slide"
                    className="absolute left-6 top-1/2 -translate-y-1/2 text-3xl text-ink/50 hover:text-gold transition-colors"
                >
                    ‹
                </button>
                <button
                    onClick={next}
                    aria-label="Next slide"
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-3xl text-ink/50 hover:text-gold transition-colors"
                >
                    ›
                </button>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <p className="font-display text-2xl md:text-3xl text-ink/80 mb-2">{slide.tagline}</p>
                    <h1 className="font-display text-5xl md:text-7xl text-ink border-b border-gold/60 pb-4 mb-6 max-w-3xl">
                        {slide.heading}
                    </h1>
                    <p className="text-xs md:text-sm uppercase tracking-widest text-ink/60 border-b border-line pb-4 mb-10 max-w-lg">
                        {slide.subtext}
                    </p>
                    <Link
                        to={slide.buttonLink}
                        className="bg-ink text-ivory px-8 py-4 text-xs uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300"
                    >
                        {slide.buttonText}
                    </Link>
                </div>

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            className={`w-2 h-2 rounded-full transition-colors ${i === index ? 'bg-gold' : 'bg-ink/20'}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}