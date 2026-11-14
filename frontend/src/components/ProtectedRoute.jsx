import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) return <p className="py-32 text-center text-gold text-sm tracking-widest uppercase">Loading…</p>;
    if (!user) return <Navigate to="/login" />;
    return children;
}