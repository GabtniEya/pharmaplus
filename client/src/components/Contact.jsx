import { useState } from 'react'

function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = async (event) => {
    event.preventDefault();
    setSent(false);
    setError("");
    try {
      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Serveur indisponible");
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setError("Votre message n’a pas pu être envoyé. Vérifiez que le serveur est démarré.");
    }
  };

  return (
    <main className="simple-page">
      <section className="section contact-layout">
        <div>
          <span className="eyebrow">Contact</span>
          <h1>Comment pouvons-nous vous aider&nbsp;?</h1>
          <p>Notre équipe vous accompagne pour vos questions de santé, vos commandes et vos conseils produits.</p>
          <div className="contact-details">
            <article><span>☎</span><div><strong>Téléphone</strong><p>+216 12 345 678</p></div></article>
            <article><span>✉</span><div><strong>Email</strong><p>contact@pharmaplus.tn</p></div></article>
            <article><span>◷</span><div><strong>Horaires</strong><p>Lun–Sam : 8h30–20h</p></div></article>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="contact-form-heading">
            <span className="eyebrow">Nous écrire</span>
            <h2>Envoyez-nous un message</h2>
          </div>
          {sent && <div className="form-success" role="status">✓ Votre message a bien été envoyé.</div>}
          {error && <div className="form-error" role="alert">{error}</div>}
          <label>Nom<input required type="text" placeholder="Votre nom" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })}/></label>
          <label>Email<input required type="email" placeholder="vous@exemple.fr" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })}/></label>
          <label>Message<textarea required rows="5" placeholder="Votre demande" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })}/></label>
          <button className="primary-button" type="submit">Envoyer le message</button>
        </form>
      </section>
    </main>
  )
}

export default Contact