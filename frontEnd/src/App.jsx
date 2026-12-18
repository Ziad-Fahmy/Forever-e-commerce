import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Login from './pages/Login'
import PlaceOrder from './pages/PlaceOrder'
import Orders from './pages/Orders'
import Navbar from './components/Navbar'
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import Learn from './components/Learn'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 450,
      offset: 50,
      throttleDelay: 50,
      once: false,
    });
    // Recalculate trigger positions once images have loaded,
    // otherwise they are based on the pre-load layout.
    const refreshOnLoad = () => AOS.refresh();
    window.addEventListener('load', refreshOnLoad);
    if (document.readyState === 'complete') refreshOnLoad();
    return () => window.removeEventListener('load', refreshOnLoad);
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [location.pathname]);

  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] overflow-x-clip'>
      <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
        toastClassName="forever-toast"
        className="forever-toast-container"
        progressClassName="forever-toast-progress"
      />
      <Navbar />
      <SearchBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/place-order' element={<PlaceOrder />} />
        <Route path='/orders' element={<Orders />} />
        <Route path='/learn' element={<Learn />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App