import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useShop } from '../context/useShop';
import CartDialog from './CartDialog';

function Navbarr({ darkMode, onToggleTheme }) {
  const { cart, user } = useShop();
  const [cartOpen, setCartOpen] = useState(false);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const openCart = () => setCartOpen(true);
    window.addEventListener("open-cart", openCart);
    return () => window.removeEventListener("open-cart", openCart);
  }, []);

  return (
    <>
    <Navbar expand="lg" className="pharmacy-navbar" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand">
          <span className="brand-mark">+</span>
          <span>Pharma<span>Plus</span></span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="ms-auto align-items-lg-center gap-lg-3">
            <Nav.Link as={Link} to="/">Accueil</Nav.Link>
            <Nav.Link href="/#catalogue">Produits</Nav.Link>
            <Nav.Link as={Link} to="/about">À propos</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
            <Link to="/account" className="nav-icon" aria-label="Mon compte">{user ? "●" : "♙"}<span>{user ? user.name : "Compte"}</span></Link>
            <button className="nav-icon theme-button" type="button" onClick={onToggleTheme} aria-pressed={darkMode} aria-label={darkMode ? "Activer le mode clair" : "Activer le mode sombre"}>
              {darkMode ? "☀️" : "🌙"}<span>{darkMode ? "Mode clair" : "Mode sombre"}</span>
            </button>
            <button className="nav-icon cart-button" type="button" onClick={() => setCartOpen(true)} aria-label="Ouvrir le panier">
              🛒<span>Panier</span>{cartCount > 0 && <b>{cartCount}</b>}
            </button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    {cartOpen && <CartDialog onClose={() => setCartOpen(false)} />}
    </>
  )
}

export default Navbarr