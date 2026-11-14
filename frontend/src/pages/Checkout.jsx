import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

const emptyForm = {
    recipient_first_name: '', recipient_last_name: '', phone_number: '',
    address_line: '', city: '', state: '', pincode: '', label: '',
};

export default function Checkout() {
    const { items, total, clearCart } = useCart();
    const [addresses, setAddresses] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState(null);

    const [formMode, setFormMode] = useState(null); // null | 'add' | editing address id
    const [form, setForm] = useState(emptyForm);

    const [error, setError] = useState('');
    const [placing, setPlacing] = useState(false);
    const navigate = useNavigate();

    const fetchAddresses = () => {
        api.get('/accounts/addresses/').then((res) => {
            const data = res.data.results || res.data;
            setAddresses(data);
            if (data.length > 0 && !selectedAddress) {
                setSelectedAddress(data[0].id);
            } else if (data.length === 0) {
                setFormMode('add');
            }
        });
    };

    useEffect(() => {
        fetchAddresses();
    }, []);

    const openAddForm = () => {
        setForm(emptyForm);
        setFormMode('add');
    };

    const openEditForm = (addr) => {
        setForm({
            recipient_first_name: addr.recipient_first_name,
            recipient_last_name: addr.recipient_last_name,
            phone_number: addr.phone_number,
            address_line: addr.address_line,
            city: addr.city,
            state: addr.state,
            pincode: addr.pincode,
            label: addr.label || '',
        });
        setFormMode(addr.id);
    };

    const closeForm = () => {
        setFormMode(null);
        setForm(emptyForm);
    };

    const handleFormChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSaveAddress = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (formMode === 'add') {
                const res = await api.post('/accounts/addresses/', form);
                setAddresses((prev) => [...prev, res.data]);
                setSelectedAddress(res.data.id);
            } else {
                const res = await api.patch(`/accounts/addresses/${formMode}/`, form);
                setAddresses((prev) => prev.map((a) => (a.id === formMode ? res.data : a)));
            }
            closeForm();
        } catch {
            setError('Failed to save delivery details. Please check all fields.');
        }
    };

    const handleDeleteAddress = async (id) => {
        if (!confirm('Remove this delivery detail?')) return;
        await api.delete(`/accounts/addresses/${id}/`);
        setAddresses((prev) => prev.filter((a) => a.id !== id));
        if (selectedAddress === id) setSelectedAddress(null);
    };

    const handlePlaceOrder = async () => {
        setError('');
        if (!selectedAddress) {
            setError('Please select or add delivery details.');
            return;
        }
        setPlacing(true);
        try {
            const payload = {
                address_id: selectedAddress,
                items: items.map((item) => ({
                    product_id: item.product.id,
                    quantity: item.quantity,
                })),
            };
            const res = await api.post('/checkout/', payload);
            clearCart();
            navigate(`/payment/${res.data.id}`);
        } catch (err) {
            setError(err.response?.data?.error || 'Checkout failed. Please try again.');
        } finally {
            setPlacing(false);
        }
    };

    if (items.length === 0) {
        return <p className="py-32 text-center">Your cart is empty.</p>;
    }

    const inputClass =
        'w-full border border-line rounded-md px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white';
    const labelClass = 'text-sm text-ink/70 mb-1 block';

    return (
        <div className="max-w-3xl mx-auto px-6 py-20">
            <div className="text-center mb-14">
                <p className="eyebrow mb-3">Almost there</p>
                <h1 className="font-display text-5xl">Checkout</h1>
            </div>

            {error && <p className="text-center text-red-700 text-sm mb-6">{error}</p>}

            {/* Delivery Details */}
            <div className="mb-10">
                <h2 className="font-display text-2xl mb-2">Delivery Details</h2>
                <p className="text-xl text-ink/50 mb-5">
                    Ordering as a gift? Add someone else's details below.
                </p>

                {/* Saved addresses list */}
                {addresses.length > 0 && (
                    <div className="space-y-3 mb-5">
                        {addresses.map((addr) => (
                            <div
                                key={addr.id}
                                className={`border rounded-md p-4 ${selectedAddress === addr.id ? 'border-gold bg-blush/20' : 'border-line'}`}
                            >
                                {formMode === addr.id ? (
                                    <form onSubmit={handleSaveAddress} className="space-y-4">
                                        <AddressFields form={form} onChange={handleFormChange} inputClass={inputClass} labelClass={labelClass} />
                                        <div className="flex gap-4 pt-2">
                                            <button type="submit" className="bg-emerald text-ivory px-6 py-2 text-xs uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors">
                                                Save Changes
                                            </button>
                                            <button type="button" onClick={closeForm} className="text-sm uppercase tracking-widest text-ink/50 hover:text-ink">
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="address"
                                            checked={selectedAddress === addr.id}
                                            onChange={() => setSelectedAddress(addr.id)}
                                            className="mt-1"
                                        />
                                        <div className="flex-1">
                                            <p className="font-medium text-xl">
                                                {addr.recipient_first_name} {addr.recipient_last_name}
                                                {addr.label && <span className="text-[15px] text-ink/40 ml-2 font-normal">({addr.label})</span>}
                                            </p>
                                            <p className="text-xl text-ink/60 mt-1">
                                                {addr.address_line}, {addr.city}, {addr.state} - {addr.pincode}
                                            </p>
                                            <p className="text-sm text-ink/60">📞 {addr.phone_number}</p>
                                            <div className="flex gap-4 mt-2">
                                                <button
                                                    type="button"
                                                    onClick={(e) => { e.preventDefault(); openEditForm(addr); }}
                                                    className="text-xs uppercase tracking-widest text-emerald hover:text-gold"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={(e) => { e.preventDefault(); handleDeleteAddress(addr.id); }}
                                                    className="text-xs uppercase tracking-widest text-red-700 hover:text-red-900"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </label>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Ship to a different address — checkbox reveal */}
                {formMode !== 'add' && (
                    <label className="flex items-center gap-3 text-xl cursor-pointer">
                        <input
                            type="checkbox"
                            checked={false}
                            onChange={openAddForm}
                            className="w-4 h-4"
                        />
                        Ship to a different address?
                    </label>
                )}

                {formMode === 'add' && (
                    <form onSubmit={handleSaveAddress} className="mt-5 space-y-4 border border-line rounded-md p-6 bg-white">
                        <p className="font-medium text-xl mb-2">New Delivery Details</p>
                        <AddressFields form={form} onChange={handleFormChange} inputClass={inputClass} labelClass={labelClass} />
                        <div className="flex gap-4 pt-2">
                            <button type="submit" className="bg-emerald text-ivory px-6 py-2 text-sm uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors">
                                Save Delivery Details
                            </button>
                            {addresses.length > 0 && (
                                <button type="button" onClick={closeForm} className="text-sm uppercase tracking-widest text-ink/50 hover:text-ink">
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                )}
            </div>

            {/* Order Summary */}
            <div className="mb-10">
                <h2 className="font-display text-xl mb-4">Order Summary</h2>
                <div className="divide-y divide-line">
                    {items.map((item) => (
                        <div key={item.product.id} className="flex justify-between py-3 text-sm">
                            <span>{item.product.name} × {item.quantity}</span>
                            <span>₹{Number(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between mt-4 pt-4 border-t border-line font-display text-xl">
                    <span>Total</span>
                    <span className="text-gold">₹{Number(total).toLocaleString('en-IN')}</span>
                </div>
            </div>

            <button
                onClick={handlePlaceOrder}
                disabled={placing || formMode !== null}
                className="w-full bg-emerald text-ivory px-8 py-4 text-sm uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 disabled:opacity-50"
            >
                {placing ? 'Placing Order…' : 'Place Order'}
            </button>
        </div>
    );
}

// Shared field set — used for both Add and Edit forms
function AddressFields({ form, onChange, inputClass, labelClass }) {
    return (
        <>
            <div className="grid grid-cols-2 text-xl gap-4">
                <div>
                    <label className={labelClass}>First Name *</label>
                    <input name="recipient_first_name" value={form.recipient_first_name} onChange={onChange} required className={inputClass} />
                </div>
                <div>
                    <label className={labelClass}>Last Name *</label>
                    <input name="recipient_last_name" value={form.recipient_last_name} onChange={onChange} required className={inputClass} />
                </div>
            </div>

            <div>
                <label className={labelClass}>Phone Number *</label>
                <input name="phone_number" value={form.phone_number} onChange={onChange} required className={inputClass} />
            </div>

            <div>
                <label className={labelClass}>Street Address *</label>
                <input name="address_line" value={form.address_line} onChange={onChange} required className={inputClass} />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className={labelClass}>Town / City *</label>
                    <input name="city" value={form.city} onChange={onChange} required className={inputClass} />
                </div>
                <div>
                    <label className={labelClass}>State *</label>
                    <input name="state" value={form.state} onChange={onChange} required className={inputClass} />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className={labelClass}>Pincode *</label>
                    <input name="pincode" value={form.pincode} onChange={onChange} required className={inputClass} />
                </div>
                <div>
                    <label className={labelClass}>Label (optional)</label>
                    <input name="label" value={form.label} onChange={onChange} placeholder="Home, Office…" className={inputClass} />
                </div>
            </div>
        </>
    );
}