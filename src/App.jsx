import React from 'react'
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from "./pages/Home";
import Startups from "./pages/Startups";
import Events from "./pages/Events";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <div>
      <Navbar />
        <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/startups" element={<Startups />} />
           <Route path="/events" element={<Events />} />
           <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <ToastContainer />
        <Footer />
    </div>
  )
}
