import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Product from './pages/Product';
import AddProduct from './pages/AddProduct';
import Cart from './pages/Cart';
import Navbar from './components/Navbar';
import Signup from './pages/Signup';
import Login from './pages/Login';
import SearchResults from './pages/SearchResults';
import MyOrders from './pages/MyOrders';

import AdminDashboard from './admin/AdminDashboard';
import AdminProductPage from './admin/AdminProductPage';
import AdminOrderPage from './admin/AdminOrderPage';

function AppWrapper() {
  const location = useLocation();

  // Paths where Navbar should be hidden
  const hideNavbarPaths = ['/', '/signup', '/admin', '/admin/products', '/admin/orders'];

  const shouldShowNavbar = !hideNavbarPaths.includes(location.pathname);

  return (
    <>
      {shouldShowNavbar && <Navbar />}
      <Routes>
        {/* User Panel Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/add" element={<AddProduct />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/orders" element={<MyOrders />} />

        {/* Admin Panel Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProductPage />} />
        <Route path="/admin/orders" element={<AdminOrderPage />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
