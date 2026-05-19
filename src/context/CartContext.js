// src/context/CartContext.js
import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [showCheckout, setShowCheckout] = useState(false);

  // ✅ Add to cart with unique ID and prevent duplicates
  const addToCart = (item) => {
    const isAlreadyInCart = cartItems.some((cartItem) => cartItem.id === item.id);
    if (!isAlreadyInCart) {
      const itemWithId = { ...item, id: item.id || Date.now() }; // Add ID if not already
      setCartItems((prevItems) => [...prevItems, itemWithId]);
    } else {
      alert("This apartment is already in your cart.");
    }
  };

  // ✅ Remove item by ID
  const removeFromCart = (itemId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };

  // ✅ Clear all items from cart
  const clearCart = () => {
    setCartItems([]);
  };

  // ✅ Sync to localStorage
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart, // 🆕 exposed clearCart function
        showCheckout,
        setShowCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
