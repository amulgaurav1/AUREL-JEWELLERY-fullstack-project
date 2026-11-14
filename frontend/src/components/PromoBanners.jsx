import { Link } from 'react-router-dom';

export default function PromoBanners() {
    return (
        <section className="w-full bg-white">
            {/* Top Row: 3 Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 min-h-[440px]">
                {/* Block 1: Model with Necklace (5 cols) */}
                <div className="lg:col-span-5 relative bg-[#e3d7cb]  flex items-center justify-start p-8 overflow-hidden min-h-[580px]">
                    <div className="relative  z-10 max-w-[150px]">
                        <h3 className="  font-serif lg:text-2xl  text-neutral-900 leading-snug">
                            Luxury and<br />elegant ring
                        </h3>
                        <Link to="/products" className="inline-block lg:text-xl text-[10px] tracking-widest uppercase font-semibold text-neutral-800 border-b border-neutral-800 pb-0.5 mt-4 hover:text-gold hover:border-gold transition-colors">
                            SHOP NOW
                        </Link>
                    </div>
                    <img
                        src="/Banners/banner-1.webp"
                        alt="Luxury and elegant ring"
                        className="absolute right-0 bottom-0 h-full w-auto object-cover object-left"
                    />
                </div>

                {/* Block 2: Gold Earrings Clearance (3 cols) */}
                <div className="lg:col-span-3 relative bg-[#f7f7f7] flex flex-col justify-between items-center p-8 text-center min-h-[380px]">
                    <div className="w-full flex-1 flex items-center justify-center">
                        <img
                            src="/Banners/banner-2.webp"
                            alt="Gold Earrings"
                            className="max-h-56 object-contain"
                        />
                    </div>
                    <p className="text-xs uppercase lg:text-2xl tracking-widest text-neutral-800 font-medium mt-4">
                        70% off select<br />gold clearance
                    </p>
                </div>

                {/* Block 3: Model with Pink Dress (4 cols) */}
                <div className="lg:col-span-4 relative bg-[#ede6df] flex items-center justify-start p-8 overflow-hidden min-h-[380px]">
                    <div className="relative z-10 max-w-[150px]">
                        <h3 className="text-base sm:text-lg lg:text-2xl  font-serif text-neutral-900 leading-snug">
                            Necklace<br />collection
                        </h3>
                        <Link to="/products" className="inline-block text-[10px] tracking-widest uppercase font-semibold text-neutral-800 border-b border-neutral-800 pb-0.5 mt-4 hover:text-gold hover:border-gold transition-colors">
                            SHOP NOW
                        </Link>
                    </div>
                    <img
                        src="/Banners/banner-3.webp"
                        alt="Necklace collection"
                        className="absolute right-0 bottom-0 h-full w-auto object-cover object-left"
                    />
                </div>
            </div>

            {/* Bottom Row: 3 Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 min-h-[440px]">
                {/* Block 4: Up to 30% Off (3 cols) */}
                <div className="lg:col-span-3 bg-[#fdfdfd] border-t lg:border-t-0 border-neutral-100 flex flex-col items-center justify-center p-8 text-center min-h-[380px]">
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-sans tracking-widest lg:text-2xl uppercase text-neutral-600">UP TO</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.2">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                    </div>
                    <div className="text-7xl sm:text-8xl font-serif text-neutral-800 tracking-tight mt-1">
                        30<span className="text-4xl sm:text-5xl font-sans font-light">%</span>
                    </div>
                    <span className="text-xs uppercase tracking-widest text-neutral-500 mt-2 lg:text-2xl font-medium">OFF</span>
                </div>

                {/* Block 5: Centered Model with Statement Necklace (5 cols) */}
                <div className="lg:col-span-5 relative bg-[#eee6dd] flex items-center justify-end p-8 overflow-hidden min-h-[380px]">
                    <img
                        src="/Banners/banner-5.webp"
                        alt="New luxury collection"
                        className="absolute left-0 bottom-0 h-full w-auto object-cover object-right"
                    />
                    <div className="relative z-10 max-w-[170px] text-right">
                        <h3 className="text-base lg:text-2xl sm:text-lg font-serif text-neutral-900 leading-snug">
                            New luxury<br />collection
                        </h3>
                        <Link to="/products" className="inline-block lg:text-xl text-[10px] tracking-widest uppercase font-semibold text-neutral-800 border-b border-neutral-800 pb-0.5 mt-4 hover:text-gold hover:border-gold transition-colors">
                            SHOP NOW
                        </Link>
                    </div>
                </div>

                {/* Block 6: Jewelry Still Life (4 cols) */}
                <div className="lg:col-span-4 relative bg-[#fbfbfb] flex flex-col justify-between items-center p-8 min-h-[380px]">
                    <div className="text-center pt-2">
                        <h3 className="text-base sm:text-lg font-serif lg:text-2xl text-neutral-900 leading-snug">
                            New arrival<br />jewellery design
                        </h3>
                        <Link to="/products" className="inline-block lg:text-xl text-[10px] tracking-widest uppercase font-semibold text-neutral-800 border-b border-neutral-800 pb-0.5 mt-3 hover:text-gold hover:border-gold transition-colors">
                            SHOP NOW
                        </Link>
                    </div>
                    <div className="w-full flex items-end justify-center pb-2">
                        <img
                            src="/Banners/banner-6.webp"
                            alt="New arrival jewellery design"
                            className="max-h-48 object-contain"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}