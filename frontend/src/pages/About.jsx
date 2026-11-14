import { Link } from 'react-router-dom';

const VALUES = [
    {
        num: '01',
        title: 'Recycled Precious Metals',
        desc: 'All 14k and 18k gold is sourced from certified recycled streams to lessen environmental footprints without compromising weight, luster, or durability.All 14k and 18k gold is sourced from certified recycled streams to lessen environmental footprints without compromising weight, luster, or durability'
    },
    {
        num: '02',
        title: 'Conflict-Free Gemstones',
        desc: 'Every diamond and colored gem complies strictly with the Kimberley Process, hand-selected for exceptional clarity and traced back to responsible mining origins.All 14k and 18k gold is sourced from certified recycled streams to lessen environmental footprints without compromising weight, luster, or durability'
    },
    {
        num: '03',
        title: 'Master Benchwork',
        desc: 'Our pieces are handcrafted in limited batches by third-generation goldsmiths, honoring time-tested lost-wax casting and meticulous prong setting.All 14k and 18k gold is sourced from certified recycled streams to lessen environmental footprints without compromising weight, luster, or durability'
    }
];

const MILESTONES = [
    { year: '2019', event: 'The first Aurelle capsule launches with six signature solid gold rings.' },
    { year: '2021', event: 'Transitioned all production to 100% recycled solid gold and platinum alloys.' },
    { year: '2023', event: 'Partnered with artisanal stone-cutters in Jaipur to ethically source colored gems.' },
    { year: 'Present', event: 'Crafting modern heirlooms enjoyed by thousands of collectors worldwide.' },
];

