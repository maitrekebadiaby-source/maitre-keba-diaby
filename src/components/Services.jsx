import React from 'react';

const Services = () => {
  const services = [
    "Retour affectif & reconquête de l'être aimé",
    "Renforcement de l'amour et de l'union conjugale",
    "Guérison spirituelle et physique (y compris cas déclarés incurables)",
    "Désenvoûtement rapide et protection contre le mauvais œil",
    "Rituels de chance (jeux, commerce, prospérité)",
    "Résolution de problèmes judiciaires, familiaux ou professionnels",
    "Don d'enfant aux couples stériles ou désespérés",
    "Voyance clairvoyante – révélation des aspects cachés de votre destin"
  ];

  return (
    <section>
      <h2>Mes Services</h2>
      <ul className="services">
        {services.map((service, index) => (
          <li key={index}>{service}</li>
        ))}
      </ul>
    </section>
  );
};

export default Services;
