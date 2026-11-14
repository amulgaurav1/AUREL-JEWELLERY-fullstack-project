import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
    const [form, setForm] = useState({ first_name: '', last_name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await api.post('/accounts/register/', form);
            navigate('/login');
        } catch {
            setError('Registration failed. Please check your details.');
        }
    };

    return (
        <div className="max-w-md mx-auto px-6 py-24">
            <div className="text-center mb-10">
                <p className="eyebrow mb-3">Join Us</p>
                <h1 className="font-display text-4xl">Create Account</h1>
            </div>
            {error && <p className="text-center text-sm text-red-700 mb-4">{error}</p>}
            <form onSubmit={handleSubmit} className="space-y-5">
                <input name="first_name" placeholder="First Name" required onChange={handleChange}
                    className="w-full border-b border-line bg-transparent py-3 focus:outline-none focus:border-gold" />
                <input name="last_name" placeholder="Last Name" required onChange={handleChange}
                    className="w-full border-b border-line bg-transparent py-3 focus:outline-none focus:border-gold" />
                <input name="email" type="email" placeholder="Email" required onChange={handleChange}
                    className="w-full border-b border-line bg-transparent py-3 focus:outline-none focus:border-gold" />
                <input name="password" type="password" placeholder="Password" required onChange={handleChange}
                    className="w-full border-b border-line bg-transparent py-3 focus:outline-none focus:border-gold" />
                <button type="submit" className="w-full bg-emerald text-ivory px-8 py-3 text-sm tracking-widest uppercase hover:bg-gold hover:text-ink transition-colors duration-300">
                    Register
                </button>
            </form>
            <p className="text-center text-sm mt-6 text-ink/60">
                Already have an account? <Link to="/login" className="thread-link text-gold">Login</Link>
            </p>
        </div>
    );
}