import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const STATUS_CONFIG = {
    pending: { label: 'Pending', dot: 'bg-amber-400', badge: 'bg-amber-50/80 text-amber-800 border-amber-200/60' },
    paid: { label: 'Confirmed', dot: 'bg-blue-400', badge: 'bg-blue-50/80 text-blue-800 border-blue-200/60' },
    shipped: { label: 'In Transit', dot: 'bg-purple-400', badge: 'bg-purple-50/80 text-purple-800 border-purple-200/60' },
    delivered: { label: 'Delivered', dot: 'bg-emerald', badge: 'bg-emerald/10 text-emerald border-emerald/20' },
    cancelled: { label: 'Cancelled', dot: 'bg-rose-400', badge: 'bg-rose-50/80 text-rose-800 border-rose-200/60' },
};

const ORDERS_PER_PAGE = 5;

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        api.get('/orders/')
            .then((res) => setOrders(res.data.results || res.data || []))
            .catch(() => setOrders([]))
            .finally(() => setLoading(false));
    }, []);

    const totalPages = Math.ceil(orders.length / ORDERS_PER_PAGE);
    const paginatedOrders = orders.slice(
        (currentPage - 1) * ORDERS_PER_PAGE,
        currentPage * ORDERS_PER_PAGE
    );

    const changePage = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 120, behavior: 'smooth' });
    };

    return (
        <div className="max-w-6xl mx-auto px-6 py-20 lg:py-24">
            {/* Header with Breadcrumb & Summary Pill */}
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-line/70 pb-8 mb-12 gap-6">
                <div>
                    <nav className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-ink/40 mb-3 font-medium">
                        <Link to="/profile" className="hover:text-gold transition-colors">Account</Link>
                        <span>/</span>
                        <span className="text-ink/80">Order History</span>
                    </nav>
                    <h1 className="font-display text-4xl sm:text-5xl text-ink">My Purchases</h1>
                </div>

                {!loading && orders.length > 0 && (
                    <div className="flex items-center gap-4 text-xs">
                        <div className="px-4 py-2 bg-ivory/80 border border-line rounded-full text-ink/70">
                            Total Orders: <strong className="text-ink font-semibold">{orders.length}</strong>
                        </div>
                    </div>
                )}
            </div>

            {/* Skeleton Loading State */}
            {loading ? (
                <div className="space-y-6">
                    {[1, 2, 3].map((n) => (
                        <div key={n} className="bg-white border border-line/60 rounded-2xl p-8 animate-pulse">
                            <div className="h-4 bg-neutral-100 rounded w-1/3 mb-6"></div>
                            <div className="flex gap-4 mb-6">
                                <div className="w-20 h-20 bg-neutral-100 rounded-xl"></div>
                                <div className="w-20 h-20 bg-neutral-100 rounded-xl"></div>
                            </div>
                            <div className="h-4 bg-neutral-100 rounded w-1/4"></div>
                        </div>
                    ))}
                </div>
            ) : orders.length === 0 ? (
                /* Empty Slate with Decorative Luxury Card */
                <div className="text-center py-20 px-8 bg-white border border-line rounded-3xl max-w-xl mx-auto shadow-sm">
                    <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center mx-auto mb-6 text-gold">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                    </div>
                    <h3 className="font-display text-2xl text-ink mb-2">Your Jewelry Box is Empty</h3>
                    <p className="text-ink/60 text-xs sm:text-sm font-light leading-relaxed max-w-sm mx-auto mb-8">
                        You have not placed any orders yet. Discover our latest collection of artisan-crafted fine jewelry.
                    </p>
                    <Link
                        to="/products"
                        className="inline-block bg-neutral-900 hover:bg-gold text-white hover:text-ink text-xs uppercase tracking-widest font-semibold px-8 py-3.5 rounded-full transition-all duration-300 shadow-sm"
                    >
                        Explore Creations
                    </Link>
                </div>
            ) : (
                /* Orders List */
                <div className="space-y-6">
                    {paginatedOrders.map((order) => {
                        const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
                        const items = order.items || [];

                        return (
                            <article
                                key={order.id}
                                className="group bg-white border border-line hover:border-neutral-400/80 rounded-2xl overflow-hidden transition-all duration-300 shadow-[0_2px_15px_rgba(0,0,0,0.02)] hover:shadow-md"
                            >
                                {/* Header Bar */}
                                <div className="bg-ivory/40 border-b border-line px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex flex-wrap items-center gap-6 sm:gap-10 text-xs">
                                        <div>
                                            <span className="block text-[13px] uppercase tracking-widest text-gray-500 font-medium">
                                                Order Number
                                            </span>
                                            <span className="font-mono font-semibold text-ink mt-0.5 block">
                                                #{order.id}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="block text-[13px] uppercase tracking-widest text-gray-500 font-medium">
                                                Date Ordered
                                            </span>
                                            <span className="text-ink/80 mt-0.5 block">
                                                {new Date(order.created_at).toLocaleDateString('en-IN', {
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric',
                                                })}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="block text-[13px] uppercase tracking-widest text-gray-500 font-medium">
                                                Total Value
                                            </span>
                                            <span className="font-display text-xs text-gold mt-0.5 block font-semibold">
                                                ₹{Number(order.total_amount).toLocaleString('en-IN')}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Status Badge */}
                                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-medium tracking-wide ${status.badge}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                                        <span>{status.label}</span>
                                    </div>
                                </div>

                                {/* Body: Product Preview Thumbnails */}
                                <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex items-center gap-4 flex-1 overflow-x-auto pb-2 md:pb-0">
                                        {items.length > 0 ? (
                                            items.slice(0, 4).map((item, idx) => (
                                                <div
                                                    key={idx}
                                                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-blush/40 border border-line overflow-hidden shrink-0 relative group/thumb"
                                                >
                                                    {item.product_detail?.image1 || item.product?.image1 ? (
                                                        <img
                                                            src={item.product_detail?.image1 || item.product?.image1}
                                                            alt={item.product_name || 'Product'}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-[15px] text-ink/30 uppercase">
                                                            Piece
                                                        </div>
                                                    )}
                                                    {item.quantity > 1 && (
                                                        <span className="absolute bottom-1 right-1 bg-neutral-900/80 backdrop-blur-sm text-white text-[13px] px-1.5 py-0.5 rounded-full font-mono">
                                                            ×{item.quantity}
                                                        </span>
                                                    )}
                                                </div>
                                            ))
                                        ) : (
                                            <div className="w-16 h-16 rounded-xl bg-blush/40 border border-line flex items-center justify-center text-gray-500 text-2xl">
                                                Jewelry
                                            </div>
                                        )}

                                        {items.length > 4 && (
                                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-ivory border border-line border-dashed flex items-center justify-center shrink-0 text-xl font-medium text-ink/60">
                                                +{items.length - 4} more
                                            </div>
                                        )}

                                        <div className="ml-2">
                                            <p className="text-xl text-ink/70 font-light leading-relaxed">
                                                {items.length} {items.length === 1 ? 'handcrafted piece' : 'pieces'}
                                            </p>
                                            <p className="text-[12px] text-gray-500 tracking-wider uppercase mt-0.5">
                                                Insured Luxury Packaging
                                            </p>
                                        </div>
                                    </div>

                                    {/* Action Links */}
                                    <div className="flex items-center gap-3 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-line/60">
                                        <Link
                                            to={`/orders/${order.id}`}
                                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-gold text-white hover:text-ink text-xs uppercase tracking-widest font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-sm"
                                        >
                                            <span>View</span>
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <polyline points="9 18 15 12 9 6" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}

            {/* Pagination Controls */}
            {!loading && totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-16 pt-8 border-t border-line/60">
                    <button
                        onClick={() => changePage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="w-10 h-10 flex items-center justify-center border border-line rounded-lg text-ink hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-line transition-colors"
                        aria-label="Previous page"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => changePage(page)}
                            className={`w-10 h-10 text-xs font-medium transition-all duration-200 border rounded-lg ${currentPage === page
                                ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm'
                                : 'bg-white text-ink border-line hover:border-neutral-900'
                                }`}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        onClick={() => changePage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="w-10 h-10 flex items-center justify-center border border-line rounded-lg text-ink hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-line transition-colors"
                        aria-label="Next page"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M9 18l6-6-6-6" />
                        </svg>
                    </button>
                </div>
            )}
        </div>
    );
}