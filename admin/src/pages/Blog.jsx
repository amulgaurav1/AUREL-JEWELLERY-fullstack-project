import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

export default function Blog() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { showToast } = useToast();

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [count, setCount] = useState(0);
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 8;

    const fetchPosts = () => {
        setLoading(true);
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (statusFilter) params.set('is_published', statusFilter);
        params.set('page', page);

        api.get(`/blog/?${params.toString()}`)
            .then((res) => {
                const data = res.data.results || res.data;
                setPosts(data);
                setCount(res.data.count ?? data.length);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchPosts();
        // eslint-disable-next-line
    }, [search, statusFilter, page]);

    const handleSearchChange = (value) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatusChange = (value) => {
        setStatusFilter(value);
        setPage(1);
    };

    const handleDelete = async (slug) => {
        if (!confirm('Delete this post?')) return;
        try {
            await api.delete(`/blog/${slug}/`);
            fetchPosts();
            showToast('Deleted 👋');
        } catch {
            alert('Failed to delete post.');
        }
    };

    const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display text-3xl mb-1">Blog Posts</h1>
                    <p className="text-ink/50 text-sm">{count} total</p>
                </div>
                <Link
                    to="/blog/new"
                    className="bg-emerald text-ivory px-6 py-3 text-sm uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 rounded-lg"
                >
                    + New Post
                </Link>
            </div>

            {/* Search + status filter */}
            <div className="flex items-center gap-3 mb-6">
                <div className="relative flex-1 max-w-sm">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40">
                        <circle cx="11" cy="11" r="7" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search posts…"
                        value={search}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        className="w-full border border-line rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold bg-white"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    className="border border-line rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-gold bg-white"
                >
                    <option value="">All posts</option>
                    <option value="true">Published</option>
                    <option value="false">Draft</option>
                </select>
            </div>

            <div className="bg-white rounded-xl border border-line overflow-hidden shadow-sm">
                <table className="w-full text-sm">
                    <thead className="bg-blush/40 text-left">
                        <tr>
                            <th className="px-5 py-3.5 font-medium text-xs uppercase tracking-widest text-ink/60">Cover</th>
                            <th className="px-5 py-3.5 font-medium text-xs uppercase tracking-widest text-ink/60">Title</th>
                            <th className="px-5 py-3.5 font-medium text-xs uppercase tracking-widest text-ink/60">Status</th>
                            <th className="px-5 py-3.5 font-medium text-xs uppercase tracking-widest text-ink/60">Date</th>
                            <th className="px-5 py-3.5 font-medium text-xs uppercase tracking-widest text-ink/60 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={5} className="px-5 py-14 text-center text-ink/40">Loading…</td></tr>
                        ) : posts.length === 0 ? (
                            <tr><td colSpan={5} className="px-5 py-14 text-center text-ink/40">No posts found.</td></tr>
                        ) : (
                            posts.map((p) => (
                                <tr key={p.id} className="border-t border-line hover:bg-blush/10 transition-colors">
                                    <td className="px-5 py-3">
                                        {p.cover_image ? (
                                            <img src={p.cover_image} alt="" className="w-12 h-12 object-cover rounded-lg" />
                                        ) : (
                                            <div className="w-12 h-12 bg-blush rounded-lg" />
                                        )}
                                    </td>
                                    <td className="px-5 py-3 font-medium">{p.title}</td>
                                    <td className="px-5 py-3">
                                        <span className={`text-xs px-2 py-1 rounded-full ${p.is_published ? 'bg-emerald/10 text-emerald' : 'bg-ink/5 text-ink/50'}`}>
                                            {p.is_published ? 'Published' : 'Draft'}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3 text-ink/60">
                                        {new Date(p.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                    </td>
                                    <td className="px-5 py-3 text-right space-x-2">
                                        <Link
                                            to={`/blog/${p.slug}/edit`}
                                            className="inline-block text-emerald border border-emerald px-3 py-1.5 rounded-lg hover:bg-emerald hover:text-ivory text-xs uppercase tracking-widest transition-colors"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(p.slug)}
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