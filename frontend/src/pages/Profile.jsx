import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const emptyAddress = {
    recipient_first_name: '', recipient_last_name: '', phone_number: '',
    address_line: '', city: '', state: '', pincode: '', label: '',
};

export default function Profile() {
    const { user, setUser } = useAuth();
    const [form, setForm] = useState({ first_name: '', last_name: '', email: '' });
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    const [addresses, setAddresses] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newAddress, setNewAddress] = useState(emptyAddress);
    const [addressError, setAddressError] = useState('');

    const [orderCount, setOrderCount] = useState(null);

    useEffect(() => {
        if (user) {
            setForm({ first_name: user.first_name || '', last_name: user.last_name || '', email: user.email || '' });
        }
        fetchAddresses();
        fetchOrderCount();
    }, [user]);

    const fetchAddresses = () => {
        api.get('/accounts/addresses/').then((res) => setAddresses(res.data.results || res.data || []));
    };

    const fetchOrderCount = () => {
        api.get('/orders/').then((res) => {
            const data = res.data.results || res.data || [];
            setOrderCount(data.length);
        }).catch(() => setOrderCount(0));
    };

    const handleProfileSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');
        try {
            const res = await api.patch('/accounts/profile/', {
                first_name: form.first_name,
                last_name: form.last_name,
            });
            setUser(res.data);
            setMessage('Profile updated successfully.');
        } catch {
            setMessage('Failed to update profile.');
        } finally {
            setSaving(false);
        }
    };

    const handleAddAddress = async (e) => {
        e.preventDefault();
        setAddressError('');
        try {
            await api.post('/accounts/addresses/', newAddress);
            setNewAddress(emptyAddress);
            setShowAddForm(false);
            fetchAddresses();
        } catch {
            setAddressError('Failed to add address. Please check all required fields.');
        }
    };

    const handleDeleteAddress = async (id) => {
        if (!confirm('Remove this address?')) return;
        await api.delete(`/accounts/addresses/${id}/`);
        setAddresses((prev) => prev.filter((a) => a.id !== id));
    };

    if (!user) return null;

    const initials = `${user.first_name?.[0] || ''}${user.last_name?.[0] || ''}`.toUpperCase() || user.email?.[0]?.toUpperCase();

    const floatingInput =
        'peer w-full border border-line rounded-lg px-4 pt-6 pb-2 text-sm text-ink bg-white focus:outline-none focus:border-gold transition-colors placeholder-transparent';
    const floatingLabel =
        'absolute left-4 top-4 text-ink/40 text-sm transition-all pointer-events-none peer-focus:top-2 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest';

    return (
        <div>
            {/* Hero header */}
            <section className="bg-emerald text-ivory">
                <div className="max-w-5xl mx-auto px-6 py-16 flex flex-col sm:flex-row items-center gap-6">
                    <div className="w-20 h-20 rounded-full bg-gold text-ink flex items-center justify-center font-display text-3xl shrink-0">
                        {initials}
                    </div>
                    <div className="text-center sm:text-left">
                        <p className="eyebrow mb-2 !text-gold">Account</p>
                        <h1 className="font-display text-4xl mb-1">
                            {user.first_name} {user.last_name}
                        </h1>
                        <p className="text-blush/70 text-sm">{user.email}</p>
                    </div>
                </div>
            </section>

            <div className="max-w-5xl mx-auto px-6 py-16">
                {/* Stat / quick-link cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 -mt-24 relative z-10">
                    <Link to="/orders" className="bg-white border border-line rounded-2xl p-6 hover:border-gold hover:shadow-md transition-all shadow-sm">
                        <p className="font-display text-4xl text-gold mb-1">{orderCount ?? '—'}</p>
                        <p className="text-xs uppercase tracking-widest text-ink/50">Orders Placed</p>
                    </Link>
                    <div className="bg-white border border-line rounded-2xl p-6 shadow-sm">
                        <p className="font-display text-4xl text-gold mb-1">{addresses.length}</p>
                        <p className="text-xs uppercase tracking-widest text-ink/50">Saved Addresses</p>
                    </div>
                    <Link to="/wishlist" className="bg-white border border-line rounded-2xl p-6 hover:border-gold hover:shadow-md transition-all shadow-sm">
                        <p className="font-display text-4xl text-gold mb-1">♡</p>
                        <p className="text-xs uppercase tracking-widest text-ink/50">View Wishlist</p>
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Personal Details */}
                    <section className="bg-white border border-line rounded-2xl p-8">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-9 h-9 rounded-full bg-blush flex items-center justify-center text-emerald">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="12" cy="8" r="4" />
                                    <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                                </svg>
                            </div>
                            <h2 className="font-display text-2xl">Personal Details</h2>
                        </div>

                        <form onSubmit={handleProfileSave} className="space-y-5">
                            <div className="relative">
                                <input
                                    id="first_name"
                                    placeholder=" "
                                    value={form.first_name}
                                    onChange={(e) => setForm({ ...form, first_name: e.target.value })}
                                    className={floatingInput}
                                />
                                <label htmlFor="first_name" className={floatingLabel}>First Name</label>
                            </div>

                            <div className="relative">
                                <input
                                    id="last_name"
                                    placeholder=" "
                                    value={form.last_name}
                                    onChange={(e) => setForm({ ...form, last_name: e.target.value })}
                                    className={floatingInput}
                                />
                                <label htmlFor="last_name" className={floatingLabel}>Last Name</label>
                            </div>

                            <div className="relative">
                                <input
                                    id="email"
                                    placeholder=" "
                                    value={form.email}
                                    disabled
                                    className={`${floatingInput} text-ink/40 cursor-not-allowed bg-blush/20`}
                                />
                                <label htmlFor="email" className={floatingLabel}>Email</label>
                            </div>

                            <button
                                type="submit"
                                disabled={saving}
                                className="w-full bg-emerald text-ivory px-6 py-3.5 text-xs uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 disabled:opacity-50 rounded-lg"
                            >
                                {saving ? 'Saving…' : 'Save Changes'}
                            </button>
                            {message && (
                                <p className="text-xs text-emerald text-center flex items-center justify-center gap-1.5">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                    {message}
                                </p>
                            )}
                        </form>
                    </section>

                    {/* Saved Addresses */}
                    <section className="bg-white border border-line rounded-2xl p-8 flex flex-col">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-9 h-9 rounded-full bg-blush flex items-center justify-center text-emerald">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11z" />
                                    <circle cx="12" cy="10" r="2.5" />
                                </svg>
                            </div>
                            <h2 className="font-display text-2xl">Saved Addresses</h2>
                        </div>

                        {addresses.length === 0 && !showAddForm && (
                            <div className="text-center py-8 mb-6">
                                <p className="text-ink/40 text-sm">No addresses saved yet.</p>
                            </div>
                        )}

                        <div className="space-y-3 mb-6 flex-1">
                            {addresses.map((addr) => (
                                <div key={addr.id} className="border border-line rounded-xl p-4 hover:border-gold/50 transition-colors">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="text-sm font-medium flex items-center gap-2">
                                                {addr.recipient_first_name} {addr.recipient_last_name}
                                                {addr.label && (
                                                    <span className="text-[10px] bg-blush text-emerald px-2 py-0.5 rounded-full uppercase tracking-widest font-normal">
                                                        {addr.label}
                                                    </span>
                                                )}
                                            </p>
                                            <p className="text-xs text-ink/60 mt-1.5 leading-relaxed">
                                                {addr.address_line}, {addr.city}, {addr.state} - {addr.pincode}
                                            </p>
                                            <p className="text-xs text-ink/50 mt-1">📞 {addr.phone_number}</p>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteAddress(addr.id)}
                                            className="text-[10px] uppercase tracking-widest text-ink/30 hover:text-red-700 shrink-0 ml-3 mt-0.5"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {!showAddForm ? (
                            <button
                                onClick={() => setShowAddForm(true)}
                                className="text-xs uppercase tracking-widest border border-gold text-emerald py-3.5 rounded-lg text-center hover:bg-gold hover:text-ivory transition-colors flex items-center justify-center gap-2"
                            >
                                <span className="text-base leading-none">+</span> Add New Address
                            </button>
                        ) : (
                            <form onSubmit={handleAddAddress} className="space-y-4 border border-line rounded-xl p-5 bg-blush/10">
                                {addressError && <p className="text-red-700 text-xs">{addressError}</p>}

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="relative">
                                        <input
                                            id="rfn" placeholder=" " required
                                            value={newAddress.recipient_first_name}
                                            onChange={(e) => setNewAddress({ ...newAddress, recipient_first_name: e.target.value })}
                                            className={floatingInput}
                                        />
                                        <label htmlFor="rfn" className={floatingLabel}>First Name</label>
                                    </div>
                                    <div className="relative">
                                        <input
                                            id="rln" placeholder=" " required
                                            value={newAddress.recipient_last_name}
                                            onChange={(e) => setNewAddress({ ...newAddress, recipient_last_name: e.target.value })}
                                            className={floatingInput}
                                        />
                                        <label htmlFor="rln" className={floatingLabel}>Last Name</label>
                                    </div>
                                </div>

                                <div className="relative">
                                    <input
                                        id="phone" placeholder=" " required
                                        value={newAddress.phone_number}
                                        onChange={(e) => setNewAddress({ ...newAddress, phone_number: e.target.value })}
                                        className={floatingInput}
                                    />
                                    <label htmlFor="phone" className={floatingLabel}>Phone Number</label>
                                </div>

                                <div className="relative">
                                    <input
                                        id="addr" placeholder=" " required
                                        value={newAddress.address_line}
                                        onChange={(e) => setNewAddress({ ...newAddress, address_line: e.target.value })}
                                        className={floatingInput}
                                    />
                                    <label htmlFor="addr" className={floatingLabel}>Street Address</label>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="relative">
                                        <input
                                            id="city" placeholder=" " required
                                            value={newAddress.city}
                                            onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                                            className={floatingInput}
                                        />
                                        <label htmlFor="city" className={floatingLabel}>Town / City</label>
                                    </div>
                                    <div className="relative">
                                        <input
                                            id="state" placeholder=" " required
                                            value={newAddress.state}
                                            onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                                            className={floatingInput}
                                        />
                                        <label htmlFor="state" className={floatingLabel}>State</label>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="relative">
                                        <input
                                            id="pin" placeholder=" " required
                                            value={newAddress.pincode}
                                            onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                                            className={floatingInput}
                                        />
                                        <label htmlFor="pin" className={floatingLabel}>Pincode</label>
                                    </div>
                                    <div className="relative">
                                        <input
                                            id="label" placeholder=" "
                                            value={newAddress.label}
                                            onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                                            className={floatingInput}
                                        />
                                        <label htmlFor="label" className={floatingLabel}>Label (optional)</label>
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button
                                        type="submit"
                                        className="flex-1 bg-emerald text-ivory py-3 text-xs uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors rounded-lg"
                                    >
                                        Save Address
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setShowAddForm(false); setNewAddress(emptyAddress); }}
                                        className="px-5 text-xs uppercase tracking-widest text-ink/50 hover:text-ink border border-line rounded-lg"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}