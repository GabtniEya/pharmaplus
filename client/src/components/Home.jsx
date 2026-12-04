import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useShop } from "../context/useShop";

function ProductPhoto({ product }) {
  const [imageError, setImageError] = useState(false);

  if (!product.imageUrl || imageError) {
    return <div className="product-icon" aria-label={product.nameproduct}>{product.icon || "💊"}</div>;
  }

  return (
    <div className="product-image-wrap" data-category={product.category}>
      <img
        className="product-image"
        src={product.imageUrl}
        alt={product.nameproduct}
        loading="lazy"
        onError={() => setImageError(true)}
      />
      {product.imageSource && (
        <a
          className="photo-credit"
          href={product.imageSource}
          target="_blank"
          rel="noreferrer"
        >
          Photo : {product.imageAttribution || "Open Beauty Facts"} · {product.imageLicense || "CC BY-SA"}
        </a>
      )}
    </div>
  );
}

function Home() {
  const products=useSelector((state) => state.product.productlist);
  const { addToCart, likedProducts, toggleLike } = useShop();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tous");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState("");
  const [heroSlide, setHeroSlide] = useState(0);

  const heroSlides = [
    { image: "/images/hero-pharmacy.jpg", alt: "Intérieur moderne de pharmacie" },
    { image: "/images/sunscreen.jpg", alt: "Produits de protection solaire" },
    { image: "/images/thermometer.jpg", alt: "Matériel médical professionnel" },
  ];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [heroSlides.length]);

  const demoProducts = [
    { _id: "1", nameproduct: "La Roche-Posay Anthelios SPF 50+", price: 58.000, category: "Protection solaire", icon: "☀️", description: "Texture légère, protection UVA/UVB très haute et fini invisible pour une exposition quotidienne.", imageUrl: "/images/sunscreen.jpg", imageSource: "https://www.pexels.com/photo/cosmetic-tube-on-sand-near-water-16378485/", imageAttribution: "mearlywan", imageLicense: "Licence Pexels" },
    { _id: "2", nameproduct: "Bioderma Sensibio H2O", price: 32.000, category: "Soin visage", icon: "🧴", description: "Nettoie doucement les impuretés et démaquille les peaux sensibles sans rinçage.", imageUrl: "/images/micellar-water.jpg", imageSource: "https://unsplash.com/license", imageAttribution: "Unsplash", imageLicense: "Licence Unsplash" },
    { _id: "3", nameproduct: "Avène Eau Thermale", price: 24.000, category: "Soin visage", icon: "💧", description: "Apaise immédiatement les sensations d’inconfort grâce à une eau thermale fraîche.", imageUrl: "/images/thermal-water.jpg", imageSource: "https://unsplash.com/license", imageAttribution: "Unsplash", imageLicense: "Licence Unsplash" },
    { _id: "4", nameproduct: "Mustela Hydra Bébé Lotion 500 ml", price: 39.000, category: "Bébé", icon: "🍼", description: "Hydrate durablement la peau délicate des nourrissons et facilite le soin quotidien.", imageUrl: "/images/baby-care.jpg", imageSource: "https://unsplash.com/license", imageAttribution: "Unsplash", imageLicense: "Licence Unsplash" },
    { _id: "5", nameproduct: "Uriage Bariésun SPF 50+", price: 49.000, category: "Protection solaire", icon: "🌤️", description: "Protection solaire haute résistance pensée pour protéger efficacement toute la famille.", imageUrl: "/images/sun-care.jpg", imageSource: "https://unsplash.com/license", imageAttribution: "Unsplash", imageLicense: "Licence Unsplash" },
    { _id: "6", nameproduct: "Thermomètre électronique", price: 18.000, category: "Matériel médical", icon: "🌡️", description: "Mesure rapide et précise, avec affichage lisible pour un suivi facile à domicile.", imageUrl: "/images/thermometer.jpg", imageSource: "https://unsplash.com/license", imageAttribution: "Unsplash", imageLicense: "Licence Unsplash" },
    { _id: "7", nameproduct: "Complexe Vitamines & Minéraux", price: 28.500, category: "Compléments", icon: "💊", description: "Associe vitamines essentielles et oligoéléments pour soutenir l’équilibre quotidien.", imageUrl: "/images/vitamins.jpg", imageSource: "https://unsplash.com/license", imageAttribution: "Unsplash", imageLicense: "Licence Unsplash" },
    { _id: "8", nameproduct: "Paracétamol 500 mg", price: 4.800, category: "Médicaments", icon: "💊", description: "Soulage les douleurs légères à modérées et aide à faire baisser la fièvre.", imageUrl: "/images/medicine.jpg", imageSource: "https://unsplash.com/license", imageAttribution: "Unsplash", imageLicense: "Licence Unsplash" },
    { _id: "9", nameproduct: "Crème hydratante visage", price: 36.000, category: "Soin visage", icon: "🧴", description: "Nourrit la peau, limite les sensations de tiraillement et renforce le confort cutané.", imageUrl: "/images/cream.jpg", imageSource: "https://unsplash.com/license", imageAttribution: "Unsplash", imageLicense: "Licence Unsplash" },
    { _id: "10", nameproduct: "Shampooing doux", price: 21.500, category: "Hygiène", icon: "🧴", description: "Nettoie en douceur les cheveux sensibles tout en préservant leur souplesse naturelle.", imageUrl: "/images/shampoo.jpg", imageSource: "https://unsplash.com/license", imageAttribution: "Unsplash", imageLicense: "Licence Unsplash" },
    { _id: "11", nameproduct: "Trousse de premiers secours", price: 42.000, category: "Matériel médical", icon: "🩹", description: "Réunit les essentiels pratiques pour répondre rapidement aux petits accidents.", imageUrl: "/images/first-aid.jpg", imageSource: "https://unsplash.com/license", imageAttribution: "Unsplash", imageLicense: "Licence Unsplash" },
    { _id: "12", nameproduct: "Masques chirurgicaux", price: 12.000, category: "Hygiène", icon: "😷", description: "Masques jetables confortables pour une protection quotidienne simple et pratique.", imageUrl: "/images/mask.jpg", imageSource: "https://unsplash.com/license", imageAttribution: "Unsplash", imageLicense: "Licence Unsplash" },
  ];
  const productsWithImages = (products || []).filter((product) => product.imageUrl);
  const hiddenProductCount = (products || []).length - productsWithImages.length;
  const catalogSource = productsWithImages.length ? productsWithImages : demoProducts;
  const catalog = catalogSource.filter((product, index, list) =>
    list.findIndex((item) => (item.nameproduct || item._id) === (product.nameproduct || product._id)) === index
  );
  const categories = ["Tous", ...new Set(catalog.map((item) => item.category || "Santé"))];
  const invalidPriceRange = minPrice !== "" && maxPrice !== "" && Number(minPrice) > Number(maxPrice);
  const visibleProducts = catalog.filter((item) => {
    const matchesCategory = category === "Tous" || (item.category || "Santé") === category;
    const matchesQuery = (item.nameproduct || "").toLowerCase().includes(query.toLowerCase());
    const price = Number(item.price || 0);
    const matchesMinPrice = minPrice === "" || price >= Number(minPrice);
    const matchesMaxPrice = maxPrice === "" || price <= Number(maxPrice);
    return !invalidPriceRange && matchesCategory && matchesQuery && matchesMinPrice && matchesMaxPrice;
  });

  const handleAdd = (product) => {
    addToCart(product);
    setToast(`${product.nameproduct} ajouté au panier`);
    window.setTimeout(() => setToast(""), 2200);
  };

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-copy">
            <span className="eyebrow">Votre santé, notre priorité</span>
            <h1>Bien-être et santé,<br/><span>à portée de main.</span></h1>
            <p>Découvrez une sélection de médicaments, soins et conseils adaptés à vos besoins quotidiens.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#catalogue">Voir les produits</a>
              <Link className="secondary-button" to="/contact">Parler à un pharmacien</Link>
            </div>
            <div className="trust-row">
              <div><strong>4.9/5</strong><span>Avis clients</span></div>
              <div><strong>7j/7</strong><span>Conseils santé</span></div>
              <div><strong>24h</strong><span>Livraison rapide</span></div>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-photo-card">
              {heroSlides.map((slide, index) => (
                <img
                  key={slide.image}
                  className={heroSlide === index ? "active" : ""}
                  src={slide.image}
                  alt={slide.alt}
                />
              ))}
            </div>
            <div className="hero-carousel-controls" aria-label="Sélection de l’image">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  className={heroSlide === index ? "active" : ""}
                  onClick={() => setHeroSlide(index)}
                  aria-label={`Afficher l’image ${index + 1}`}
                />
              ))}
            </div>
            <div className="hero-badge hero-badge-top">
              <span>✓</span>
              <div><strong>Produits authentiques</strong><small>Sélection contrôlée</small></div>
            </div>
            <div className="hero-badge hero-badge-bottom">
              <span>♥</span>
              <div><strong>Conseil personnalisé</strong><small>À votre écoute</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="catalogue section" id="catalogue">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Parapharmacie</span>
            <h2>Produits de santé &amp; bien-être</h2>
          </div>
          <input className="search-field" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un produit..." aria-label="Rechercher un produit"/>
        </div>
        <div className="price-filter-row">
          <strong>Filtrer par prix (TND)</strong>
          <label>
            <span>Minimum</span>
            <input type="number" min="0" step="0.001" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Sans minimum" aria-label="Prix minimum" aria-invalid={invalidPriceRange}/>
          </label>
          <label>
            <span>Maximum</span>
            <input type="number" min="0" step="0.001" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Sans maximum" aria-label="Prix maximum" aria-invalid={invalidPriceRange}/>
          </label>
          {(minPrice !== "" || maxPrice !== "") && (
            <button className="price-reset" type="button" onClick={() => { setMinPrice(""); setMaxPrice(""); }}>
              Réinitialiser
            </button>
          )}
        </div>
        {invalidPriceRange && <p className="price-filter-error" role="alert">Le prix minimum doit être inférieur ou égal au prix maximum.</p>}
        
        {hiddenProductCount > 0 && (
          <p className="catalog-notice" role="status">
            {productsWithImages.length
              ? `${hiddenProductCount} produit(s) sans photo sont masqués. Ajoutez une image et sa source à chaque fiche pour les afficher.`
              : "Les produits enregistrés dans la base n’ont pas de photo. Le catalogue illustré est affiché à la place ; ajoutez imageUrl et imageSource à vos fiches pour les publier."}
          </p>
        )}
        <div className="category-row">
          {categories.map((item) => (
            <button key={item} className={category === item ? "category active" : "category"} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <div className="product-grid">
          {visibleProducts.map((product) => {
            const productId = String(product._id || product.nameproduct);
            const isLiked = likedProducts.includes(productId);
            return (
              <article className="product-card" key={product._id || product.nameproduct}>
                <button
                  className={isLiked ? "like-button liked" : "like-button"}
                  type="button"
                  onClick={() => toggleLike(productId)}
                  aria-label={isLiked ? `Retirer ${product.nameproduct} des favoris` : `Ajouter ${product.nameproduct} aux favoris`}
                  aria-pressed={isLiked}
                >
                  {isLiked ? "♥" : "♡"}
                </button>
                <ProductPhoto product={product}/>
                <span className="product-category">{product.category || "Santé"}</span>
                <h3>{product.nameproduct}</h3>
                <p>{product.description || "Produit pharmaceutique de qualité."}</p>
                <div className="product-footer">
                  <strong>{Number(product.price || 0).toFixed(3)} TND</strong>
                  <div className="product-actions">
                    <button className="detail-button" type="button" onClick={() => setSelectedProduct(product)} aria-label={`Voir ${product.nameproduct}`}>Voir</button>
                    <button type="button" onClick={() => handleAdd(product)} aria-label={`Ajouter ${product.nameproduct} au panier`}>+</button>
                  </div>
                </div>
              </article>
            );
          })}
          {visibleProducts.length === 0 && !invalidPriceRange && <p className="no-products">Aucun produit ne correspond à ces filtres.</p>}
        </div>
      </section>

      <section className="advice section">
        <div className="advice-card">
          <div><span className="eyebrow">Besoin d’un conseil ?</span><h2>Notre équipe est à votre écoute</h2></div>
          <Link to="/contact" className="primary-button">Nous contacter</Link>
        </div>
      </section>
      {toast && <div className="toast-notice" role="status">✓ {toast}</div>}
      {selectedProduct && (
        <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setSelectedProduct(null)}>
          <article className="product-dialog" role="dialog" aria-modal="true" aria-label={selectedProduct.nameproduct}>
            <button type="button" className="dialog-close product-dialog-close" onClick={() => setSelectedProduct(null)} aria-label="Fermer">×</button>
            <div className="product-dialog-image">
              {selectedProduct.imageUrl
                ? <img src={selectedProduct.imageUrl} alt={selectedProduct.nameproduct} />
                : <span>{selectedProduct.icon || "💊"}</span>}
            </div>
            <div className="product-dialog-content">
              <span className="product-category">{selectedProduct.category || "Santé"}</span>
              <h2>{selectedProduct.nameproduct}</h2>
              <p>{selectedProduct.description || "Produit pharmaceutique de qualité."}</p>
              <ul className="product-benefits">
                <li>✓ Disponible en pharmacie</li>
                <li>✓ Produit sélectionné</li>
                <li>✓ Livraison disponible sous 24h</li>
              </ul>
              <div className="product-dialog-footer">
                <strong>{Number(selectedProduct.price || 0).toFixed(3)} TND</strong>
                <button className="primary-button" type="button" onClick={() => handleAdd(selectedProduct)}>Ajouter au panier</button>
              </div>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}

export default Home;