export default function About() {
    return (
        <div className="bg-[#FAF9F5] text-neutral-900 overflow-hidden">

            {/* ── 1. Hero Section ── */}
            <section className="relative py-28 md:py-36 px-6 border-b border-neutral-200/70 bg-gradient-to-b from-white to-[#FAF9F5]">
                <div className="max-w-7xl mx-auto text-center">
                    <p className="text-xs uppercase tracking-[0.35em] text-[#C5A265] font-medium mb-4">
                        The Atelier & Heritage
                    </p>
                    <h1 className="font-display text-5xl md:text-7xl leading-tight font-light tracking-tight text-neutral-900 mb-8">
                        Everyday Heirlooms, <br className="hidden sm:inline" />
                        <span className="italic font-normal font-serif">Artfully Sculpted.</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-sm sm:text-base text-neutral-600 leading-relaxed font-light">
                        Aurelle was founded on a simple conviction: jewelry should feel intensely personal,
                        not fragile in the untouchable sense. We craft timeless pieces meant to be lived in,
                        layered freely, and passed down across generations.
                        Aurelle was founded on a simple conviction: jewelry should feel intensely personal,
                        not fragile in the untouchable sense. We craft timeless pieces meant to be lived in,
                        layered freely, and passed down across generations.
                    </p>
                </div>
            </section>

            {/* ── 2. Editorial Dual Split: The Vision ── */}
            <section className="max-w-8xl mx-auto px-6 py-20 lg:mx-18 lg:py-28">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    <div className="lg:col-span-6 relative">
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-neutral-100">
                            <img
                                src="https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&w=1000&q=80"
                                alt="Jewelry Crafting Benchwork"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 bg-white border border-neutral-200/80 p-6 rounded-2xl shadow-xl hidden sm:block max-w-xs">
                            <p className="font-display text-2xl text-[#C5A265] mb-1">Zero Shortcuts</p>
                            <p className="text-xs text-neutral-500 font-light leading-relaxed">
                                Each band is polished inside and out for effortless daily comfort.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-6 space-y-6">
                        <span className="text-[11px] uppercase tracking-widest text-[#C5A265] font-semibold">
                            Craft Philosophy
                        </span>
                        <h2 className="font-display text-3xl sm:text-4xl text-neutral-900 leading-snug">
                            Details you feel before you even see them.
                        </h2>
                        <p className="text-neutral-600 text-xl leading-relaxed font-light">
                            We collaborate exclusively with a tight circle of master goldsmiths and certified stone-setters.
                            To us, luxury is unhurried. It reveals itself in the quiet weight of a clasp, the smooth taper
                            of a bezel, and the structural integrity of every prong holding a rare stone.
                            We collaborate exclusively with a tight circle of master goldsmiths and certified stone-setters.
                            To us, luxury is unhurried. It reveals itself in the quiet weight of a clasp, the smooth taper
                            of a bezel, and the structural integrity of every prong holding a rare stone.
                            We collaborate exclusively with a tight circle of master goldsmiths and certified stone-setters.
                            To us, luxury is unhurried. It reveals itself in the quiet weight of a clasp, the smooth taper
                            of a bezel, and the structural integrity of every prong holding a rare stone.
                        </p>
                        <p className="text-neutral-600 text-sm leading-relaxed font-light">
                            We decline fleeting micro-trends and mass factory molds. By producing in deliberate micro-batches,
                            we maintain strict artisanal oversight while preventing the waste inherent to commercial retail.
                        </p>
                        <div className="pt-4 border-t border-neutral-200 flex items-center gap-8">
                            <div>
                                <h3 className="font-display text-3xl text-neutral-900">100%</h3>
                                <p className="text-[11px] uppercase tracking-widest text-neutral-500 mt-1">Recycled Gold</p>
                            </div>
                            <div className="h-10 w-[1px] bg-neutral-200" />
                            <div>
                                <h3 className="font-display text-3xl text-neutral-900">GIA/IGI</h3>
                                <p className="text-[11px] uppercase tracking-widest text-neutral-500 mt-1">Graded Stones</p>
                            </div>
                            <div className="h-10 w-[1px] bg-neutral-200" />
                            <div>
                                <h3 className="font-display text-3xl text-neutral-900">Lifetime</h3>
                                <p className="text-[11px] uppercase tracking-widest text-neutral-500 mt-1">Service Warranty</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 3. Pillars / Values ── */}
            <section className="bg-white border-y border-neutral-200 py-24">
                <div className="max-w-8xl lg:mx-20 mx-auto px-6">
                    <div className="text-center max-w-xl mx-auto mb-16">
                        <span className="text-xs uppercase tracking-widest text-[#C5A265] font-medium">Commitment</span>
                        <h2 className="font-display text-3xl sm:text-4xl text-neutral-900 mt-2">Ethical by Standard</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {VALUES.map((val) => (
                            <div
                                key={val.num}
                                className="bg-[#FAF9F5] border border-neutral-200/70 p-8 sm:p-10 rounded-2xl flex flex-col justify-between hover:border-[#C5A265]/50 transition-colors duration-300"
                            >
                                <div>
                                    <span className="font-mono text-xl text-[#C5A265] font-bold block mb-4">
                                        {val.num}
                                    </span>
                                    <h3 className="font-display text-2xl text-neutral-900 mb-3">{val.title}</h3>
                                    <p className="text-xl sm:text-sm text-neutral-600 leading-relaxed font-light">
                                        {val.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 4. Our Journey (Timeline) ── */}
            <section className="max-w-4xl mx-auto px-6 py-24">
                <div className="text-center mb-16">
                    <span className="text-xs uppercase tracking-widest text-[#C5A265] font-medium">Evolution</span>
                    <h2 className="font-display text-3xl sm:text-4xl text-neutral-900 mt-2">The Aurelle Timeline</h2>
                </div>

                <div className="border-l border-neutral-300 pl-6 sm:pl-8 space-y-10 ml-4">
                    {MILESTONES.map((item, idx) => (
                        <div key={idx} className="relative">
                            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white bg-[#C5A265] shadow" />
                            <span className="text-xs font-mono font-semibold tracking-wider text-neutral-400">
                                {item.year}
                            </span>
                            <p className="text-xl sm:text-base text-neutral-700 font-light mt-1">
                                {item.event}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── 5. Bottom Atelier Invitation / CTA ── */}
            <section className="bg-neutral-950 text-white py-24 px-6 text-center">
                <div className="max-w-2xl mx-auto">
                    <p className="text-xs uppercase tracking-[0.3em] text-[#C5A265] mb-4">Your Story Begins</p>
                    <h2 className="font-display text-4xl sm:text-5xl font-light mb-6">Find Your Signature Piece</h2>
                    <p className="text-neutral-400 text-sm font-light leading-relaxed mb-10">
                        Whether celebrating a personal victory, an anniversary, or an everyday gesture of self-love,
                        our collection is designed to accompany your memorable moments.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/products"
                            className="bg-[#C5A265] hover:bg-white text-neutral-950 px-8 py-3.5 text-xs uppercase tracking-widest font-semibold rounded-full transition-all duration-300"
                        >
                            Explore Collection
                        </Link>
                        <Link
                            to="/blog"
                            className="border border-neutral-700 hover:border-white text-neutral-300 hover:text-white px-8 py-3.5 text-xs uppercase tracking-widest font-semibold rounded-full transition-colors duration-300"
                        >
                            Read Our Journal
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
}