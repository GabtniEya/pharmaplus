import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { getproducts } from "../redux/productSlice";

const emptyProduct = { nameproduct: "", price: "", category: "", description: "", imageUrl: "" };

function Admin() {
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authForm, setAuthForm] = useState({ email: "", password: "" });
  const [authError, setAuthError] = useState("");
  const [loadError, setLoadError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const load = useCallback(async () => {
    try {
      const response = await axios.get("http://localhost:5000/product", { withCredentials: true });
      setProducts(response.data.products || []);
      setLoadError("");
    } catch (error) {
      setProducts([]);
      setLoadError(error.response?.data?.message || "Impossible de charger les produits.");
    }
  }, []);

  useEffect(() => {
    let active = true;
    axios.get("http://localhost:5000/admin-auth/session", { withCredentials: true })
      .then(() => {
        if (!active) return;
        setAuthenticated(true);
        void load();
      })
      .catch((error) => {
        if (!active) return;
        setAuthenticated(false);
        if (error.response?.status !== 401) {
          setAuthError(error.response?.data?.message || "Impossible de vérifier la connexion admin.");
        }
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });
    return () => { active = false; };
  }, [load]);

  const login = async (event) => {
    event.preventDefault();
    setAuthError("");
    setIsLoggingIn(true);
    try {
      await axios.post("http://localhost:5000/admin-auth/login", authForm, { withCredentials: true });
      setAuthenticated(true);
      setAuthForm({ email: "", password: "" });
      await load();
    } catch (error) {
      setAuthError(error.response?.data?.message || "Connexion impossible. Vérifie le serveur.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const logout = async () => {
    try {
      await axios.post("http://localhost:5000/admin-auth/logout", {}, { withCredentials: true });
      setAuthenticated(false);
      setProducts([]);
      setForm(emptyProduct);
      setEditingId(null);
      setAuthError("");
    } catch (error) {
      setAuthError(error.response?.data?.message || "Impossible de fermer la session admin.");
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/product/${editingId}`, form, { withCredentials: true });
      } else {
        await axios.post("http://localhost:5000/product/add", form, { withCredentials: true });
      }
      dispatch(getproducts());
      setForm(emptyProduct);
      setEditingId(null);
      load();
    } catch {
      window.alert("Impossible d’enregistrer le produit.");
    }
  };

  const edit = (product) => {
    setEditingId(product._id);
    setForm({ nameproduct: product.nameproduct || "", price: product.price || "", category: product.category || "", description: product.description || "", imageUrl: product.imageUrl || "" });
  };

  const remove = async (id) => {
    if (!window.confirm("Supprimer ce produit ?")) return;
    await axios.delete(`http://localhost:5000/product/${id}`, { withCredentials: true });
    dispatch(getproducts());
    load();
  };

  if (checkingAuth) {
    return (
      <main className="simple-page auth-page">
        <section className="auth-card" role="status">Vérification de la session administrateur…</section>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="simple-page auth-page">
        <section className="auth-card">
          <span className="eyebrow">Administration sécurisée</span>
          <h1>Connexion admin</h1>
          <p>Connecte-toi pour accéder au panneau d’administration.</p>
          <form className="auth-form" onSubmit={login}>
            <label>
              Email administrateur
              <input
                type="email"
                autoComplete="username"
                required
                value={authForm.email}
                onChange={(event) => setAuthForm({ ...authForm, email: event.target.value })}
              />
            </label>
            <label>
              Mot de passe
              <input
                type="password"
                autoComplete="current-password"
                required
                value={authForm.password}
                onChange={(event) => setAuthForm({ ...authForm, password: event.target.value })}
              />
            </label>
            {authError && <p className="form-error" role="alert">{authError}</p>}
            <button className="primary-button" type="submit" disabled={isLoggingIn}>
              {isLoggingIn ? "Connexion…" : "Se connecter"}
            </button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="simple-page admin-page">
      <section className="section admin-layout">
        <div className="admin-form">
          <span className="eyebrow">Administration</span>
          <h1>{editingId ? "Modifier un produit" : "Ajouter un produit"}</h1>
          <form onSubmit={submit}>
            <label>Nom<input required value={form.nameproduct} onChange={(event) => setForm({ ...form, nameproduct: event.target.value })} /></label>
            <label>Prix TND<input required type="number" step="0.001" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} /></label>
            <label>Catégorie<input required value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} /></label>
            <label>Image / URL<input value={form.imageUrl} onChange={(event) => setForm({ ...form, imageUrl: event.target.value })} /></label>
            <label>Description<textarea rows="4" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
            <button className="primary-button" type="submit">{editingId ? "Mettre à jour" : "Ajouter"}</button>
            {editingId && <button className="text-button" type="button" onClick={() => { setEditingId(null); setForm(emptyProduct); }}>Annuler</button>}
          </form>
        </div>
        <div className="admin-products">
          <div className="admin-products-heading">
            <h2>Produits enregistrés <span>{products.length}</span></h2>
            <button className="text-button" type="button" onClick={logout}>Se déconnecter</button>
          </div>
          {loadError && <p className="form-error" role="alert">{loadError}</p>}
          {products.map((product) => (
            <article key={product._id}>
              {product.imageUrl
                ? <img src={product.imageUrl} alt="" />
                : <div className="admin-product-placeholder">💊</div>}
              <div className="admin-product-info">
                <strong>{product.nameproduct}</strong>
                <span>{product.category} · {Number(product.price).toFixed(3)} TND</span>
              </div>
              <button type="button" onClick={() => edit(product)}>Modifier</button>
              <button type="button" className="danger-button" onClick={() => remove(product._id)}>Supprimer</button>
            </article>
          ))}
          {products.length === 0 && <p className="admin-empty">Aucun produit enregistré dans MongoDB.</p>}
        </div>
      </section>
    </main>
  );
}

export default Admin;
