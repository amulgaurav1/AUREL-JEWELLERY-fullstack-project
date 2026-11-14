import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email.trim()) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 4000);
        }
    };

    return (
        <footer className="bg-neutral-950 text-neutral-300 font-sans border-t border-neutral-800/80">
            {/* ── 1. Top Newsletter & Atelier Club Strip ── */}
            <div className="border-b border-neutral-850 py-14 px-6">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
                    <div className="max-w-md">
                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#C5A265] font-semibold mb-2">
                            The Inner Circle
                        </p>
                        <h4 className="font-display text-2xl sm:text-3xl text-white font-light tracking-tight">
                            Receive Private Invitations
                        </h4>
                        <p className="text-xs text-neutral-400 font-light mt-2 leading-relaxed">
                            Be the first to view private gemstone previews, archival releases, and bespoke atelier notes.
                        </p>
                    </div>

                    {/* Subscription Form */}
                    <form onSubmit={handleSubscribe} className="w-full max-w-md">
                        <div className="relative flex items-center">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email address"
                                className="w-full bg-neutral-900/90 border border-neutral-800 text-white placeholder-neutral-500 text-xs px-5 py-3.5 pr-28 rounded-full focus:outline-none focus:border-[#C5A265] transition-colors"
                            />
                            <button
                                type="submit"
                                className="absolute right-1.5 top-1.5 bottom-1.5 bg-[#C5A265] hover:bg-white text-neutral-950 text-[10px] uppercase tracking-widest font-semibold px-5 rounded-full transition-all duration-300"
                            >
                                Subscribe
                            </button>
                        </div>
                        {subscribed && (
                            <p className="text-[11px] text-[#C5A265] mt-2 text-center lg:text-left font-light">
                                Welcome to Aurelle. Check your inbox shortly.
                            </p>
                        )}
                    </form>
                </div>
            </div>

            {/* ── 2. Main Navigation & Company Info ── */}
            <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
                {/* Brand Column */}
                <div className="lg:col-span-2 space-y-4">
                    <span className="font-display text-3xl tracking-wide text-white block">
                        Aurelle
                    </span>
                    <p className="text-xs text-neutral-400 font-light leading-relaxed max-w-sm">
                        Fine jewelry crafted with architectural intention. Every silhouette is sculpted using
                        certified recycled precious metals and ethically sourced, conflict-free gemstones.
                    </p>
                    <div className="pt-2 flex items-center gap-4 text-neutral-400 text-xs font-light">
                        <span>BIS Hallmarked</span>
                        <span>•</span>
                        <span>Conflict-Free Diamonds</span>
                        <span>•</span>
                        <span>Secure Shipping</span>
                    </div>
                </div>

                {/* Catalog Navigation */}
                <div>
                    <h5 className="text-[11px] uppercase tracking-[0.25em] text-white font-semibold mb-5">
                        Collection
                    </h5>
                    <ul className="space-y-3 text-xs font-light">
                        <li>
                            <Link to="/products" className="hover:text-[#C5A265] transition-colors">All Jewelry</Link>
                        </li>
                        <li>
                            <Link to="/products?category=rings" className="hover:text-[#C5A265] transition-colors">Rings & Bands</Link>
                        </li>
                        <li>
                            <Link to="/products?category=necklaces" className="hover:text-[#C5A265] transition-colors">Pendants & Necklaces</Link>
                        </li>
                        <li>
                            <Link to="/products?category=earrings" className="hover:text-[#C5A265] transition-colors">Fine Earrings</Link>
                        </li>
                        <li>
                            <Link to="/collections" className="hover:text-[#C5A265] transition-colors">Curated Capsules</Link>
                        </li>
                    </ul>
                </div>

                {/* Brand & Editorial */}
                <div>
                    <h5 className="text-[11px] uppercase tracking-[0.25em] text-white font-semibold mb-5">
                        The Atelier
                    </h5>
                    <ul className="space-y-3 text-xs font-light">
                        <li>
                            <Link to="/about" className="hover:text-[#C5A265] transition-colors">Our Philosophy</Link>
                        </li>
                        <li>
                            <Link to="/blog" className="hover:text-[#C5A265] transition-colors">The Aurelle Journal</Link>
                        </li>
                        <li>
                            <Link to="/wishlist" className="hover:text-[#C5A265] transition-colors">Saved Wishlist</Link>
                        </li>
                        <li>
                            <Link to="/orders" className="hover:text-[#C5A265] transition-colors">Order Tracking</Link>
                        </li>
                    </ul>
                </div>

                {/* Client Care */}
                <div>
                    <h5 className="text-[11px] uppercase tracking-[0.25em] text-white font-semibold mb-5">
                        Client Care
                    </h5>
                    <ul className="space-y-3 text-xs font-light">
                        <li>
                            <span className="text-neutral-400">Concierge Desk:</span>
                            <a href="mailto:concierge@aurelle.com" className="block text-white hover:text-[#C5A265] transition-colors mt-0.5">
                                concierge@aurelle.com
                            </a>
                        </li>
                        <li className="pt-1">
                            <span className="text-neutral-400">Atelier Hours:</span>
                            <span className="block text-neutral-300 mt-0.5">Mon – Sat, 10am – 7pm IST</span>
                        </li>
                        <li className="pt-2 flex items-center gap-4">
                            <a href="#" aria-label="Instagram" className="text-neutral-400 hover:text-white transition-colors">
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                            </a>
                            <a href="#" aria-label="Pinterest" className="text-neutral-400 hover:text-white transition-colors">
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.332 1.357-.053.211-.174.268-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" /></svg>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* ── 3. Bottom Legal & Copyright Bar ── */}
            <div className="border-t border-neutral-900 bg-black/60 py-6 px-6 text-neutral-500 text-[10px] uppercase tracking-[0.2em]">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                    <p>© {new Date().getFullYear()} Aurelle Fine Jewelry Inc. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link to="/privacy" className="hover:text-neutral-300 transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-neutral-300 transition-colors">Terms of Service</Link>
                        <Link to="/shipping" className="hover:text-neutral-300 transition-colors">Shipping & Returns</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}