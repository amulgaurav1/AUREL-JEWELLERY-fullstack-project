import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Dashboard() {
    const [stats, setStats] = useState({
        products: 0,
        orders: 0,
        pendingOrders: 0,
        revenue: 0,
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([api.get('/products/'), api.get('/orders/')])
            .then(([productsRes, ordersRes]) => {
                const products = productsRes.data.results || productsRes.data;
                const orders = ordersRes.data.results || ordersRes.data;

                const pending = orders.filter((o) => o.status === 'pending').length;
                const revenue = orders
                    .filter((o) => o.status !== 'cancelled')
                    .reduce((sum, o) => sum + Number(o.total_amount), 0);

                setStats({
                    products: products.length,
                    orders: orders.length,
                    pendingOrders: pending,
                    revenue,
                });

                setRecentOrders(orders.slice(0, 5));
            })
            .finally(() => setLoading(false));
    }, []);

    const cards = [
        { label: 'Total Products', value: stats.products, link: '/products' },
        { label: 'Total Orders', value: stats.orders, link: '/orders' },
        { label: 'Pending Orders', value: stats.pendingOrders, link: '/orders' },
        { label: 'Total Revenue', value: `₹${stats.revenue.toLocaleString('en-IN')}`, link: '/orders' },
    ];

    return (
        <div>
            <h1 className="font-display text-5xl mb-2">Dashboard</h1>
            <p className="text-ink/60 text-2xl mb-10">Welcome back. Here's an overview of your store.</p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                {cards.map((card) => (
                    <Link
                        key={card.label}
                        to={card.link}
                        className="bg-gray-300 hover:bg-gray-400 rounded-lg p-6 shadow-sm border border-line hover:border-gold transition-colors"
                    >
                        <p className="text-2xs uppercase tracking-widest text-black mb-2">{card.label}</p>
                        <p className="font-display text-3xl">{loading ? '—' : card.value}</p>
                    </Link>
                ))}
            </div>

            <div className="bg-red-100 rounded-lg border border-line overflow-hidden">
                <div className="px-6 py-4 border-b border-line flex items-center justify-between">
                    <h2 className="font-display text-3xl">Recent Orders</h2>
                    <Link to="/orders" className="text-2xs uppercase tracking-widest text-emerald hover:text-gold">
                        View All
                    </Link>
                </div>
                <table className="w-full text-sm">
                    <thead className="bg-blush/40 text-left text-2xl">
                        <tr>
                            <th className="px-6 py-3 font-medium">Order </th>
                            <th className="px-6 py-3 font-medium">Customer</th>
                            <th className="px-6 py-3 font-medium">Total</th>
                            <th className="px-6 py-3 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={4} className="px-6 py-8 text-center text-ink/50">Loading…</td></tr>
                        ) : recentOrders.length === 0 ? (
                            <tr><td colSpan={4} className="px-6 py-8 text-center text-ink/50 text-xl">No orders yet.</td></tr>
                        ) : (
                            recentOrders.map((o) => (
                                <tr key={o.id} className="border-t border-line">
                                    <td className="px-6 py-3">
                                        <Link to={`/orders/${o.id}`} className="text-emerald hover:text-gold">#{o.id}</Link>
                                    </td>
                                    <td className="px-6 py-3 text-ink/60">{o.user_email || o.user}</td>
                                    <td className="px-6 py-3">₹{Number(o.total_amount).toLocaleString('en-IN')}</td>
                                    <td className="px-6 py-3">
                                        <span className="text-sm px-2 py-1 rounded-full bg-blush/60 capitalize">{o.status}</span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}