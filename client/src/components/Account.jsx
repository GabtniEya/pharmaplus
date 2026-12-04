import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useShop } from "../context/useShop";

function Account() {
  const { user, setUser, orders } = useShop();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [formError, setFormError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setFormError("");
    try {
      const endpoint = mode === "login" ? "/user/login" : "/user/register";
      const payload = mode === "login"
        ? { email: form.email, password: form.password }
        : form;
      const response = await axios.post(`http://localhost:5000${endpoint}`, payload);
      setUser(response.data.user);
    } catch (error) {
      setFormError(error.response?.data?.message || "Impossible de traiter la demande. Vérifie que le serveur est démarré.");
    }
  };

  if (user) {
    return (
      <main className="simple-page account-page">
        <section className="section account-layout">
          <aside className="account-sidebar">
            <div className="account-avatar">{user.name.charAt(0).toUpperCase()}</div>
            <h1>{user.name}</h1>
            <p>{user.email}</p>
            <button className="secondary-button" type="button" onClick={() => setUser(null)}>Se déconnecter</button>
            <p><Link className="admin-login-link" to="/admin">Connexion administrateur</Link></p>
          </aside>
          <div className="account-content">
            <span className="eyebrow">Mon espace</span>
            <h2>Mes commandes</h2>
            {orders.length === 0 ? (
              <div className="empty-account"><span>📦</span><h3>Aucune commande</h3><p>Vos prochaines commandes apparaîtront ici.</p></div>
            ) : (
              <div className="order-list">
                {orders.map((order) => (
                  <article className="order-card" key={order.id}>
                    <div><span>Commande</span><strong>{order.id}</strong></div>
                    <div><span>Date</span><strong>{new Date(order.date).toLocaleDateString("fr-FR")}</strong></div>
                    <div><span>Statut</span><b>{order.status}</b></div>
                    <strong>{Number(order.total).toFixed(3)} TND</strong>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="simple-page auth-page">
      <section className="auth-card">
        <span className="eyebrow">Espace personnel</span>
        <h1>{mode === "login" ? "Bon retour" : "Créer mon compte"}</h1>
        <div className="auth-tabs">
          <button type="button" className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>Connexion</button>
          <button type="button" className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}>Inscription</button>
        </div>
        <form className="auth-form" onSubmit={submit}>
          {mode === "register" && <label>Nom complet<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>}
          <label>Email<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
          <label>Mot de passe<input required type="password" minLength="8" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></label>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <button className="primary-button" type="submit">{mode === "login" ? "Se connecter" : "Créer mon compte"}</button>
        </form>
        <p><Link className="admin-login-link" to="/admin">Connexion administrateur</Link></p>
      </section>
    </main>
  );
}

export default Account;
