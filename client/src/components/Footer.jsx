import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand"><span>+</span><strong>PharmaPlus</strong></div>
          <p>Conseils santé, produits fiables et accompagnement professionnel au quotidien.</p>
        </div>
        <div>
          <h3>Pharmacie</h3>
          <Link to="/">Accueil</Link>
          <Link to="/#catalogue">Produits</Link>
          <Link to="/about">À propos</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Informations</h3>
          <Link to="/legal">Livraison & retours</Link>
          <Link to="/legal">Confidentialité</Link>
          <Link to="/legal">Conditions générales</Link>
        </div>
        <div>
          <h3>Nous contacter</h3>
          <a href="tel:+216123456789">+216 12 345 678</a>
          <a href="mailto:contact@pharmaplus.tn">contact@pharmaplus.tn</a>
          <span>Lun–Sam : 8h30–20h</span>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} PharmaPlus</span><span>Votre santé, notre priorité</span></div>
    </footer>
  );
}

export default Footer;
