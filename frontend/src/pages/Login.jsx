import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(email, password);
            showToast('Login successful 👋');
            navigate('/');
        } catch (err) {
            console.error(err.response?.status, err.response?.data || err.message);
            const status = err.response?.status;
            const msg = status === 401 || status === 400
                ? 'Invalid email or password.'
                : 'Something went wrong. Please try again.';
            setError(msg);
            showToast(msg, 'error');
        }
    };

    return (
        <div className="max-w-md mx-auto px-6 py-24">
            <div className="text-center mb-10">
                <p className="eyebrow mb-3">Welcome Back</p>
                <h1 className="font-display text-4xl">Login</h1>
            </div>
            {error && <p className="text-center text-sm text-red-700 mb-4">{error}</p>}
            <form onSubmit={handleSubmit} className="space-y-5">
                <input
                    type="email" placeholder="Email" value={email} required
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border-b border-line bg-transparent py-3 font-body focus:outline-none focus:border-gold"
                />
                <input
                    type="password" placeholder="Password" value={password} required
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border-b border-line bg-transparent py-3 font-body focus:outline-none focus:border-gold"
                />
                <button type="submit" className="w-full bg-emerald text-ivory px-8 py-3 text-sm tracking-widest uppercase hover:bg-gold hover:text-ink transition-colors duration-300">
                    Login
                </button>
            </form>
            <p className="text-center text-sm mt-6 text-ink/60">
                No account? <Link to="/register" className="thread-link text-gold">Register</Link>
            </p>
        </div>
    );
}