import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Navbarr from './components/Navbarr';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getproducts } from './redux/productSlice';
import Account from './components/Account';
import Admin from './components/Admin';
import Legal from './components/Legal';
import Footer from './components/Footer';

function App() {
  const dispatch=useDispatch();
useEffect(() => {
    dispatch(getproducts())
}, [dispatch])


  return (
  <div>
    <Navbarr/>
    <Routes>
        <Route path="/" element={ <Home/> } />
        <Route path="/about" element={ <About/> } />
        <Route path="/contact" element={ <Contact/> } />
        <Route path="/account" element={ <Account/> } />
        <Route path="/admin" element={ <Admin/> } />
        <Route path="/legal" element={ <Legal/> } />
      </Routes>
    <Footer />
  </div>
  )
}

export default App
