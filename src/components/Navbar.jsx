
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-sky-600 text-white py-6 px-6 flex justify-between items-center">
      <div className="logo font-bold text-xl">
        <Link to="/">Maroc Digital Hub</Link>
      </div>
      <ul className="flex gap-6">
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/startups">Startups</Link></li>
        <li><Link to="/events">Événements</Link></li>
        <li><Link to="/forum">Forum</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/login">Connexion</Link></li>
        <li><Link to="/register">S’inscrire</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
