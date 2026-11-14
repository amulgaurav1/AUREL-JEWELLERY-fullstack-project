import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
export default function ProductCard({ product }) {
    const { user } = useAuth();
    const { addToCart } = useCart();

    const [wishlisted, setWishlisted] = useState(false);
    const [wishlistLoading, setWishlistLoading] = useState(false);
    const { refreshWishlist } = useWishlist();
    // Toast message
    const [toast, setToast] = useState('');

    const showToast = (message) => {
        setToast(message);

        setTimeout(() => {
            setToast('');
        }, 2000);
    };

    const handleWishlist = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!user) {
            window.location.href = '/login';
            return;
        }

        setWishlistLoading(true);

        try {
            await api.post('/wishlist/', {
                product: product.id
            });

            setWishlisted(true);
            refreshWishlist();

            // Show message
            showToast('❤️ Added to wishlist');
        } catch (error) {
            console.error(error);

            // If already exists, you can still show this
            showToast('❤️ Added to wishlist');
            setWishlisted(true);
            refreshWishlist();

        } finally {
            setWishlistLoading(false);
        }
    };

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();

        addToCart(product, 1);

        // Show message
        showToast('🛒 Added to cart');
    };

    return (
        <>
            {/* Toast Notification */}
            {toast && (
                <div className="fixed top-6 right-6 z-[9999]">
                    <div className="bg-emerald text-ivory px-6 py-4 rounded-full shadow-xl text-sm tracking-wide animate-[slideIn_0.3s_ease-out]">
                        {toast}
                    </div>
                </div>
            )}

            <Link
                to={`/products/${product.id}`}
                className="group block"
            >
                <div className="relative aspect-[3/4] overflow-hidden  bg-blush rounded-[30px]">

                    {product.image1 && (
                        <img
                            src={product.image1}
                            alt={product.name}
                            className="w-full h-full object-cover hover:bg-yellow-400 group-hover:scale-105 transition-transform duration-700"
                        />
                    )}

                    <div className="absolute inset-0 rounded-[30px]  ring-2 ring-inset ring-ink/5 group-hover:ring-gold/40 transition-colors duration-500" />

                    {/* Wishlist */}
                    <button
                        onClick={handleWishlist}
                        disabled={wishlistLoading}
                        aria-label="Add to wishlist"
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-ivory/90 backdrop-blur-sm flex items-center justify-center hover:bg-ivory transition-colors duration-300 shadow-sm"
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill={wishlisted ? '#B08D57' : 'none'}
                            stroke={wishlisted ? '#B08D57' : '#1C1A17'}
                            strokeWidth="1.5"
                        >
                            <path d="M12 21s-6.7-4.35-9.3-8.1C1 10.1 1.3 6.6 4.2 5.1 6.6 3.9 9.3 4.8 12 7.5c2.7-2.7 5.4-3.6 7.8-2.4 2.9 1.5 3.2 5 1.5 7.8C18.7 16.65 12 21 12 21z" />
                        </svg>
                    </button>

                    {/* Add to Cart */}
                    <button
                        onClick={handleAddToCart}
                        className="absolute bottom-0 left-0 right-0 bg-emerald text-ivory py-3 text-xs uppercase tracking-widest opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-gold hover:text-ink"
                    >
                        Add to Cart
                    </button>
                </div>

                <div className="pt-6 text-center">
                    <h3 className="font-display text-2xl thread-link">
                        {product.name}
                    </h3>

                    <p className="text-gold text-base mt-2 tracking-wide">
                        ₹{Number(product.price).toLocaleString('en-IN')}
                    </p>
                </div>
            </Link>
        </>
    );
}