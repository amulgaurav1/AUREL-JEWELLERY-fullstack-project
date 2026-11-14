import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            navigate('/');
            showToast('Login successful 👋');

        } catch (err) {
            setError(err.message || 'Invalid credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-emerald">
            <div className="bg-ivory w-full max-w-sm p-10 rounded-lg shadow-xl">
                <div className="text-center mb-8">
                    <p className="text-gold text-xs uppercase tracking-widest mb-2">Aurelle Jewelry</p>
                    <h1 className="font-display text-3xl">Admin Panel</h1>
                </div>
                {error && <p className="text-red-700 text-sm text-center mb-4">{error}</p>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-xs uppercase tracking-widest text-ink/50">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full border-b border-line bg-transparent py-2 mt-1 focus:outline-none focus:border-gold"
                        />
                    </div>
                    <div>
                        <label className="text-xs uppercase tracking-widest text-ink/50">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full border-b border-line bg-transparent py-2 mt-1 focus:outline-none focus:border-gold"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-emerald text-ivory py-3 text-sm uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 disabled:opacity-50"
                    >
                        {loading ? 'Signing in…' : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    );
}