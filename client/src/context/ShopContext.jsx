import { useCallback, useEffect, useMemo, useState } from "react";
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
  const [ordersByUser, setOrdersByUser] = useState(() => {
    const stored = readStorage("pharmaplus_orders_by_user", {});
    return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
  });
  const [likedProducts, setLikedProducts] = useState(() => {
    const stored = readStorage("pharmaplus_likes", []);
    return Array.isArray(stored) ? stored : [];
  });
  const emailKey = String(user?.email || "").trim().toLowerCase();
  const orderKey = emailKey
    ? `email:${emailKey}`
    : user?._id ? `user:${user._id}` : "guest";
  const legacyOrderKey = emailKey && user?._id ? `user:${user._id}` : null;
  const orders = useMemo(
    () => Array.isArray(ordersByUser[orderKey])
      ? ordersByUser[orderKey]
      : legacyOrderKey && Array.isArray(ordersByUser[legacyOrderKey])
        ? ordersByUser[legacyOrderKey]
        : [],
    [ordersByUser, orderKey, legacyOrderKey],
  );

  useEffect(() => localStorage.setItem("pharmaplus_cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("pharmaplus_user", JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem("pharmaplus_orders_by_user", JSON.stringify(ordersByUser)), [ordersByUser]);
  useEffect(() => localStorage.setItem("pharmaplus_likes", JSON.stringify(likedProducts)), [likedProducts]);
  useEffect(() => {
    const syncOrders = (event) => {
      if (event.key !== "pharmaplus_orders_by_user") return;
      try {
        const stored = event.newValue ? JSON.parse(event.newValue) : {};
        if (stored && typeof stored === "object" && !Array.isArray(stored)) {
          setOrdersByUser(stored);
        }
      } catch (error) {
        console.error("Could not sync order history from another tab:", error);
      }
    };
    window.addEventListener("storage", syncOrders);
    return () => window.removeEventListener("storage", syncOrders);
  }, []);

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
  const placeOrder = useCallback((order) => setOrdersByUser((current) => {
    const existingOrders = Array.isArray(current[orderKey])
      ? current[orderKey]
      : legacyOrderKey && Array.isArray(current[legacyOrderKey])
        ? current[legacyOrderKey]
        : [];
    return {
      ...current,
      [orderKey]: [order, ...existingOrders],
    };
  }), [orderKey, legacyOrderKey]);
  const toggleLike = (productId) => setLikedProducts((current) => current.includes(productId)
    ? current.filter((id) => id !== productId)
    : [...current, productId]);

  const value = useMemo(() => ({
    cart,
    user,
    orders,
    likedProducts,
    addToCart,
    updateQuantity,
    clearCart,
    placeOrder,
    toggleLike,
    setUser,
  }), [cart, user, orders, likedProducts, placeOrder]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

