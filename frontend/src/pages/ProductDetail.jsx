import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ProductGallery from '../components/ProductGallery';
import NewArrivals from '../components/NewArrivals';
import { useWishlist } from '../context/WishlistContext';
const SIZES = ['Small', 'Medium'];

const METALS = [
    { label: 'Yellow Gold', color: '#E5C158' },
    { label: 'Rose Gold', color: '#E8A598' },
    { label: 'White Gold', color: '#D8D8D8' },
    { label: 'Platinum', color: '#E5E4E2' },
];

const GEMSTONES = ['Diamond', 'Emerald', 'Ruby', 'Sapphire'];

export default function ProductDetail() {
    const { refreshWishlist } = useWishlist();
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    const [quantity, setQuantity] = useState(1);
    const [size, setSize] = useState('Small');
    const [metal, setMetal] = useState('Yellow Gold');
    const [gem, setGem] = useState('Diamond');

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setLoading(true);

        Promise.all([
            api.get(`/products/${id}/`),
            api.get('/products/')
        ])
            .then(([productRes, productsRes]) => {
                const currentProduct = productRes.data;
                setProduct(currentProduct);
                if (currentProduct.metal_type) setMetal(currentProduct.metal_type.replace('_', ' '));
                if (currentProduct.gemstone) setGem(currentProduct.gemstone);

                const allProducts = productsRes.data.results || productsRes.data || [];
                // Exclude current product from slider list
                setProducts(allProducts.filter((p) => String(p.id) !== String(currentProduct.id)));
            })
            .catch(() => setProduct(null))
            .finally(() => setLoading(false));
    }, [id]);

    const maxStock = product?.stock ?? 0;
    const isOutOfStock = maxStock === 0;

    const addToWishlist = async () => {
        if (!user) return navigate('/login');
        try {
            await api.post('/wishlist/', { product: product.id });
            setMessage('Added to your wishlist.');
            refreshWishlist()
        } catch (err) {
            setMessage(err.response?.data?.non_field_errors?.[0] || 'Could not add to wishlist.');
        }
    };

    const handleAddToCart = () => {
        if (isOutOfStock) return;
        addToCart(
            {
                ...product,
                selectedSize: size,
                selectedMetal: metal,
                selectedGemstone: gem,
            },
            quantity
        );
        setMessage(`Added ${quantity} item${quantity > 1 ? 's' : ''} to your cart.`);
    };

    if (loading) return <p className="py-32 text-center text-gold uppercase text-sm tracking-widest">Loading…</p>;
    if (!product) return <p className="py-32 text-center">Product not found.</p>;

    return (
        <div className="max-w-8xl mx-auto lg:mx-45 px-6 py-16 lg:py-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20">

                {/* Left: Product Gallery */}
                <div className="lg:col-span-7">
                    <ProductGallery product={product} />
                </div>

                {/* Right: Product Details & Controls */}
                <div className="lg:col-span-5 flex lg:mt-35 flex-col">
                    {/* Eyebrow & Stock Pill */}
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs uppercase tracking-widest text-gold font-semibold">
                            {product.category?.name || 'Exclusive Design'}
                        </span>
                        <span
                            className={`text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full ${isOutOfStock
                                ? 'bg-red-50 text-red-700'
                                : maxStock <= 3
                                    ? 'bg-amber-50 text-amber-700'
                                    : 'bg-emerald/10 text-emerald'
                                }`}
                        >
                            {isOutOfStock ? 'Sold Out' : maxStock <= 3 ? `Only ${maxStock} left` : 'In Stock'}
                        </span>
                    </div>

                    {/* Title & Price */}
                    <h1 className="font-display text-3xl md:text-4xl text-ink leading-tight mb-3">
                        {product.name}
                    </h1>
                    <div className="flex items-baseline gap-3 pb-6 border-b border-line">
                        <span className="text-3xl font-display text-gold">
                            ₹{Number(product.price).toLocaleString('en-IN')}
                        </span>
                        {product.compare_price && (
                            <span className="text-base text-ink/40 line-through">
                                ₹{Number(product.compare_price).toLocaleString('en-IN')}
                            </span>
                        )}
                    </div>

                    {/* Description */}
                    <p className="text-ink/70 text-xl leading-relaxed my-6 font-light">
                        {product.description}
                    </p>

                    {/* ── Selectors (Pill Buttons) ── */}
                    <div className="space-y-6 pb-8 border-b border-line">

                        {/* Size Selection (Small / Medium) */}
                        <div>
                            <div className="flex justify-between text-xl mb-2">
                                <span className="uppercase tracking-widest text-ink/60 font-medium">Select Size</span>
                                <span className="font-semibold text-ink">{size}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {SIZES.map((s) => (
                                    <button
                                        key={s}
                                        type="button"
                                        onClick={() => setSize(s)}
                                        className={`py-3 text-[13px] tracking-wider uppercase font-medium transition-all duration-200 border ${size === s
                                            ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm'
                                            : 'bg-white text-ink/80 border-line hover:border-neutral-900'
                                            }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Metal Type Selection */}
                        <div>
                            <div className="flex justify-between text-xl mb-2">
                                <span className="uppercase tracking-widest text-ink/60 font-medium">Metal Type</span>
                                <span className="font-semibold text-ink">{metal}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2.5">
                                {METALS.map((m) => (
                                    <button
                                        key={m.label}
                                        type="button"
                                        onClick={() => setMetal(m.label)}
                                        className={`flex items-center justify-center gap-2 py-2.5 px-2 text-[15px] transition-all duration-200 border ${metal === m.label
                                            ? 'border-neutral-900 bg-neutral-50 font-semibold text-ink'
                                            : 'border-line text-ink/70 hover:border-neutral-400 bg-white'
                                            }`}
                                    >
                                        <span
                                            className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                                            style={{ backgroundColor: m.color }}
                                        />
                                        <span>{m.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Gemstone Selection */}
                        <div>
                            <div className="flex justify-between text-xl mb-2">
                                <span className="uppercase tracking-widest text-ink/60 font-medium">Gemstone</span>
                                <span className="font-semibold text-ink">{gem}</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {GEMSTONES.map((g) => (
                                    <button
                                        key={g}
                                        type="button"
                                        onClick={() => setGem(g)}
                                        className={`py-2 px-4 text-[13px] tracking-wider uppercase transition-all duration-200 border ${gem === g
                                            ? 'bg-neutral-900 text-white border-neutral-900'
                                            : 'bg-white text-ink/70 border-line hover:border-neutral-900'
                                            }`}
                                    >
                                        {g}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quantity & CTA Buttons */}
                    <div className="pt-8 flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center border border-line bg-white h-13">
                                <button
                                    type="button"
                                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                    disabled={quantity <= 1 || isOutOfStock}
                                    className="px-4 h-full text-ink hover:bg-neutral-100 disabled:opacity-30 text-base"
                                >
                                    −
                                </button>
                                <span className="w-10 text-center text-sm font-medium text-ink">{quantity}</span>
                                <button
                                    type="button"
                                    onClick={() => setQuantity((q) => Math.min(maxStock, q + 1))}
                                    disabled={quantity >= maxStock || isOutOfStock}
                                    className="px-4 h-full text-ink hover:bg-neutral-100 disabled:opacity-30 text-base"
                                >
                                    +
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={handleAddToCart}
                                disabled={isOutOfStock}
                                className="flex-1 h-13 bg-neutral-900 hover:bg-gold text-white hover:text-ink text-xs uppercase tracking-widest font-semibold transition-all duration-300 disabled:bg-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed shadow-sm"
                            >
                                {isOutOfStock ? 'Sold Out' : 'Add to Cart'}
                            </button>

                            <button
                                type="button"
                                onClick={addToWishlist}
                                aria-label="Add to wishlist"
                                className="w-13 h-13 border border-line flex items-center justify-center text-ink hover:text-red-600 hover:border-neutral-900 transition-colors bg-white"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </button>
                        </div>

                        {message && (
                            <div className="bg-emerald/10 text-emerald text-xs tracking-wide px-4 py-2.5 text-center">
                                {message}
                            </div>
                        )}
                    </div>

                    {/* Trust Badges */}
                    <div className="grid grid-cols-3 gap-4 pt-8 mt-6 border-t border-line text-center text-[13px] text-ink/60 uppercase tracking-widest">
                        <div>Certified Authentic</div>
                        <div>Insured Shipping</div>
                        <div>Easy 30-Day Returns</div>
                    </div>
                    <div className="bg-ivory/60 border border-line rounded-xl p-5 space-y-4 text-thin text-xl">
                        <div>
                            <h4 className="font-semibold uppercase tracking-wider text-ink mb-1">🚚 Insured Shipping</h4>
                            <p className="text-ink/70 leading-relaxed">Free domestic tracked & insured delivery. Dispatched in 2–4 days in discreet luxury packaging.</p>
                        </div>
                        <div className="border-t border-line pt-3">
                            <h4 className="font-semibold uppercase tracking-wider text-ink mb-1">↺ 30-Day Returns</h4>
                            <p className="text-ink/70 leading-relaxed">Complimentary 30-day returns or exchanges for unworn items in original security packaging.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Slider Section */}
            <div className="text-center mt-25">
                <p className="eyebrow mb-4">Just In</p>
                <h2 className="font-display text-5xl md:text-6xl">you may Also like this</h2>
            </div>
            <NewArrivals products={products} />
        </div>
    );
}