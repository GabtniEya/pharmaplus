function Legal() {
  const sections = [
    ["Livraison", "Les commandes sont préparées sous 24 heures ouvrées. Le délai final dépend de la zone de livraison."],
    ["Retours", "Les produits ouverts ou périssables ne peuvent être retournés. Tout produit défectueux doit être signalé rapidement."],
    ["Confidentialité", "Les données personnelles servent uniquement à traiter les demandes, commandes et l’accompagnement client."],
    ["Conditions générales", "Les prix sont indiqués en dinars tunisiens. La disponibilité et les conseils doivent être confirmés auprès de la pharmacie."],
  ];

  return (
    <main className="simple-page legal-page">
      <section className="section page-hero">
        <span className="eyebrow">Informations légales</span>
        <h1>Informations utiles</h1>
        <p>Consultez nos principales conditions d’utilisation et de service.</p>
      </section>
      <section className="section legal-grid">
        {sections.map(([title, text]) => (
          <article key={title}><h2>{title}</h2><p>{text}</p></article>
        ))}
      </section>
    </main>
  );
}

export default Legal;
