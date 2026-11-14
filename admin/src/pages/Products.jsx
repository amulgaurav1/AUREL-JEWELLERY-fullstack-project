import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

export default function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [count, setCount] = useState(0);
    const [page, setPage] = useState(1);
    const { showToast } = useToast();

    const PAGE_SIZE = 6;

    const [filters, setFilters] = useState({
        category: '',
        metal_type: '',
        gemstone: '',
        min_price: '',
        max_price: '',
    });
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        api.get('/categories/').then((res) => setCategories(res.data.results || res.data));
    }, []);

    const fetchProducts = () => {
        setLoading(true);
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (filters.category) params.set('category', filters.category);
        if (filters.metal_type) params.set('metal_type', filters.metal_type);
        if (filters.gemstone) params.set('gemstone', filters.gemstone);
        if (filters.min_price) params.set('min_price', filters.min_price);
        if (filters.max_price) params.set('max_price', filters.max_price);
        params.set('page', page);

        api.get(`/products/?${params.toString()}`)
            .then((res) => {
                const data = res.data.results || res.data;
                setProducts(data);
                setCount(res.data.count ?? data.length);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchProducts();
        // eslint-disable-next-line
    }, [search, filters, page]);

    const updateFilter = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
        setPage(1);
    };

    const handleSearchChange = (value) => {
        setSearch(value);
        setPage(1);
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this product? This cannot be undone.')) return;
        try {
            await api.delete(`/products/${id}/`);
            fetchProducts();
            showToast('Deleted 👋');

        } catch {
            alert('Failed to delete product.');
        }
    };

    const clearFilters = () => {
        setFilters({ category: '', metal_type: '', gemstone: '', min_price: '', max_price: '' });
        setSearch('');
        setPage(1);
    };

    const activeFilterCount = Object.values(filters).filter(Boolean).length + (search ? 1 : 0);
    const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));

    const metalTypes = ['gold', 'silver', 'platinum', 'rose_gold'];
    const gemstones = [...new Set(products.map((p) => p.gemstone).filter(Boolean))];

    const selectClass = 'w-full border border-line rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-gold';
    const labelClass = 'text-xs uppercase tracking-widest text-ink/50 block mb-1.5';

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display text-4xl mb-1">Products</h1>
                    <p className="text-ink/50 text-xl">{count} total</p>
                </div>
                <Link
                    to="/products/new"
                    className="bg-emerald text-ivory px-6 py-3 text-sm uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 rounded-lg flex items-center gap-2"
                >
                    <span className="text-base leading-none">+</span> Add Product
                </Link>
            </div>

            {/* Search + filter toggle */}
            <div className="flex items-center gap-3 mb-4">
                <div className="relative flex-1 max-w-sm">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40">
                        <circle cx="11" cy="11" r="7" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search products…"
                        value={search}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        className="w-full border border-line rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold bg-white"
                    />
                </div>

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

                {activeFilterCount > 0 && (
                    <button onClick={clearFilters} className="text-xs uppercase tracking-widest text-ink/40 hover:text-red-700">
                        Clear All
                    </button>
                )}
            </div>

            {/* Filter panel */}
            {showFilters && (
                <div className="bg-white border border-line rounded-xl p-6 mb-6 grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div>
                        <label className={labelClass}>Category</label>
                        <select value={filters.category} onChange={(e) => updateFilter('category', e.target.value)} className={selectClass}>
                            <option value="">All</option>
                            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className={labelClass}>Metal Type</label>
                        <select value={filters.metal_type} onChange={(e) => updateFilter('metal_type', e.target.value)} className={selectClass}>
                            <option value="">All</option>
                            {metalTypes.map((m) => (
                                <option key={m} value={m} className="capitalize">{m.replace('_', ' ')}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className={labelClass}>Gemstone</label>
                        <select value={filters.gemstone} onChange={(e) => updateFilter('gemstone', e.target.value)} className={selectClass}>
                            <option value="">All</option>
                            {gemstones.map((g) => <option key={g} value={g} className="capitalize">{g}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className={labelClass}>Min Price (₹)</label>
                        <input
                            type="number" placeholder="0"
                            value={filters.min_price}
                            onChange={(e) => updateFilter('min_price', e.target.value)}
                            className={selectClass}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Max Price (₹)</label>
                        <input
                            type="number" placeholder="No limit"
                            value={filters.max_price}
                            onChange={(e) => updateFilter('max_price', e.target.value)}
                            className={selectClass}
                        />
                    </div>
                </div>
            )}

            {/* Table */}
            <div className="bg-white rounded-xl border border-line overflow-hidden shadow-sm">
                <table className="w-full text-sm">
                    <thead className="bg-blush/40 text-left">
                        <tr>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Image</th>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Name</th>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Category</th>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Price</th>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Metal</th>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Stock</th>
                            <th className="px-5 py-3.5 font-medium text-x uppercase tracking-widest text-ink/60 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={7} className="px-5 py-14 text-center text-ink/40">Loading…</td></tr>
                        ) : products.length === 0 ? (
                            <tr><td colSpan={7} className="px-5 py-14 text-center text-ink/40">No products match your filters.</td></tr>
                        ) : (
                            products.map((p) => (
                                <tr key={p.id} className="border-t border-line hover:bg-blush/10 transition-colors">
                                    <td className="px-5 py-3">
                                        {p.image1 ? (
                                            <img src={p.image1} alt={p.name} className="w-12 h-12 object-cover rounded-lg" />
                                        ) : (
                                            <div className="w-12 h-12 bg-blush rounded-lg" />
                                        )}
                                    </td>
                                    <td className="px-5 py-3 text-[16px]">{p.name}</td>
                                    <td className="px-5 py-3 text-ink/60 text-[16px]">{p.category}</td>
                                    <td className="px-5 py-3">₹{Number(p.price).toLocaleString('en-IN')}</td>
                                    <td className="px-5 py-3 text-ink/60 text-[16px] capitalize">{p.metal_type?.replace('_', ' ') || '—'}</td>
                                    <td className="px-5 py-3">
                                        <span className={`text-[16px] px-2 py-1 rounded-full ${p.stock > 10 ? 'bg-emerald/10 text-emerald' : p.stock > 0 ? 'bg-yellow-50 text-yellow-700' : 'bg-red-50 text-red-700'}`}>
                                            {p.stock ?? 0}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3 text-right space-x-2">
                                        <Link
                                            to={`/products/${p.id}/edit`}
                                            className="inline-block text-emerald px-3   py-3 rounded-2xl bg-green-200 hover:bg-green-600 hover:text-black text-xs uppercase tracking-widest transition-colors"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(p.id)}
                                            className="text-black  px-3 py-3  bg-red-300 hover:bg-red-600  rounded-2xl hover:text-white text-xs uppercase tracking-widest transition-colors"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6">
                    <p className="text-xs text-ink/40">
                        Page {page} of {totalPages}
                    </p>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="px-4 py-2 text-sm border border-line rounded-lg disabled:opacity-30 hover:border-gold transition-colors"
                        >
                            Previous
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1)
                            .filter((num) => num === 1 || num === totalPages || Math.abs(num - page) <= 1)
                            .reduce((acc, num, idx, arr) => {
                                if (idx > 0 && num - arr[idx - 1] > 1) acc.push('...');
                                acc.push(num);
                                return acc;
                            }, [])
                            .map((num, idx) =>
                                num === '...' ? (
                                    <span key={`ellipsis-${idx}`} className="px-2 text-ink/30">…</span>
                                ) : (
                                    <button
                                        key={num}
                                        onClick={() => setPage(num)}
                                        className={`w-9 h-9 text-sm rounded-lg transition-colors ${page === num ? 'bg-emerald text-ivory' : 'border border-line hover:border-gold'
                                            }`}
                                    >
                                        {num}
                                    </button>
                                )
                            )}
                        <button
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages}
                            className="px-4 py-2 text-sm border border-line rounded-lg disabled:opacity-30 hover:border-gold transition-colors"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}