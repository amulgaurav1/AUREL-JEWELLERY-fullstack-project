import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
    { to: '/', label: 'Dashboard', icon: '◈' },
    { to: '/categories', label: 'Categories', icon: '▤' },
    { to: '/collections', label: 'Collections', icon: '◐' },
    { to: '/products', label: 'Products', icon: '◇' },
    { to: '/orders', label: 'Orders', icon: '⊞' },
    { to: '/users', label: 'Users', icon: '◍' },

    { to: '/blog', label: 'Blog', icon: '✎' },
    { to: '/comments', label: 'Blog Review', icon: '◍' },

];

export default function Sidebar() {
    const { user, logout } = useAuth();

    return (
        <aside className="w-80 bg-gray-900 text-white min-h-screen flex flex-col shrink-0">
            <div className="px-15 py-4 border-b border-gold/20 text-[#C9A24D]">
                <p className="text-yellow  uppercase tracking-widest mb-1">Aurelle Jewelry</p>
                <h1 className="font-display px-4 text-4xl">Admin</h1>
            </div>

            <nav className="flex-1 px-3 py-6 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-md text-2xl transition-colors ${isActive ? 'bg-[#C9A24D] text-ink' : 'text-white hover:bg-[#C9A24D] hover:text-black'
                            }`
                        }
                    >
                        <span>{item.icon}</span>
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div className="px-6 py-6 border-t border-gold/20">
                <p className="text-xl  text-ivory/50 mb-2">{user?.email}</p>
                <button
                    onClick={logout}
                    className="text-xs uppercase tracking-widest  text-gold hover:text-ivory transition-colors"
                >
                    Logout
                </button>
            </div>
        </aside>
    );
}