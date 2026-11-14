import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const statusColors = {
    pending: 'bg-yellow-50 text-yellow-700',
    paid: 'bg-blue-50 text-blue-700',
    shipped: 'bg-purple-50 text-purple-700',
    delivered: 'bg-emerald/10 text-emerald',
    cancelled: 'bg-red-50 text-red-700',
};

const paymentStatusColors = {
    pending: 'bg-yellow-50 text-yellow-700',
    succeeded: 'bg-emerald/10 text-emerald',
    failed: 'bg-red-50 text-red-700',
};

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('');
    const [count, setCount] = useState(0);
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 8;

    const fetchOrders = () => {
        setLoading(true);
        const params = new URLSearchParams();
        if (statusFilter) params.set('status', statusFilter);
        params.set('page', page);

        api.get(`/orders/?${params.toString()}`)
            .then((res) => {
                const data = res.data.results || res.data;
                setOrders(data);
                setCount(res.data.count ?? data.length);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchOrders();
        // eslint-disable-next-line
    }, [statusFilter, page]);

    const handleStatusChange = (value) => {
        setStatusFilter(value);
        setPage(1);
    };

    const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display text-4xl mb-1">Orders</h1>
                    <p className="text-ink/50 text-xl">{count} total</p>
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    className="border border-line rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-gold bg-white"
                >
                    <option value="">All statuses</option>
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                </select>
            </div>

            <div className="bg-white rounded-xl border border-line overflow-hidden shadow-sm">
                <table className="w-full text-sm">
                    <thead className="bg-blush/40 text-left">
                        <tr>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Order #</th>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Customer</th>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Total</th>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Order Status</th>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Payment</th>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60">Date</th>
                            <th className="px-5 py-3.5 font-medium text-xl uppercase tracking-widest text-ink/60 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={7} className="px-5 py-14 text-center text-ink/40">Loading…</td></tr>
                        ) : orders.length === 0 ? (
                            <tr><td colSpan={7} className="px-5 py-14 text-center text-ink/40">No orders found.</td></tr>
                        ) : (
                            orders.map((o) => (
                                <tr key={o.id} className="border-t text-xl border-line hover:bg-blush/10 transition-colors">
                                    <td className="px-5 py-3 font-medium">#{o.id}</td>
                                    <td className="px-5 py-3 text-ink/60">{o.user_email || o.user}</td>
                                    <td className="px-5 py-3">₹{Number(o.total_amount).toLocaleString('en-IN')}</td>
                                    <td className="px-5 py-3">
                                        <span className={`text-[14px] px-2 py-1 rounded-full capitalize ${statusColors[o.status] || ''}`}>
                                            {o.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3">
                                        {o.payment ? (
                                            <span className={`text-[14px] px-2 py-1 rounded-full capitalize ${paymentStatusColors[o.payment.status] || ''}`}>
                                                {o.payment.status}
                                            </span>
                                        ) : (
                                            <span className="text-xs text-ink/30">—</span>
                                        )}
                                    </td>
                                    <td className="px-5 py-3 text-ink/60">
                                        {new Date(o.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                    </td>
                                    <td className="px-5 py-3 text-right">
                                        <Link
                                            to={`/orders/${o.id}`}
                                            className="inline-block text-emerald  px-4 py-3 rounded-lg bg-blue-200 hover:bg-blue-600 hover:text-ivory text-xs uppercase tracking-widest transition-colors"
                                        >
                                            View
                                        </Link>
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