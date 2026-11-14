import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('admin_access_token');
        if (token) {
            api.get('/accounts/profile/')
                .then((res) => {
                    if (res.data.is_staff) {
                        setUser(res.data);
                    } else {
                        // Logged-in but not staff — reject silently
                        localStorage.removeItem('admin_access_token');
                        localStorage.removeItem('admin_refresh_token');
                    }
                })
                .catch(() => {
                    localStorage.removeItem('admin_access_token');
                    localStorage.removeItem('admin_refresh_token');
                })
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (email, password) => {
        const res = await api.post('/accounts/login/', { email, password });
        const profile = await api.get('/accounts/profile/', {
            headers: { Authorization: `Bearer ${res.data.access}` },
        });

        if (!profile.data.is_staff) {
            throw new Error('This account does not have admin access.');
        }

        localStorage.setItem('admin_access_token', res.data.access);
        localStorage.setItem('admin_refresh_token', res.data.refresh);
        setUser(profile.data);
    };

    const logout = () => {
        localStorage.removeItem('admin_access_token');
        localStorage.removeItem('admin_refresh_token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);