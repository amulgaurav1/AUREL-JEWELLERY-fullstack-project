import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

export default function BlogComments() {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [count, setCount] = useState(0);
    const [page, setPage] = useState(1);
    const { showToast } = useToast();

    const PAGE_SIZE = 10;

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    // Edit Modal State
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({ comment: '', is_approved: false });
    const [error, setError] = useState('');

    const fetchComments = () => {
        setLoading(true);
        const params = new URLSearchParams();
        params.set('page', page);
        params.set('page_size', PAGE_SIZE);
        if (search) params.set('search', search);
        if (statusFilter) params.set('is_approved', statusFilter);

        api.get(`/comments/?${params.toString()}`)
            .then((res) => {
                const data = res.data.results || res.data || [];
                setComments(data);
                setCount(res.data.count ?? data.length);
            })
            .catch(() => {
                setComments([]);
                setCount(0);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchComments();
        // eslint-disable-next-line
    }, [page, search, statusFilter]);

    const handleSearchChange = (value) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatusChange = (value) => {
        setStatusFilter(value);
        setPage(1);
    };

    const handleApproveToggle = async (id, currentStatus) => {
        try {
            await api.patch(`/comments/${id}/`, { is_approved: !currentStatus });
            fetchComments();
        } catch {
            alert('Failed to update comment status.');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to permanently delete this comment?')) return;
        try {
            await api.delete(`/comments/${id}/`);
            fetchComments();
            showToast('Deleted 👋');
        } catch {
            alert('Failed to delete comment.');
        }
    };

    const openEditForm = (comment) => {
        setEditingId(comment.id);
        setForm({ comment: comment.comment, is_approved: comment.is_approved });
        setError('');
        setShowForm(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await api.patch(`/comments/${editingId}/`, form);
            setShowForm(false);
            fetchComments();
        } catch {
            setError('Failed to update the comment. Please try again.');
        }
    };

    const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));
    const activeFilterCount = (search ? 1 : 0) + (statusFilter ? 1 : 0);

    return (
        <div className="bg-[#FAF9F5] min-h-screen py-14 px-6 lg:px-12 text-base flex flex-col">
            <div className="max-w-7xl mx-auto w-full space-y-8 flex-1 flex flex-col">

                {/* ── Top Header ── */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-line pb-8 shrink-0">
                    <div>
                        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C5A265] font-semibold mb-2">
                            <span>Journal Moderation</span>
                            <span>•</span>
                            <span>{count} Comments</span>
                        </div>
                        <h1 className="font-display text-4xl sm:text-6xl text-neutral-900 font-light tracking-tight">
                            Review
                        </h1>
                    </div>
                </div>

                {/* ── Search + Status Filter ── */}
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <div className="relative flex-1 min-w-[240px] max-w-sm">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                            <circle cx="11" cy="11" r="7" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search by name, email, or comment…"
                            value={search}
                            onChange={(e) => handleSearchChange(e.target.value)}
                            className="w-full bg-white border border-neutral-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-neutral-900 focus:outline-none focus:border-neutral-950 transition-colors"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className="bg-white border border-neutral-200 rounded-xl px-4 py-2.5 text-sm text-neutral-900 focus:outline-none focus:border-neutral-950"
                    >
                        <option value="">All statuses</option>
                        <option value="true">Approved</option>
                        <option value="false">Pending</option>
                    </select>

                    {activeFilterCount > 0 && (
                        <button
                            onClick={() => { setSearch(''); setStatusFilter(''); setPage(1); }}
                            className="text-xs uppercase tracking-widest text-neutral-400 hover:text-rose-600"
                        >
                            Clear all
                        </button>
                    )}
                </div>

                {/* ── Edit Form Modal ── */}
                {showForm && (
                    <div className="bg-white border border-neutral-200/80 rounded-3xl p-8 sm:p-10 shadow-sm max-w-2xl mx-auto w-full shrink-0 animate-fade-in-up mb-8">
                        <div className="mb-8 border-b border-neutral-100 pb-6">
                            <h2 className="font-display text-3xl text-neutral-900">
                                Edit Comment
                            </h2>
                            <p className="text-sm text-neutral-500 font-light mt-2">
                                Adjust the content or approval status of this reader submission.
                            </p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-rose-50 border border-rose-200/60 rounded-xl text-sm text-rose-700">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="text-xs uppercase tracking-widest text-neutral-500 block mb-2 font-medium">Comment Content</label>
                                <textarea
                                    value={form.comment}
                                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                                    required
                                    rows="4"
                                    className="w-full bg-[#FAF9F5] border border-neutral-200 rounded-xl px-4 py-3.5 text-sm text-neutral-900 focus:outline-none focus:border-neutral-950 transition-colors resize-y"
                                />
                            </div>

                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.is_approved}
                                    onChange={(e) => setForm({ ...form, is_approved: e.target.checked })}
                                    className="w-5 h-5 accent-neutral-900 cursor-pointer rounded-md border-neutral-300"
                                />
                                <span className="text-sm text-neutral-700 font-medium">Approved for public display</span>
                            </label>

                            <div className="flex items-center gap-4 pt-6 border-t border-neutral-100">
                                <button
                                    type="submit"
                                    className="bg-neutral-950 hover:bg-[#C5A265] text-white hover:text-neutral-950 px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-sm"
                                >
                                    Update Comment
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="px-6 py-3.5 text-xs uppercase tracking-widest font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* ── Data Table ── */}
                <div className="flex-1 bg-white rounded-3xl border border-neutral-200/80 overflow-hidden shadow-sm flex flex-col min-h-0">
                    <div className="overflow-x-auto flex-1">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-neutral-200/80 bg-[#FAF9F5]">
                                    <th className="py-5 px-7 text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 w-[20%]">Reader</th>
                                    <th className="py-5 px-7 text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 w-[35%]">Comment</th>
                                    <th className="py-5 px-7 text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 w-[15%]">Status</th>
                                    <th className="py-5 px-7 text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 w-[10%]">Date</th>
                                    <th className="py-5 px-7 text-[11px] uppercase tracking-[0.2em] font-semibold text-neutral-500 text-right w-[20%]">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan={5} className="py-24 text-center">
                                            <p className="text-xl uppercase tracking-[0.25em] text-[#C5A265] font-medium animate-pulse">
                                                Loading Feedback…
                                            </p>
                                        </td>
                                    </tr>
                                ) : comments.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="py-24 text-center">
                                            <p className="text-base font-display text-neutral-900 mb-1">No Comments Found</p>
                                            <p className="text-sm text-neutral-400 font-light">Try adjusting your search or filters.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    comments.map((c) => (
                                        <tr key={c.id} className="hover:bg-[#FAF9F5]/70 transition-colors group">
                                            <td className="py-5 px-7">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-full text-xl bg-neutral-100 border border-neutral-200/60 flex items-center justify-center text-[#C5A265] font-display shrink-0">
                                                        {c.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div className="truncate">
                                                        <span className="font-display text-base text-neutral-900 block truncate font-medium">
                                                            {c.name}
                                                        </span>
                                                        <a href={`mailto:${c.email}`} className="text-xs text-neutral-400 font-mono hover:text-[#C5A265] truncate block">
                                                            {c.email}
                                                        </a>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="py-5 px-7">
                                                <p className="text-sm text-neutral-600 font-light line-clamp-2 leading-relaxed">
                                                    {c.comment}
                                                </p>
                                                {c.post_title && (
                                                    <p className="text-[11px] text-neutral-400 uppercase tracking-widest mt-1.5 truncate">
                                                        On: {c.post_title}
                                                    </p>
                                                )}
                                            </td>

                                            <td className="py-5 px-7">
                                                <button
                                                    onClick={() => handleApproveToggle(c.id, c.is_approved)}
                                                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider transition-colors ${c.is_approved
                                                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60 hover:bg-emerald-100'
                                                        : 'bg-amber-50 text-amber-700 border border-amber-200/60 hover:bg-amber-100'
                                                        }`}
                                                >
                                                    <span className={`w-1.5 h-1.5 rounded-full ${c.is_approved ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                                                    {c.is_approved ? 'Approved' : 'Pending'}
                                                </button>
                                            </td>

                                            <td className="py-5 px-7 text-xs text-neutral-500 font-light">
                                                {new Date(c.created_at).toLocaleDateString('en-IN', {
                                                    day: 'numeric', month: 'short', year: 'numeric',
                                                })}
                                            </td>

                                            <td className="py-5 px-7 text-right">
                                                <div className="inline-flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => openEditForm(c)}
                                                        className="text-emerald-700 border border-emerald-700 px-3 py-1.5 rounded-lg hover:bg-emerald-700 hover:text-white text-[10px] uppercase tracking-widest transition-colors"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(c.id)}
                                                        className="text-rose-700 border border-rose-700 px-3 py-1.5 rounded-lg hover:bg-rose-700 hover:text-white text-[10px] uppercase tracking-widest transition-colors"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* ── Bottom Pagination Bar ── */}
                    {totalPages > 1 && (
                        <div className="h-14 px-7 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500 shrink-0 bg-white">
                            <span>
                                Showing <strong className="text-neutral-900 font-semibold">{comments.length ? (page - 1) * PAGE_SIZE + 1 : 0}–{Math.min(page * PAGE_SIZE, count)}</strong> of <strong className="text-neutral-900 font-semibold">{count}</strong>
                            </span>

                            <div className="flex items-center gap-1.5">
                                <button
                                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                                    disabled={page === 1}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg border border-neutral-200 text-neutral-700 disabled:opacity-30 hover:border-neutral-950 transition-colors"
                                >
                                    ‹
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
                                            <span key={`dots-${idx}`} className="px-2 text-neutral-300">…</span>
                                        ) : (
                                            <button
                                                key={num}
                                                onClick={() => setPage(num)}
                                                className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${page === num ? 'bg-neutral-950 text-white' : 'border border-neutral-200 text-neutral-700 hover:border-neutral-950'
                                                    }`}
                                            >
                                                {num}
                                            </button>
                                        )
                                    )}

                                <button
                                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                    disabled={page === totalPages}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg border border-neutral-200 text-neutral-700 disabled:opacity-30 hover:border-neutral-950 transition-colors"
                                >
                                    ›
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}