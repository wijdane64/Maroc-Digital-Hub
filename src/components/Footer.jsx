import React from "react";

function Footer() {
  return (
    <footer className="bg-sky-600 text-white py-10 px-6 mt-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Bloc 1 : Logo & description */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Maroc Digital Hub</h2>
          <p className="text-sm text-gray-300">
            La plateforme qui connecte startups, investisseurs et acteurs du numérique au Maroc.
          </p>
        </div>

        {/* Bloc 2 : Mentions légales */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Informations</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:text-white">Mentions légales</a></li>
            <li><a href="#" className="hover:text-white">Politique de confidentialité</a></li>
            <li><a href="#" className="hover:text-white">Conditions d’utilisation</a></li>
          </ul>
        </div>

        {/* Bloc 3 : Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Contact</h3>
          <p className="text-sm text-gray-300">📍 Casablanca, Maroc</p>
          <p className="text-sm text-gray-300">📧 contact@marocdigitalhub.ma</p>
          <p className="text-sm text-gray-300">📞 +212 6 00 00 00 00</p>
        </div>

        {/* Bloc 4 : Newsletter & Réseaux sociaux */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Newsletter</h3>
          <p className="text-sm text-gray-300 mb-2">Abonnez-vous pour recevoir les dernières actualités.</p>
          <form className="flex">
            <input
              type="email"
              placeholder="Votre email"
              className="w-full px-3 py-2 rounded-l bg-gray-800 text-sm border border-gray-700 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-blue-600 px-4 py-2 rounded-r text-sm hover:bg-blue-700"
            >
              S’abonner
            </button>
          </form>

          {/* Icônes Réseaux sociaux */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-blue-500">🌐</a>
            <a href="#" className="hover:text-blue-400">🐦</a>
            <a href="#" className="hover:text-pink-500">📸</a>
            <a href="#" className="hover:text-blue-700">🔗</a>
          </div>
        </div>
      </div>

      {/* Bas de page */}
      <div className="text-center text-gray-400 text-sm mt-10 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Maroc Digital Hub — Tous droits réservés.
      </div>
    </footer>
  );
}

export default Footer;
