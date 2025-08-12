import React from 'react';
import Nav from './component/nav';
import Footer from './component/footer';
import { useLocation, Routes, Route } from 'react-router-dom';
import Home from './component/Home';
import Login from './component/login';
import AdminDashboard from './component/adminDashboard';
import "./assets/css/index.css";

function App() {
  const location = useLocation();
  return (
    <>
      {(location.pathname === '/' || location.pathname === '/login') && <Nav />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/*" element={<AdminDashboard />} />
      </Routes>
      {location.pathname === '/' && <Footer />}
    </>
  );
}

export default App;
