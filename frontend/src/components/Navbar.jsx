import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
export default function Navbar() {
    const { user, logout } = useAuth();
    const { itemCount } = useCart();
    const navigate = useNavigate();
    const { showToast } = useToast();

    const [open, setOpen] = useState(false);
    const [categories, setCategories] = useState([]);
    const [catOpen, setCatOpen] = useState(false);
    const catRef = useRef(null);

    const [accountOpen, setAccountOpen] = useState(false);
    const accountRef = useRef(null);

    const [searchOpen, setSearchOpen] = useState(false);
    const [query, setQuery] = useState('');
    const searchInputRef = useRef(null);
    const { count: wishlistCount } = useWishlist();

    useEffect(() => {
        api.get('/categories/')
            .then((res) => {
                const data = res.data.results || res.data;
                setCategories(Array.isArray(data) ? data : []);
            })
            .catch(() => setCategories([]));
    }, []);

    useEffect(() => {
        const handleClick = (e) => {
            if (catRef.current && !catRef.current.contains(e.target)) {
                setCatOpen(false);
            }
            if (accountRef.current && !accountRef.current.contains(e.target)) {
                setAccountOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    useEffect(() => {
        if (searchOpen && searchInputRef.current) searchInputRef.current.focus();
    }, [searchOpen]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/products?search=${encodeURIComponent(query.trim())}`);
            setSearchOpen(false);
            setQuery('');
        }
    };

    const handleLogout = () => {
        logout();
        setAccountOpen(false);
        navigate('/');
        showToast('Logout successful 👋');

    };

    return (
        <header className="w-full  font-sans bg-white border-b border-neutral-200">
            {/* ── TOP BAR: Socials (Left) | Logo (Center) | Promo (Right) ── */}
            <div className="max-w-8xl lg:px-40 mx-auto px-6 py-6 flex items-center justify-between">
                {/* Left: Social Icons */}
                <div className="hidden lg:flex items-center gap-5 text-neutral-800 text-sm">
                    {/* Facebook */}
                    <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-neutral-500 transition-colors" aria-label="Facebook">
                        <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95C18.05 21.45 22 17.19 22 12z" />
                        </svg>
                    </a>
                    {/* X / Twitter */}
                    <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-neutral-500 transition-colors" aria-label="X">
                        <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                    </a>
                    {/* LinkedIn */}
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-neutral-500 transition-colors" aria-label="LinkedIn">
                        <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.32a1.65 1.65 0 0 0-1.66 1.64c0 .91.74 1.65 1.66 1.65a1.65 1.65 0 0 0 1.65-1.65c0-.9-.74-1.64-1.65-1.64z" />
                        </svg>
                    </a>
                    {/* Instagram */}
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-neutral-500 transition-colors" aria-label="Instagram">
                        <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                            <circle cx="12" cy="12" r="4" />
                            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </svg>
                    </a>
                    {/* Pinterest */}
                    <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-neutral-500 transition-colors" aria-label="Pinterest">
                        <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0a12 12 0 0 0-4.37 23.18c-.07-.98-.13-2.48.03-3.55l1.09-4.63s-.28-.56-.28-1.39c0-1.3.76-2.28 1.7-2.28.8 0 1.19.6 1.19 1.32 0 .81-.51 2.01-.78 3.13-.22.95.48 1.72 1.41 1.72 1.7 0 3-1.8 3-4.38 0-2.29-1.65-3.89-4-3.89-2.73 0-4.33 2.05-4.33 4.16 0 .82.32 1.71.71 2.19a.3.3 0 0 1 .07.29c-.08.33-.26 1.05-.29 1.19-.05.21-.17.26-.38.16-1.42-.66-2.31-2.73-2.31-4.4 0-3.58 2.6-6.87 7.5-6.87 3.94 0 7 2.81 7 6.56 0 3.91-2.47 7.07-5.9 7.07-1.15 0-2.24-.6-2.61-1.31l-.71 2.72c-.26 1-.96 2.25-1.43 3.01A12 12 0 1 0 12 0z" />
                        </svg>
                    </a>
                </div>

                {/* Mobile Hamburger Button */}
                <button
                    className="lg:hidden flex flex-col gap-1.5 focus:outline-none"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle Menu"
                >
                    <span className="block w-6 h-0.5 bg-neutral-900"></span>
                    <span className="block w-6 h-0.5 bg-neutral-900"></span>
                    <span className="block w-6 h-0.5 bg-neutral-900"></span>
                </button>

                {/* Center: Brand Name / Logo */}
                <Link to="/" className="font-extrabold lg:text-3xl md:text-4xl tracking-tight text-neutral-950 uppercase font-display">
                    AUREL JEWELLERY
                </Link>

                {/* Right: Announcement Message */}
                <div className="text-[11px] md:text-xs tracking-wider  uppercase font-semibold text-neutral-700">
                    Free shipping on all orders $50
                </div>
            </div>

            {/* ── BOTTOM BAR: Categories Button | Main Nav | Icons ── */}
            <div className="bg-[#1c1c1c] text-white sm:text-xs lg:text-[17px]">
                <div className="max-w-8xl lg:px-30 mx-auto flex items-stretch justify-between">

                    {/* Left: Browse Categories Box */}
                    <div className="relative border-r border-neutral-800 " ref={catRef}>
                        <button
                            onClick={() => setCatOpen(!catOpen)}
                            className="bg-black hover:bg-neutral-900 text-white px-7 py-7 flex items-center gap-3 sm:text-xs lg:text-[15px] tracking-widest font-semibold uppercase transition-colors h-full"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </svg>
                            <span>Browse Categories</span>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`ml-3 transform transition-transform ${catOpen ? 'rotate-180' : ''}`}>
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </button>

                        {/* Dropdown Menu */}
                        {catOpen && (
                            <div className="absolute top-full left-0 w-64 bg-white text-neutral-800 shadow-xl border border-neutral-200 py-2 z-50">
                                {categories.length === 0 ? (
                                    <span className="block px-5 py-3 text-xs text-neutral-400 normal-case">No categories</span>
                                ) : (
                                    categories.map((c) => (
                                        <Link
                                            key={c.id}
                                            to={`/products?category=${c.id}`}
                                            onClick={() => setCatOpen(false)}
                                            className="block px-6 py-2.5 lg:text-[15px] uppercase tracking-wider hover:bg-red-200 hover:text-black transition-colors"
                                        >
                                            {c.name}
                                        </Link>
                                    ))
                                )}
                            </div>
                        )}
                    </div>

                    {/* Middle: Desktop Main Navigation Links */}
                    <nav className="hidden lg:flex items-center gap-8 text-[17px] tracking-widest uppercase font-thin">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `py-4 transition-colors hover:text-white ${isActive ? 'text-white border-b-2 border-white' : 'text-neutral-300'}`
                            }
                        >
                            Home
                        </NavLink>
                        <NavLink
                            to="/products"
                            className={({ isActive }) =>
                                `py-4 transition-colors hover:text-white ${isActive ? 'text-white border-b-2 border-white' : 'text-neutral-300'}`
                            }
                        >
                            Shop
                        </NavLink>
                        <NavLink
                            to="/collections"
                            className={({ isActive }) =>
                                `py-4 transition-colors hover:text-white ${isActive ? 'text-white border-b-2 border-white' : 'text-neutral-300'}`
                            }
                        >
                            Collection
                        </NavLink>
                        <NavLink
                            to="/about"
                            className={({ isActive }) =>
                                `py-4 transition-colors hover:text-white ${isActive ? 'text-white border-b-2 border-white' : 'text-neutral-300'}`
                            }
                        >
                            About
                        </NavLink>
                        <NavLink
                            to="/blog"
                            className={({ isActive }) =>
                                `py-4 transition-colors hover:text-white ${isActive ? 'text-white border-b-2 border-white' : 'text-neutral-300'}`
                            }
                        >
                            Blog
                        </NavLink>
                    </nav>

                    {/* Right: Actions (Search, Account, Wishlist, Cart) */}
                    <div className="flex items-center gap-6 px-6">
                        {/* Search Icon */}
                        <button
                            onClick={() => setSearchOpen(!searchOpen)}
                            aria-label="Search"
                            className="text-neutral-300 hover:text-white transition-colors"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </button>

                        {/* Account Dropdown */}
                        <div className="relative" ref={accountRef}>
                            <button
                                onClick={() => setAccountOpen(!accountOpen)}
                                aria-label="Account"
                                className="text-neutral-300 hover:text-white transition-colors flex items-center"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="7" r="4" />
                                    <path d="M5.5 21a8.5 8.5 0 0 1 13 0" />
                                </svg>
                            </button>

                            {accountOpen && (
                                <div className="absolute right-0 mt-3 w-48 bg-white  border border-neutral-200 text-neutral-800 shadow-xl py-2 z-50 text-xs font-semibold tracking-wider uppercase">
                                    {user ? (
                                        <>

                                            <Link
                                                to="/profile"
                                                onClick={() => setAccountOpen(false)}
                                                className="block px-4 py-2  hover:text-black hover:bg-red-200 transition-colors"
                                            >
                                                My Account
                                            </Link>
                                            <Link
                                                to="/orders"
                                                onClick={() => setAccountOpen(false)}
                                                className="block px-4 py-2 hover:text-black hover:bg-red-200 transition-colors"
                                            >
                                                My Orders
                                            </Link>
                                            <button
                                                onClick={handleLogout}
                                                className="w-full text-left px-4 py-2 text-red-600  hover:text-black hover:bg-red-200 transition-colors"
                                            >
                                                Logout
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <Link
                                                to="/login"
                                                onClick={() => setAccountOpen(false)}
                                                className="block px-4 py-2 hover:bg-red-200  hover:text-black transition-colors"
                                            >
                                                Login
                                            </Link>
                                            <Link
                                                to="/register"
                                                onClick={() => setAccountOpen(false)}
                                                className="block px-4 py-2 hover:bg-red-200 hover:text-black transition-colors"
                                            >
                                                Register
                                            </Link>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>


                        {/* Wishlist Icon */}
                        <Link to="/wishlist" className="relative text-neutral-300 hover:text-white transition-colors flex items-center" aria-label="Wishlist">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                            {wishlistCount > 0 && (
                                <span className="absolute -top-2 -right-3 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B08D57] text-white text-[10px] font-semibold flex items-center justify-center">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>

                        {/* Cart Icon */}
                        <Link to="/cart" className="relative text-neutral-300 hover:text-white transition-colors flex items-center" aria-label="Cart">
                            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M6 6h15l-1.5 9h-13z" />
                                <path d="M6 6L4 3H2" />
                                <circle cx="9" cy="20" r="1" />
                                <circle cx="18" cy="20" r="1" />
                            </svg>
                            {itemCount > 0 && (
                                <span className="absolute -top-2 -right-3 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B08D57] text-white text-[10px] font-semibold flex items-center justify-center">
                                    {itemCount}
                                </span>
                            )}
                        </Link>


                    </div>
                </div>
            </div>

            {/* ── EXPANDABLE SEARCH BAR ── */}
            {searchOpen && (
                <div className="bg-neutral-100 border-b border-neutral-300">
                    <form onSubmit={handleSearch} className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
                        <input
                            ref={searchInputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Type keywords to search products..."
                            className="flex-1 bg-transparent border-b border-neutral-400 text-neutral-900 placeholder:text-neutral-500 text-base py-1.5 focus:outline-none focus:border-black"
                        />
                        <button type="submit" className="text-xs uppercase tracking-widest font-semibold text-black hover:opacity-70 transition-opacity">
                            Search
                        </button>
                    </form>
                </div>
            )}

            {/* ── MOBILE SLIDEOUT/COLLAPSIBLE MENU ── */}
            {open && (
                <div className="lg:hidden bg-neutral-900 text-neutral-200 px-6 py-6 flex flex-col gap-4 text-xs uppercase tracking-widest border-t border-neutral-800">
                    <form onSubmit={handleSearch} className="flex items-center gap-2 mb-2">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search…"
                            className="flex-1 bg-transparent border-b border-neutral-700 text-white placeholder:text-neutral-500 py-1.5 focus:outline-none normal-case"
                        />
                    </form>

                    <Link to="/" onClick={() => setOpen(false)} className="hover:text-white">Home</Link>
                    <Link to="/products" onClick={() => setOpen(false)} className="hover:text-white">Shop</Link>
                    <Link to="/collections" onClick={() => setOpen(false)} className="hover:text-white">Collection</Link>
                    <Link to="/about" onClick={() => setOpen(false)} className="hover:text-white">About</Link>
                    <Link to="/blog" onClick={() => setOpen(false)} className="hover:text-white">Blog</Link>
                    <Link to="/wishlist" onClick={() => setOpen(false)} className="hover:text-white">Wishlist</Link>
                    <Link to="/cart" onClick={() => setOpen(false)} className="hover:text-white">Cart ({itemCount || 0})</Link>

                    {user ? (
                        <>
                            <Link to="/profile" onClick={() => setOpen(false)} className="hover:text-white">My Account</Link>
                            <Link to="/orders" onClick={() => setOpen(false)} className="hover:text-white">My Orders</Link>
                            <button onClick={() => { logout(); setOpen(false); }} className="text-left text-neutral-400 hover:text-white">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={() => setOpen(false)} className="hover:text-white">Login</Link>
                            <Link to="/register" onClick={() => setOpen(false)} className="hover:text-white">Register</Link>
                        </>
                    )}
                </div>
            )}
        </header>
    );
}