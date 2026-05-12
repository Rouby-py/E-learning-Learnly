import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import apiClient from '../api/client';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated, isAuthLoading } = useAuth();
  const [cartCount, setCartCount] = useState(0);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCartCount(0);
      return;
    }

    try {
      const { data } = await apiClient.get('/cart');
      setCartCount(data?.totals?.itemCount || 0);
    } catch (_error) {
      setCartCount(0);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthLoading) {
      refreshCart();
    }
  }, [isAuthLoading, refreshCart]);

  const addToCart = useCallback(async (courseId, quantity = 1) => {
    const { data } = await apiClient.post('/cart/items', { courseId, quantity });
    setCartCount(data?.totals?.itemCount || 0);
    return data;
  }, []);

  const value = useMemo(
    () => ({
      cartCount,
      refreshCart,
      addToCart
    }),
    [cartCount, refreshCart, addToCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside CartProvider.');
  }
  return context;
}
