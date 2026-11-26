import { useEffect, useState } from "react";
import axios from "axios";

const emptyProduct = { nameproduct: "", price: "", category: "", description: "", imageUrl: "" };

function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);

  const load = async () => {
    try {
      const response = await axios.get("http://localhost:5000/product");
      setProducts(response.data.products || []);
    } catch {
      setProducts([]);
    }
  };

  useEffect(() => {
    axios.get("http://localhost:5000/product").then((response) => {
      setProducts(response.data.products || []);
    }).catch(() => setProducts([]));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/product/${editingId}`, form);
      } else {
        await axios.post("http://localhost:5000/product/add", form);
      }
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
    await axios.delete(`http://localhost:5000/product/${id}`);
    load();
  };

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
          <h2>Produits enregistrés <span>{products.length}</span></h2>
          {products.map((product) => (
            <article key={product._id}>
              {product.imageUrl ? <img src={product.imageUrl} alt="" /> : <div>💊</div>}
              <div><strong>{product.nameproduct}</strong><span>{product.category} · {Number(product.price).toFixed(3)} TND</span></div>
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
