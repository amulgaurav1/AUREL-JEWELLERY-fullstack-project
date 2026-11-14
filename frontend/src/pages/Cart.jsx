import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
    const { items, updateQuantity, removeFromCart, total } = useCart();
    const navigate = useNavigate();

    const freeShippingThreshold = 50000;
    const progress = Math.min((total / freeShippingThreshold) * 100, 100);
    const amountAway = freeShippingThreshold - total;

    if (items.length === 0) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center px-6 py-20 bg-[#FAF9F5]">
                <div className="max-w-md w-full text-center bg-white border border-line rounded-3xl p-10 sm:p-12 shadow-sm">
                    <div className="w-16 h-16 rounded-full bg-blush/60 text-gold flex items-center justify-center mx-auto mb-6">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                    </div>
                    <p className="eyebrow mb-2">Your Bag</p>
                    <h1 className="font-display text-3xl text-ink mb-3">Your Cart is Empty</h1>
                    <p className="text-ink/60 text-xs sm:text-sm font-light leading-relaxed mb-8">
                        Explore our handcrafted fine jewelry and curated collections to fill your bag.
                    </p>
                    <Link
                        to="/products"
                        className="inline-block w-full bg-neutral-900 hover:bg-gold text-white hover:text-ink text-xs uppercase tracking-widest font-semibold py-3.5 rounded-full transition-all duration-300 shadow-sm"
                    >
                        Explore Creations
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-[#FAF9F5] min-h-screen py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="border-b border-line pb-8 mb-10">
                    <p className="eyebrow mb-2">Order Review</p>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                        <h1 className="font-display text-4xl sm:text-5xl text-ink">Shopping Bag</h1>
                        <span className="text-xs uppercase tracking-widest text-ink/50">
                            {items.reduce((sum, item) => sum + item.quantity, 0)} Items Selected
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                    {/* Left Column: Cart Items List */}
                    <div className="lg:col-span-7 space-y-6">

                        {/* Free Shipping Progress Indicator */}
                        <div className="bg-white border border-line rounded-2xl p-5 shadow-sm">
                            <div className="flex items-center justify-between text-xs mb-2">
                                <span className="font-medium text-ink">
                                    {amountAway > 0
                                        ? `Add ₹${amountAway.toLocaleString('en-IN')} more for complimentary express courier`
                                        : 'You qualify for complimentary insured express shipping!'}
                                </span>
                                <span className="text-gold font-mono">{Math.round(progress)}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-line rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gold transition-all duration-500 rounded-full"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>

                        {/* Items */}
                        <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 divide-y divide-line/70 shadow-sm">
                            {items.map((item) => {
                                const prod = item.product;
                                const itemTotal = Number(prod.price) * item.quantity;

                                return (
                                    <div key={prod.id} className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center gap-6">

                                        {/* Image */}
                                        <div className="w-24 h-28 sm:w-28 sm:h-32 bg-blush/30 rounded-xl overflow-hidden shrink-0 border border-line/60">
                                            {prod.image1 ? (
                                                <img
                                                    src={prod.image1}
                                                    alt={prod.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-[10px] text-ink/30 uppercase">
                                                    Jewel
                                                </div>
                                            )}
                                        </div>

                                        {/* Details */}
                                        <div className="flex-1 space-y-1 w-full sm:w-auto">
                                            <div className="flex justify-between items-start">
                                                <Link
                                                    to={`/products/${prod.id}`}
                                                    className="font-display text-lg sm:text-xl text-ink hover:text-gold transition-colors leading-tight"
                                                >
                                                    {prod.name}
                                                </Link>
                                                <button
                                                    onClick={() => removeFromCart(prod.id)}
                                                    aria-label="Remove item"
                                                    className="text-ink/30 hover:text-rose-600 transition-colors p-1 -mr-1"
                                                >
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                                        <line x1="18" y1="6" x2="6" y2="18" />
                                                        <line x1="6" y1="6" x2="18" y2="18" />
                                                    </svg>
                                                </button>
                                            </div>

                                            {/* Variant Specs */}
                                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-ink/50 uppercase tracking-wider">
                                                {item.selectedMetal && <span>Metal: {item.selectedMetal}</span>}
                                                {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                                                {item.selectedGemstone && <span>Stone: {item.selectedGemstone}</span>}
                                            </div>

                                            <div className="flex items-center justify-between pt-4 sm:pt-2">
                                                {/* Stepper Quantity */}
                                                <div className="inline-flex items-center border border-line rounded-lg bg-[#FAF9F5]">
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(prod.id, item.quantity - 1)}
                                                        className="w-8 h-8 flex items-center justify-center text-ink/60 hover:text-ink hover:bg-line/40 transition-colors disabled:opacity-30"
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        −
                                                    </button>
                                                    <span className="w-8 text-center text-xs font-semibold text-ink font-mono">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(prod.id, item.quantity + 1)}
                                                        className="w-8 h-8 flex items-center justify-center text-ink/60 hover:text-ink hover:bg-line/40 transition-colors"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                {/* Price */}
                                                <div className="text-right">
                                                    <p className="font-display text-base sm:text-lg text-ink">
                                                        ₹{itemTotal.toLocaleString('en-IN')}
                                                    </p>
                                                    {item.quantity > 1 && (
                                                        <p className="text-[10px] text-ink/40">
                                                            ₹{Number(prod.price).toLocaleString('en-IN')} each
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Column: Order Summary Card */}
                    <div className="lg:col-span-5 lg:sticky lg:top-28">
                        <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm">
                            <h2 className="font-display text-xl sm:text-2xl text-ink mb-6">Order Summary</h2>

                            <div className="space-y-4 text-xs tracking-wide border-b border-line pb-6 mb-6">
                                <div className="flex justify-between text-ink/70">
                                    <span>Subtotal</span>
                                    <span className="font-mono text-ink">₹{Number(total).toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between text-ink/70">
                                    <span>Insured Delivery</span>
                                    <span className="text-emerald uppercase tracking-wider font-semibold">
                                        {total >= freeShippingThreshold ? 'Complimentary' : '₹500'}
                                    </span>
                                </div>
                                <div className="flex justify-between text-ink/70">
                                    <span>Taxes & Duties</span>
                                    <span className="text-ink/40">Calculated at step 2</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-baseline mb-8">
                                <div>
                                    <span className="font-display text-lg text-ink">Estimated Total</span>
                                    <p className="text-[10px] text-ink/40 uppercase tracking-widest mt-0.5">Includes GST</p>
                                </div>
                                <span className="font-display text-3xl text-gold">
                                    ₹{Number(total).toLocaleString('en-IN')}
                                </span>
                            </div>

                            <button
                                onClick={() => navigate('/checkout')}
                                className="w-full bg-neutral-900 hover:bg-gold text-white hover:text-ink py-4 text-xs uppercase tracking-widest font-semibold rounded-full transition-all duration-300 shadow-md mb-4"
                            >
                                Proceed to Checkout
                            </button>

                            <Link
                                to="/products"
                                className="block text-center text-xs uppercase tracking-widest text-ink/50 hover:text-ink thread-link transition-colors"
                            >
                                ← Continue Shopping
                            </Link>

                            {/* Trust Perks */}
                            <div className="mt-8 pt-6 border-t border-line/60 grid grid-cols-2 gap-4 text-center">
                                <div className="p-3 bg-[#FAF9F5] rounded-xl">
                                    <span className="block text-base mb-1">🛡️</span>
                                    <p className="text-[10px] uppercase tracking-wider text-ink/70 font-semibold">100% Certified</p>
                                    <p className="text-[9px] text-ink/40">Hallmarked gold & gems</p>
                                </div>
                                <div className="p-3 bg-[#FAF9F5] rounded-xl">
                                    <span className="block text-base mb-1">↺</span>
                                    <p className="text-[10px] uppercase tracking-wider text-ink/70 font-semibold">30-Day Returns</p>
                                    <p className="text-[9px] text-ink/40">Hassle-free guarantee</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}