import React, { createContext, useState, useContext, useMemo, useCallback } from 'react';

const CartContext = createContext(null);

/**
 * CartProvider — menyimpan state keranjang belanja & wishlist
 */
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [transactionCount, setTransactionCount] = useState(0);

  // ========== CART ==========

  const addToCart = useCallback((product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const addTransaction = useCallback(() => {
    setTransactionCount((prev) => prev + 1);
  }, []);

  const cartTotal = useMemo(() => {
    return cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  // ========== WISHLIST ==========

  const toggleWishlist = useCallback((product) => {
    setWishlistItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  }, []);

  const isInWishlist = useCallback(
    (productId) => {
      return wishlistItems.some((item) => item.id === productId);
    },
    [wishlistItems]
  );

  const value = useMemo(
    () => ({
      cartItems,
      cartTotal,
      cartCount,
      transactionCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      addTransaction,
      wishlistItems,
      toggleWishlist,
      isInWishlist,
    }),
    [
      cartItems,
      cartTotal,
      cartCount,
      transactionCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      addTransaction,
      wishlistItems,
      toggleWishlist,
      isInWishlist,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/**
 * Hook untuk akses cart context
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart harus digunakan di dalam CartProvider');
  }
  return context;
}
