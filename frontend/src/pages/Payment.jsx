import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Payment() {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        api.get(`/orders/${orderId}/`)
            .then((res) => setOrder(res.data))
            .catch(() => setError('Order not found.'))
            .finally(() => setLoading(false));
    }, [orderId]);

    const handlePay = async () => {
        setError('');
        setProcessing(true);

        try {
            // Step 1: ask backend to create a Razorpay order
            const { data } = await api.post('/payments/create-order/', { order_id: orderId });

            // Step 2: open Razorpay's checkout widget
            const options = {
                key: data.key_id,
                amount: data.amount,
                currency: data.currency,
                order_id: data.razorpay_order_id,
                name: 'Aurelle Jewelry',
                description: `Order #${orderId}`,
                prefill: {
                    name: `${user?.first_name || ''} ${user?.last_name || ''}`.trim(),
                    email: user?.email || '',
                },
                theme: {
                    color: '#1F3A34', // matches your emerald brand color
                },
                handler: async function (response) {
                    // Step 3: verify the payment on the backend
                    try {
                        await api.post('/payments/verify/', {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        });
                        navigate(`/orders/${orderId}`);
                    } catch {
                        setError('Payment verification failed. Please contact support.');
                        setProcessing(false);
                    }
                },
                modal: {
                    ondismiss: function () {
                        // customer closed the popup without paying
                        setProcessing(false);
                    },
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            setError(err.response?.data?.error || 'Could not start payment. Please try again.');
            setProcessing(false);
        }
    };

    if (loading) return <p className="py-32 text-center text-gold text-sm tracking-widest uppercase">Loading…</p>;
    if (error && !order) return <p className="py-32 text-center text-red-700">{error}</p>;
    if (!order) return null;

    if (order.status !== 'pending') {
        return (
            <div className="max-w-lg mx-auto px-6 py-24 text-center">
                <p className="eyebrow mb-3">Already Processed</p>
                <h1 className="font-display text-3xl mb-4">This order is already {order.status}</h1>
                <button
                    onClick={() => navigate(`/orders/${orderId}`)}
                    className="thread-link text-gold uppercase tracking-widest text-sm"
                >
                    View Order
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-lg mx-auto px-6 py-24 text-center">
            <p className="eyebrow mb-3">Secure Payment</p>
            <h1 className="font-display text-4xl mb-4">Complete Your Order</h1>
            <p className="text-gold text-3xl font-display mb-10">
                ₹{Number(order.total_amount).toLocaleString('en-IN')}
            </p>

            {error && <p className="text-red-700 text-sm mb-6">{error}</p>}

            <button
                onClick={handlePay}
                disabled={processing}
                className="bg-emerald text-ivory px-10 py-4 text-sm uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 disabled:opacity-50"
            >
                {processing ? 'Processing…' : `Pay ₹${Number(order.total_amount).toLocaleString('en-IN')}`}
            </button>

            <p className="text-xs text-ink/40 mt-6">Powered by Razorpay · Secure & Encrypted</p>
        </div>
    );
}