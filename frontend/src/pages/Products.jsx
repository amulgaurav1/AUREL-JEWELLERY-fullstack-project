import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

const METALS = [
    { label: 'All Metals', value: '' },
    { label: 'Gold', value: 'gold' },
    { label: 'Silver', value: 'silver' },
    { label: 'Platinum', value: 'platinum' },
    { label: 'Rose Gold', value: 'rose_gold' },
];

const ITEMS_PER_PAGE = 8;

export default function Products() {
    const [searchParams, setSearchParams] = useSearchParams();
    const searchQuery = searchParams.get('search') || '';

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);

    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
    const [selectedMetal, setSelectedMetal] = useState('');
    const [selectedGemstone, setSelectedGemstone] = useState('');
    const [priceRange, setPriceRange] = useState(150000);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        api.get('/categories/')
            .then((res) => {
                const data = res.data.results || res.data;
                setCategories(Array.isArray(data) ? data : []);
            })
            .catch(() => setCategories([]));
    }, []);

    useEffect(() => {
        setSelectedCategory(searchParams.get('category') || '');
    }, [searchParams]);

    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams();
        if (selectedCategory) params.set('category', selectedCategory);
        if (searchQuery) params.set('search', searchQuery);

        const url = `/products/${params.toString() ? '?' + params.toString() : ''}`;

        api.get(url)
            .then((res) => {
                const data = res.data.results || res.data;
                setProducts(Array.isArray(data) ? data : []);
            })
            .catch(() => setProducts([]))
            .finally(() => setLoading(false));
    }, [selectedCategory, searchQuery]);

    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory, selectedMetal, selectedGemstone, priceRange]);

    const handleCategoryChange = (catId) => {
        setSelectedCategory(catId);
        const nextParams = new URLSearchParams(searchParams);
        if (catId) nextParams.set('category', catId);
        else nextParams.delete('category');
        setSearchParams(nextParams);
    };

    const resetFilters = () => {
        setSelectedCategory('');
        setSelectedMetal('');
        setSelectedGemstone('');
        setPriceRange(150000);
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete('category');
        setSearchParams(nextParams);
    };

    const gemstoneOptions = useMemo(
        () => [...new Set(products.map((p) => p.gemstone).filter(Boolean))],
        [products]
    );

    const filteredProducts = useMemo(() => {
        return products.filter((p) => {
            const matchesPrice = Number(p.price) <= priceRange;
            const matchesMetal = !selectedMetal || (p.metal_type || '').toLowerCase() === selectedMetal.toLowerCase();
            const matchesGemstone = !selectedGemstone || (p.gemstone || '').toLowerCase() === selectedGemstone.toLowerCase();
            return matchesPrice && matchesMetal && matchesGemstone;
        });
    }, [products, priceRange, selectedMetal, selectedGemstone]);

    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    const paginatedProducts = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredProducts, currentPage]);

    const goToPage = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 180, behavior: 'smooth' });
    };

    const activeFilterCount =
        (selectedCategory ? 1 : 0) + (selectedMetal ? 1 : 0) + (selectedGemstone ? 1 : 0) + (priceRange < 300000 ? 1 : 0);

    const selectClass =
        'w-full bg-ivory border border-line px-3 py-2.5 text-sm text-ink rounded-lg focus:outline-none focus:border-gold';
    const labelClass = 'block text-xs uppercase tracking-widest text-ink/50 font-medium mb-2';

    return (
        <div className="max-w-8xl lg:mx-20 mx-auto px-6 py-20">
            {/* Header */}
            <div className="text-center mb-12">
                <p className="eyebrow mb-3">{searchQuery ? 'Search Results' : 'Exquisite Pieces'}</p>
                <h1 className="font-display text-4xl md:text-5xl text-ink">
                    {searchQuery ? `"${searchQuery}"` : 'All Jewelry'}
                </h1>
            </div>

            {/* Search/filter toggle bar */}
            <div className="flex items-center justify-between gap-3 mb-4">
                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm border transition-colors ${showFilters || activeFilterCount > 0 ? 'border-gold bg-gold/10 text-emerald' : 'border-line hover:border-gold'
                        }`}
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <line x1="4" y1="6" x2="20" y2="6" />
                        <line x1="8" y1="12" x2="16" y2="12" />
                        <line x1="11" y1="18" x2="13" y2="18" />
                    </svg>
                    Filters
                    {activeFilterCount > 0 && (
                        <span className="bg-gold text-ink text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                            {activeFilterCount}
                        </span>
                    )}
                </button>

                <span className="text-sm text-ink/60">
                    Showing <strong className="text-ink">{filteredProducts.length}</strong>{' '}
                    {filteredProducts.length === 1 ? 'piece' : 'pieces'}
                </span>
            </div>

            {/* Filter panel */}
            {showFilters && (
                <div className="bg-white border border-line p-6 rounded-2xl mb-10 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
                        <div>
                            <label className={labelClass}>Product Type</label>
                            <select
                                value={selectedCategory}
                                onChange={(e) => handleCategoryChange(e.target.value)}
                                className={selectClass}
                            >
                                <option value="">All Categories</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>Metal Type</label>
                            <select
                                value={selectedMetal}
                                onChange={(e) => setSelectedMetal(e.target.value)}
                                className={selectClass}
                            >
                                {METALS.map((m) => (
                                    <option key={m.label} value={m.value}>{m.label}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>Gemstone</label>
                            <select
                                value={selectedGemstone}
                                onChange={(e) => setSelectedGemstone(e.target.value)}
                                className={selectClass}
                            >
                                <option value="">All Gemstones</option>
                                {gemstoneOptions.map((g) => (
                                    <option key={g} value={g} className="capitalize">{g}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <div className="flex justify-between items-center text-xs uppercase tracking-widest text-ink/50 font-medium mb-2">
                                <span>Max Price</span>
                                <span className="text-gold font-semibold">₹{priceRange.toLocaleString('en-IN')}</span>
                            </div>
                            <input
                                type="range"
                                min="5000"
                                max="300000"
                                step="5000"
                                value={priceRange}
                                onChange={(e) => setPriceRange(Number(e.target.value))}
                                className="w-full accent-gold cursor-pointer h-1.5 bg-line rounded-lg"
                            />
                        </div>
                    </div>

                    {activeFilterCount > 0 && (
                        <div className="flex justify-end mt-6 pt-5 border-t border-line/60">
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="text-xs uppercase tracking-widest text-ink/50 hover:text-red-700"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Catalog Grid */}
            {loading ? (
                <p className="text-center text-gold text-sm tracking-widest uppercase py-20">Loading…</p>
            ) : filteredProducts.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-ink/60 text-lg mb-4">No matching jewelry found.</p>
                    <button
                        onClick={resetFilters}
                        className="border border-gold px-6 py-2.5 text-xs uppercase tracking-widest text-gold hover:bg-gold hover:text-white transition-colors"
                    >
                        Reset Filters
                    </button>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
                        {paginatedProducts.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex items-center justify-center gap-2 mt-16 pt-8 border-t border-line/60">
                            <button
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="w-10 h-10 flex items-center justify-center border border-line text-ink hover:border-gold disabled:opacity-30 transition-colors rounded-lg"
                                aria-label="Previous Page"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M15 18l-6-6 6-6" />
                                </svg>
                            </button>

                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <button
                                    key={page}
                                    onClick={() => goToPage(page)}
                                    className={`w-10 h-10 text-xs font-medium transition-all duration-200 border rounded-lg ${currentPage === page
                                        ? 'bg-emerald text-ivory border-emerald shadow-sm'
                                        : 'bg-white text-ink/80 border-line hover:border-gold'
                                        }`}
                                >
                                    {page}
                                </button>
                            ))}

                            <button
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="w-10 h-10 flex items-center justify-center border border-line text-ink hover:border-gold disabled:opacity-30 transition-colors rounded-lg"
                                aria-label="Next Page"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}