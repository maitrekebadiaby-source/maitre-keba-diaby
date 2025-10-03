import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Valérie V.",
      location: "Lyon",
      service: "Retour d'affection",
      text: "Merci beaucoup Maître Keba pour ce que vous avez fait pour moi. Grâce à vous, ma vie de couple est plus radieuse, mon compagnon est devenu très amoureux de moi et même très exigeant de s'impliquer dans une vraie relation sérieuse... Un grand merci à vous",
      rating: 5,
      date: "Il y a 2 mois"
    },
    {
      id: 2,
      name: "Marc W.",
      location: "Saint-Denis",
      service: "Retour d'affection",
      text: "Bonjour, j'ai eu l'opportunité de travailler avec M. Keba car mon amie était partie depuis trois mois et l'affaire était désespérée et il a réussi aujourd'hui je suis revenu avec elle et tout va bien, c'est quelqu'un de très professionnel, qui écoute.",
      rating: 5,
      date: "Il y a 1 mois"
    },
    {
      id: 3,
      name: "Sylvie L.",
      location: "Vincennes",
      service: "Sauver un couple",
      text: "Suite aux disputes répétées entre mon mari qui a quitté la maison, j'ai contacté M. Keba qui m'a promis de le ramener à la maison. J'ai suivi toutes ses recommandations à la lettre. Et 9 jours plus tard, mon mari est revenu me supplier de lui pardonner.",
      rating: 5,
      date: "Il y a 3 semaines"
    },
    {
      id: 4,
      name: "Daniel P.",
      location: "Paris",
      service: "Chance aux jeux",
      text: "Bonjour M. Keba, je voulais vous remercier de m'avoir permis d'obtenir mon permis, grâce à votre travail vous m'avez fait un produit que j'ai appliqué selon vos instructions. Grâce à ce permis de conduire, j'ai obtenu un meilleur emploi.",
      rating: 5,
      date: "Il y a 1 semaine"
    },
    {
      id: 5,
      name: "Paul M.",
      location: "Bordeaux",
      service: "Travail",
      text: "Un grand merci M. Keba pour votre gentillesse et votre bienveillance je suis soulagé d'avoir trouvé un emploi stable, j'étais vraiment dans une mauvaise passe de ne pas trouver de travail et grâce à vous, je peux enfin avancer heureux.",
      rating: 5,
      date: "Il y a 5 jours"
    },
    {
      id: 6,
      name: "Elise",
      location: "Grenoble",
      service: "Retour affectif",
      text: "Je n'aurais jamais cru que Maître Keba pouvait vraiment changer ma vie. Après une séparation douloureuse avec mon ex, je suis venue à vous en désespoir de cause. Grâce à vos rituels de retour affectif, nous avons retrouvé notre connexion.",
      rating: 5,
      date: "Il y a 3 jours"
    },
    {
      id: 7,
      name: "Marie-Claire",
      location: "Toulouse",
      service: "Guérison",
      text: "Ma mère était atteinte d'une maladie grave et les médecins avaient perdu tout espoir. Grâce aux rituels de guérison de Maître Keba, elle a retrouvé la santé. C'est un miracle ! Je vous remercie du fond du cœur pour votre aide précieuse.",
      rating: 5,
      date: "Il y a 1 semaine"
    },
    {
      id: 8,
      name: "Jean-Pierre",
      location: "Marseille",
      service: "Désenvoûtement",
      text: "Je subissais des envoûtements depuis des mois, ma vie était un cauchemar. Maître Keba a effectué un puissant rituel de désenvoûtement qui a immédiatement libéré toutes les énergies négatives. Je me sens enfin libre et en paix. Merci Maître Keba !",
      rating: 5,
      date: "Il y a 4 jours"
    }
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>Témoignages de Mes Clients</h2>
          <p>Découvrez les expériences de ceux qui ont fait confiance à mon savoir ancestral</p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="client-info">
                  <h4>{testimonial.name}</h4>
                  <span className="location">{testimonial.location}</span>
                </div>
                <div className="rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="star">⭐</span>
                  ))}
                </div>
              </div>
              
              <div className="service-badge">{testimonial.service}</div>
              
              <p className="testimonial-text">"{testimonial.text}"</p>
              
              <div className="testimonial-footer">
                <span className="date">{testimonial.date}</span>
                <div className="verified-badge">✓ Vérifié</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="testimonials-cta">
          <p>Rejoignez les milliers de personnes qui ont retrouvé le bonheur</p>
          <button className="cta-button primary">Consulter Maintenant</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
