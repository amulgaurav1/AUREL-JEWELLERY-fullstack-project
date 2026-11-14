import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Users() {
    const { user: currentUser } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [updatingId, setUpdatingId] = useState(null);

    const fetchUsers = () => {
        setLoading(true);
        api.get('/accounts/users/')
            .then((res) => setUsers(res.data.results || res.data))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const toggleStaff = async (u) => {
        if (u.id === currentUser.id) {
            alert("You can't change your own admin access.");
            return;
        }
        setUpdatingId(u.id);
        try {
            await api.patch(`/accounts/users/${u.id}/`, { is_staff: !u.is_staff });
            setUsers((prev) =>
                prev.map((usr) => (usr.id === u.id ? { ...usr, is_staff: !usr.is_staff } : usr))
            );
        } catch {
            alert('Failed to update user.');
        } finally {
            setUpdatingId(null);
        }
    };

    const filtered = users.filter(
        (u) =>
            u.email.toLowerCase().includes(search.toLowerCase()) ||
            u.first_name?.toLowerCase().includes(search.toLowerCase()) ||
            u.last_name?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display text-4xl mb-1">Users</h1>
                    <p className="text-ink/50 text-xl">{users.length} total</p>
                </div>
            </div>

            <input
                type="text"
                placeholder="Search by name or email…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full max-w-sm mb-6 border border-line rounded-md px-4 py-2 text-xl focus:outline-none focus:border-gold"
            />

            <div className="bg-white rounded-lg border border-line overflow-hidden">
                <table className="w-full text-xl">
                    <thead className="bg-blush/40 text-left">
                        <tr>
                            <th className="px-5 py-3 font-medium">Name</th>
                            <th className="px-5 py-3 font-medium">Email</th>
                            <th className="px-5 py-3 font-medium">Role</th>
                            <th className="px-5 py-3 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={4} className="px-5 py-10 text-center text-ink/50">Loading…</td></tr>
                        ) : filtered.length === 0 ? (
                            <tr><td colSpan={4} className="px-5 py-10 text-center text-ink/50">No users found.</td></tr>
                        ) : (
                            filtered.map((u) => (
                                <tr key={u.id} className="border-t border-line hover:bg-blush/10">
                                    <td className="px-5 py-3">{u.first_name} {u.last_name}</td>
                                    <td className="px-5 py-3 text-ink/60">{u.email}</td>
                                    <td className="px-5 py-3">
                                        <span className={`text-xs px-2 py-1 rounded-full ${u.is_staff ? 'bg-gold/20 text-gold' : 'bg-ink/5 text-ink/50'}`}>
                                            {u.is_staff ? 'Staff' : 'Customer'}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3 text-right">
                                        <button
                                            onClick={() => toggleStaff(u)}
                                            disabled={updatingId === u.id || u.id === currentUser.id}
                                            className="text-emerald hover:text-gold text-xs uppercase tracking-widest disabled:opacity-40 disabled:cursor-not-allowed"
                                        >
                                            {updatingId === u.id ? 'Updating…' : u.is_staff ? 'Revoke Staff' : 'Make Staff'}
                                        </button>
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