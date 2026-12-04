import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "../context/useShop";

function CartDialog({ onClose }) {
  const navigate = useNavigate();
  const { cart, updateQuantity, clearCart, placeOrder, user } = useShop();
  const [step, setStep] = useState("cart");
  const [success, setSuccess] = useState("");
  const [orderSyncError, setOrderSyncError] = useState("");
  const [form, setForm] = useState({
    email: user?.email || "",
    phone: "",
    address: "",
    payment: "À la livraison",
  });

  const total = cart.reduce((sum, item) => sum + Number(item.price || 0) * item.quantity, 0);

  const submitOrder = async (event) => {
    event.preventDefault();
    const order = {
      id: `PP-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      date: new Date().toISOString(),
      customer: form,
      items: cart,
      total,
      status: "Confirmée",
    };

    placeOrder(order);
    clearCart();
    setSuccess(order.id);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch("http://localhost:5000/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`Order API returned ${response.status}`);
    } catch (error) {
      console.error("Order could not be synchronized with the server:", error);
      setOrderSyncError("La commande est conservée sur cet appareil, mais n’a pas pu être sauvegardée sur le serveur.");
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="cart-dialog" role="dialog" aria-modal="true" aria-label="Panier">
        <div className="dialog-header">
          <div><span className="eyebrow">Votre sélection</span><h2>{step === "checkout" ? "Finaliser la commande" : "Mon panier"}</h2></div>
          <button type="button" className="dialog-close" onClick={onClose} aria-label="Fermer">×</button>
        </div>

        {success ? (
          <div className="order-success">
            <div>✓</div>
            <h3>Commande confirmée</h3>
            <p>Votre commande <strong>{success}</strong> a bien été enregistrée.</p>
            {orderSyncError && <p className="form-error" role="alert">{orderSyncError}</p>}
            <button className="primary-button" type="button" onClick={() => { onClose(); navigate("/account"); }}>Voir mes commandes</button>
            <button className="text-button" type="button" onClick={onClose}>Continuer mes achats</button>
          </div>
        ) : step === "cart" ? (
          <>
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-state"><span>🛒</span><h3>Votre panier est vide</h3><p>Ajoutez vos produits de santé préférés.</p></div>
              ) : cart.map((item) => (
                <article className="cart-item" key={item._id}>
                  {item.imageUrl ? <img src={item.imageUrl} alt="" /> : <div className="cart-emoji">{item.icon || "💊"}</div>}
                  <div className="cart-item-info">
                    <strong>{item.nameproduct}</strong>
                    <span>{Number(item.price).toFixed(3)} TND</span>
                    <div className="quantity-control">
                      <button type="button" onClick={() => updateQuantity(item._id, item.quantity - 1)} aria-label="Diminuer">−</button>
                      <b>{item.quantity}</b>
                      <button type="button" onClick={() => updateQuantity(item._id, item.quantity + 1)} aria-label="Augmenter">+</button>
                    </div>
                  </div>
                  <strong>{(Number(item.price) * item.quantity).toFixed(3)} TND</strong>
                </article>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="cart-summary">
                <div><span>Sous-total</span><strong>{total.toFixed(3)} TND</strong></div>
                <button className="primary-button" type="button" onClick={() => setStep("checkout")}>Commander</button>
              </div>
            )}
          </>
        ) : (
          <form className="checkout-form" onSubmit={submitOrder}>
            <label>Email<input required type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
            <label>Téléphone<input required type="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></label>
            <label>Adresse de livraison<textarea required rows="3" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} /></label>
            <label>Paiement<select value={form.payment} onChange={(event) => setForm({ ...form, payment: event.target.value })}><option>À la livraison</option><option>Carte bancaire</option></select></label>
            <div className="checkout-total"><span>Total à régler</span><strong>{total.toFixed(3)} TND</strong></div>
            <button className="primary-button" type="submit">Confirmer la commande</button>
            <button className="text-button" type="button" onClick={() => setStep("cart")}>Retour au panier</button>
          </form>
        )}
      </aside>
    </div>
  );
}

export default CartDialog;
