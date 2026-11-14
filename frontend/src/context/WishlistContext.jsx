import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
    const { user } = useAuth();
    const [count, setCount] = useState(0);

    const refreshWishlist = useCallback(async () => {
        if (!user) {
            setCount(0);
            return;
        }
        try {
            const res = await api.get('/wishlist/');
            const data = res.data;
            // works with both paginated ({count, results}) and plain array responses
            setCount(Array.isArray(data) ? data.length : (data.count ?? data.results?.length ?? 0));
        } catch {
            setCount(0);
        }
    }, [user]);

    useEffect(() => {
        refreshWishlist();
    }, [refreshWishlist]);

    return (
        <WishlistContext.Provider value={{ count, refreshWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
}

export const useWishlist = () => useContext(WishlistContext);