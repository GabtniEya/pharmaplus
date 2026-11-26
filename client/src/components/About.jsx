
function About() {
  return (
    <main className="simple-page">
      <section className="section page-hero">
        <span className="eyebrow">À propos</span>
        <h1>Une pharmacie proche de vous</h1>
        <p>PharmaPlus accompagne vos besoins de santé avec des conseils professionnels, des produits soigneusement sélectionnés et un service humain.</p>
      </section>
      <section className="section values-grid">
        <article><span>01</span><h2>Conseil professionnel</h2><p>Une équipe disponible pour vous orienter vers les solutions adaptées.</p></article>
        <article><span>02</span><h2>Produits fiables</h2><p>Une sélection de marques reconnues et de produits de qualité.</p></article>
        <article><span>03</span><h2>Service attentionné</h2><p>Une expérience simple, accessible et centrée sur votre bien-être.</p></article>
      </section>
    </main>
  )
}

export default About