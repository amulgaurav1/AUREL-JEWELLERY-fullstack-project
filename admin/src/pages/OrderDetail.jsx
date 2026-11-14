import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

const statuses = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];

const paymentStatusColors = {
    pending: 'bg-yellow-50 text-yellow-700',
    succeeded: 'bg-emerald/10 text-emerald',
    failed: 'bg-red-50 text-red-700',
};

export default function OrderDetail() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [message, setMessage] = useState('');

    const fetchOrder = () => {
        api.get(`/orders/${id}/`).then((res) => setOrder(res.data)).finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchOrder();
    }, [id]);

    const handleStatusChange = async (newStatus) => {
        setUpdating(true);
        setMessage('');
        try {
            await api.patch(`/orders/${id}/status/`, { status: newStatus });
            setOrder((prev) => ({ ...prev, status: newStatus }));
            setMessage('Status updated.');
        } catch {
            setMessage('Failed to update status.');
        } finally {
            setUpdating(false);
        }
    };

    if (loading) return <p className="text-ink/50">Loading…</p>;
    if (!order) return <p>Order not found.</p>;

    return (
        <div className="max-w-3xl">
            <Link to="/orders" className="text-xs uppercase tracking-widest text-ink/50 hover:text-emerald mb-6 inline-block">
                ← Back to Orders
            </Link>

            <div className="flex items-center justify-between mb-8">
                <h1 className="font-display text-3xl">Order #{order.id}</h1>
                <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    disabled={updating}
                    className="border border-line rounded-md px-4 py-2 text-sm capitalize focus:outline-none focus:border-gold"
                >
                    {statuses.map((s) => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>
            </div>

            {message && <p className="text-emerald text-sm mb-4">{message}</p>}

            <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-white border border-line rounded-lg p-5">
                    <p className="text-xs uppercase tracking-widest text-ink/50 mb-2">Customer</p>
                    <p className="text-sm">{order.user_email || order.user}</p>
                </div>
                <div className="bg-white border border-line rounded-lg p-5">
                    <p className="text-xs uppercase tracking-widest text-ink/50 mb-2">Order Date</p>
                    <p className="text-sm">
                        {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                </div>
            </div>

            {/* Payment info */}
            <div className="bg-white border border-line rounded-lg p-5 mb-8">
                <p className="text-xs uppercase tracking-widest text-ink/50 mb-3">Payment</p>
                {order.payment ? (
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm">
                                <span className={`text-xs px-2 py-1 rounded-full capitalize mr-2 ${paymentStatusColors[order.payment.status] || ''}`}>
                                    {order.payment.status}
                                </span>
                                ₹{Number(order.payment.amount).toLocaleString('en-IN')}
                            </p>
                            {order.payment.razorpay_payment_id && (
                                <p className="text-xs text-ink/40 mt-2 font-mono">
                                    Payment ID: {order.payment.razorpay_payment_id}
                                </p>
                            )}
                            <p className="text-xs text-ink/40 mt-1 font-mono">
                                Razorpay Order: {order.payment.razorpay_order_id}
                            </p>
                        </div>
                    </div>
                ) : (
                    <p className="text-sm text-ink/50">No payment initiated yet.</p>
                )}
            </div>

            {order.address && (
                <div className="bg-white border border-line rounded-lg p-5 mb-8">
                    <p className="text-xs uppercase tracking-widest text-ink/50 mb-2">Shipping Address</p>
                    <p className="text-sm">
                        {order.address.address_line}, {order.address.city}, {order.address.state} - {order.address.pincode}
                    </p>
                </div>
            )}

            <div className="bg-white border border-line rounded-lg overflow-hidden mb-6">
                <table className="w-full text-sm">
                    <thead className="bg-blush/40 text-left">
                        <tr>
                            <th className="px-5 py-3 font-medium">Product</th>
                            <th className="px-5 py-3 font-medium">Price</th>
                            <th className="px-5 py-3 font-medium">Qty</th>
                            <th className="px-5 py-3 font-medium text-right">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {order.items.map((item) => (
                            <tr key={item.id} className="border-t border-line">
                                <td className="px-5 py-3">{item.product_name}</td>
                                <td className="px-5 py-3">₹{Number(item.price).toLocaleString('en-IN')}</td>
                                <td className="px-5 py-3">{item.quantity}</td>
                                <td className="px-5 py-3 text-right">₹{Number(item.subtotal).toLocaleString('en-IN')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-end">
                <div className="text-right">
                    <p className="text-xs uppercase tracking-widest text-ink/50 mb-1">Total</p>
                    <p className="font-display text-3xl text-gold">₹{Number(order.total_amount).toLocaleString('en-IN')}</p>
                </div>
            </div>
        </div>
    );
}