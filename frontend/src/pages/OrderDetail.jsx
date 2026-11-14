import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

export default function OrderDetail() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/orders/${id}/`).then((res) => setOrder(res.data)).finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p className="py-32 text-center text-gold text-sm tracking-widest uppercase">Loading…</p>;
    if (!order) return <p className="py-32 text-center">Order not found.</p>;

    return (
        <div className="max-w-2xl mx-auto px-6 py-24 text-center">
            <p className="eyebrow mb-3">Order Confirmed</p>
            <h1 className="font-display text-4xl mb-2">Thank You</h1>
            <p className="text-ink/60 mb-10">Order #{order.id} · Status: {order.status}</p>

            <div className="text-left divide-y divide-line border-t border-b border-line">
                {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between py-4">
                        <span>{item.product_name} × {item.quantity}</span>
                        <span>₹{Number(item.subtotal).toLocaleString('en-IN')}</span>
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-4 font-display text-xl">
                <span>Total</span>
                <span className="text-gold">₹{Number(order.total_amount).toLocaleString('en-IN')}</span>
            </div>

            <Link to="/products" className="inline-block mt-10 thread-link text-gold uppercase tracking-widest text-sm">
                Continue Shopping
            </Link>
        </div>
    );
}