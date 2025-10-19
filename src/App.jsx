// import { useState } from 'react'
import { Route, Routes } from 'react-router'
import './App.css'
import HomePage from './pages/home/HomePage'
import OrdersPage from './pages/orders/OrdersPage'
import CheckoutPage from './pages/checkout/CheckoutPage'
import TrackingPage from './pages/orders/TrackingPage'
import { useEffect, useState } from 'react'
import axios from 'axios'
import SearchPage from './components/SearchName'

function App() {

  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    const response = await axios.get('/api/cart-items?expand=product');
    setCart(response.data);
  };

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <>
      <Routes>
        <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
        <Route path="orders" element={<OrdersPage cart={cart} loadCart={loadCart} />} />
        <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
        <Route path="tracking/:orderId/:productId" element={<TrackingPage cart={cart} />} />
        <Route path="/search" element={<SearchPage loadCart={loadCart} />} />
      </Routes>
    </>
  )
}

export default App
