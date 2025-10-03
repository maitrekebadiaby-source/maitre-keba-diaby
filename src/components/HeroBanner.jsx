import React from 'react';
import './HeroBanner.css';

const HeroBanner = () => {
  return (
    <header>
      {/* Logo du Maître Keba Diaby */}
      <img src="/images/logo-maitre-keba.png" alt="Logo Maître Keba Diaby" className="logo" />
      <h1>Maître Keba Diaby</h1>
      <p className="tagline">Marabout Voyant Médium Guérisseur Vaudou</p>
    </header>
  );
};

export default HeroBanner;
