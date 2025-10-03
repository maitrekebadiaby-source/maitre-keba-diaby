import React from 'react';

const ContactForm = () => {
  return (
    <section>
      <h2>Contactez-Moi</h2>
      <div className="contact-info">
        <p><strong>Téléphone :</strong> 07 65 17 74 31 ou 06 44 16 82 99</p>
        <p><strong>WhatsApp ou Telegram :</strong> 
          <span style={{marginLeft: '10px'}}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" style={{width: '20px', height: '20px', marginRight: '5px', verticalAlign: 'middle'}} />
            <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" alt="Telegram" style={{width: '20px', height: '20px', marginRight: '5px', verticalAlign: 'middle'}} />
            06 44 16 82 99
          </span>
        </p>
        <p><strong>Email :</strong> <a href="mailto:maitrekebadiaby@gmail.com">maitrekebadiaby@gmail.com</a></p>
        <p><em>Disponible de 10h à 22h, 7j/7 – Discrétion garantie</em></p>
      </div>
    </section>
  );
};

export default ContactForm;
