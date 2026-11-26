import { useEffect, useMemo, useState } from "react";
import { ShopContext } from "./ShopContextInstance";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage("pharmaplus_cart", []));
  const [user, setUser] = useState(() => readStorage("pharmaplus_user", null));
  const [orders, setOrders] = useState(() => readStorage("pharmaplus_orders", []));

  useEffect(() => localStorage.setItem("pharmaplus_cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("pharmaplus_user", JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem("pharmaplus_orders", JSON.stringify(orders)), [orders]);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item._id === product._id);
      if (existing) {
        return current.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, quantity) => {
    setCart((current) => quantity <= 0
      ? current.filter((item) => item._id !== id)
      : current.map((item) => item._id === id ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);
  const placeOrder = (order) => setOrders((current) => [order, ...current]);

  const value = useMemo(() => ({
    cart,
    user,
    orders,
    addToCart,
    updateQuantity,
    clearCart,
    placeOrder,
    setUser,
  }), [cart, user, orders]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

