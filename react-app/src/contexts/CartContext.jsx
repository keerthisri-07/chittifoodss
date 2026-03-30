import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('chittiCart')) || []; } catch { return []; }
  });

  const persist = (next) => { setItems(next); localStorage.setItem('chittiCart', JSON.stringify(next)); };

  const addToCart = (food) => {
    const cart = [...items];
    const existing = cart.find(i => i.id === food.id);
    if (existing) existing.quantity += 1;
    else cart.push({ ...food, quantity: 1 });
    persist(cart);
  };

  const updateQuantity = (id, delta) => {
    const cart = items.map(i => i.id === id ? { ...i, quantity: i.quantity + delta } : i).filter(i => i.quantity > 0);
    persist(cart);
  };

  const removeItem = (id) => { persist(items.filter(i => i.id !== id)); };
  const clearCart = () => persist([]);
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return <CartContext.Provider value={{ items, addToCart, updateQuantity, removeItem, clearCart, count, subtotal }}>{children}</CartContext.Provider>;
}
