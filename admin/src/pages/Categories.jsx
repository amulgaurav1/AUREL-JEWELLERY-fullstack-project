import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

export default function Categories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({ name: '', slug: '' });
    const [error, setError] = useState('');
    const { showToast } = useToast();

    const [search, setSearch] = useState('');
    const [count, setCount] = useState(0);
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 8;

    const fetchCategories = () => {
        setLoading(true);
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        params.set('page', page);

        api.get(`/categories/?${params.toString()}`)
            .then((res) => {
                const data = res.data.results || res.data;
                setCategories(data);
                setCount(res.data.count ?? data.length);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchCategories();
        // eslint-disable-next-line
    }, [search, page]);

    const handleSearchChange = (value) => {
        setSearch(value);
        setPage(1);
    };

    const openNewForm = () => {
        setEditingId(null);
        setForm({ name: '', slug: '' });
        setError('');
        setShowForm(true);
    };

    const openEditForm = (cat) => {
        setEditingId(cat.id);
        setForm({ name: cat.name, slug: cat.slug });
        setError('');
        setShowForm(true);
    };

    const autoSlug = (name) =>
        name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const handleNameChange = (e) => {
        const name = e.target.value;
        setForm((prev) => ({ ...prev, name, slug: editingId ? prev.slug : autoSlug(name) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (editingId) {
                await api.patch(`/categories/${editingId}/`, form);
            } else {
                await api.post('/categories/', form);
            }
            setShowForm(false);
            fetchCategories();
        } catch (err) {
            setError(JSON.stringify(err.response?.data) || 'Failed to save category.');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this category? Products in it will not be deleted, but will lose their category.')) return;
        try {
            await api.delete(`/categories/${id}/`);
            fetchCategories();
            showToast('Deleted 👋');
        } catch {
            alert('Failed to delete category.');
        }
    };

    const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#C5A265] font-semibold mb-2">
                        <span>Atelier Taxonomy</span>
                        <span className="text-neutral-300">•</span>
                        <span>{count} Classifications</span>
                    </div>
                    <h1 className="font-display text-4xl sm:text-5xl text-neutral-900 font-light tracking-tight">
                        Categories
                    </h1>
                </div>
                <button
                    onClick={openNewForm}
                    className="bg-emerald text-ivory px-6 py-3 text-sm uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 rounded-lg"
                >
                    + Add Category
                </button>
            </div>

            {/* Search */}
            <div className="relative max-w-sm mb-6">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                    type="text"
                    placeholder="Search categories…"
                    value={search}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="w-full border border-line rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold bg-white"
                />
            </div>

            {showForm && (
                <div className="bg-white border border-line rounded-lg p-6 mb-8 max-w-md">
                    <h2 className="font-display text-xl mb-4">{editingId ? 'Edit Category' : 'New Category'}</h2>
                    {error && <p className="text-red-700 text-sm mb-4">{error}</p>}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="text-xs uppercase tracking-widest text-ink/50">Name</label>
                            <input
                                value={form.name} onChange={handleNameChange} required
                                className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                            />
                        </div>
                        <div>
                            <label className="text-xs uppercase tracking-widest text-ink/50">Slug</label>
                            <input
                                value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required
                                className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                            />
                        </div>
                        <div className="flex gap-3">
                            <button
                                type="submit"
                                className="bg-emerald text-ivory px-6 py-2 text-sm uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300"
                            >
                                {editingId ? 'Update' : 'Create'}
                            </button>
                            <button
                                type="button" onClick={() => setShowForm(false)}
                                className="px-6 py-2 text-sm uppercase tracking-widest text-ink/50 hover:text-ink"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-xl border border-line overflow-hidden shadow-sm">
                <table className="w-full text-sm">
                    <thead className="bg-blush/40 text-left">
                        <tr>
                            <th className="px-5 py-3.5 font-medium text-xs uppercase tracking-widest text-ink/60">Name</th>
                            <th className="px-5 py-3.5 font-medium text-xs uppercase tracking-widest text-ink/60">Slug</th>
                            <th className="px-5 py-3.5 font-medium text-xs uppercase tracking-widest text-ink/60 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={3} className="px-5 py-14 text-center text-ink/40">Loading…</td></tr>
                        ) : categories.length === 0 ? (
                            <tr><td colSpan={3} className="px-5 py-14 text-center text-ink/40">No categories found.</td></tr>
                        ) : (
                            categories.map((c) => (
                                <tr key={c.id} className="border-t border-line hover:bg-blush/10 transition-colors">
                                    <td className="px-5 py-3 font-medium">{c.name}</td>
                                    <td className="px-5 py-3 text-ink/60">{c.slug}</td>
                                    <td className="px-5 py-3 text-right space-x-2">
                                        <button
                                            onClick={() => openEditForm(c)}
                                            className="inline-block text-emerald border border-emerald px-3 py-1.5 rounded-lg hover:bg-emerald hover:text-ivory text-xs uppercase tracking-widest transition-colors"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(c.id)}
                                            className="inline-block text-red-700 border border-red-700 px-3 py-1.5 rounded-lg hover:bg-red-700 hover:text-white text-xs uppercase tracking-widest transition-colors"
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
                    <p className="text-xs text-ink/40">Page {page} of {totalPages}</p>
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