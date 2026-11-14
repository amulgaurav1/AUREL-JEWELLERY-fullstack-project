import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
export default function Wishlist() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [removingId, setRemovingId] = useState(null);
    const { showToast } = useToast();
    const { refreshWishlist } = useWishlist();

    useEffect(() => {
        api.get('/wishlist/')
            .then((res) => setItems(res.data.results || res.data))
            .catch(() => setItems([]))
            .finally(() => setLoading(false));
    }, []);

    const removeItem = async (id) => {
        try {
            setRemovingId(id);
            await api.delete(`/wishlist/${id}/`);
            setItems((prev) => prev.filter((i) => i.id !== id));
            refreshWishlist();
            showToast('product removed 👋');
        } catch (error) {
            console.error('Failed to remove item:', error);
            showToast('Faied to removed 👋');

        } finally {
            setRemovingId(null);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="text-center mb-14">
                <p className="eyebrow mb-3">Saved</p>
                <h1 className="font-display text-4xl">My Wishlist</h1>
            </div>

            {loading ? (
                <p className="text-center text-gold text-sm tracking-widest uppercase">Loading…</p>
            ) : items.length === 0 ? (
                <p className="text-center text-ink/60">
                    Nothing saved yet.{' '}
                    <Link to="/products" className="thread-link text-gold">
                        Browse products
                    </Link>
                </p>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {items.map((item) => (
                        <div key={item.id} className="group relative flex flex-col justify-between">
                            {/* Product Card Content */}
                            <div>
                                <div className="relative aspect-4/5 bg-blush overflow-hidden">
                                    <Link to={`/products/${item.product_detail.id}`}>
                                        {item.product_detail.image1 ? (
                                            <img
                                                src={item.product_detail.image1}
                                                alt={item.product_detail.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-ink/30 text-xs">
                                                No Image
                                            </div>
                                        )}
                                    </Link>

                                    {/* Floating Top-Right Remove Button */}
                                    <button
                                        type="button"
                                        onClick={() => removeItem(item.id)}
                                        disabled={removingId === item.id}
                                        aria-label="Remove item"
                                        className="absolute top-2 right-2 bg-white/90 hover:bg-white text-ink hover:text-red-600 rounded-full w-8 h-8 flex items-center justify-center shadow-sm transition-all duration-200 z-10 disabled:opacity-50"
                                    >
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <line x1="18" y1="6" x2="6" y2="18" />
                                            <line x1="6" y1="6" x2="18" y2="18" />
                                        </svg>
                                    </button>
                                </div>

                                <Link to={`/products/${item.product_detail.id}`} className="block mt-4">
                                    <h3 className="font-display text-lg thread-link truncate">
                                        {item.product_detail.name}
                                    </h3>
                                    <p className="text-gold text-sm mt-1">
                                        ₹{Number(item.product_detail.price).toLocaleString('en-IN')}
                                    </p>
                                </Link>
                            </div>

                            {/* Styled Action Button */}
                            <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                disabled={removingId === item.id}
                                className="mt-4 w-full py-2 border border-line text-xs uppercase tracking-widest text-ink/70 hover:text-white hover:bg-emerald hover:border-emerald transition-colors duration-300 disabled:opacity-50"
                            >
                                {removingId === item.id ? 'Removing…' : 'Remove from Wishlist'}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}