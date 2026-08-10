import React from 'react';

export default function Contact() {
  return (
    <section id="contact">
      <div className="section-head">
        <div className="section-num">CONTACT</div>
        <h2>Tell me about your project</h2>
      </div>
      <div className="contact-links">
        <a href="mailto:richardeyenla@gmail.com" className="contact-link">
          <div className="ic">✉</div>
          <div><div className="lbl">EMAIL</div><div className="val">richardeyenla@gmail.com</div></div>
        </a>
        <a href="tel:+2348035526984" className="contact-link">
          <div className="ic">☎</div>
          <div><div className="lbl">PHONE</div><div className="val">0803 552 6984</div></div>
        </a>
        <div className="contact-link" style={{cursor:'default'}}>
          <div className="ic">📍</div>
          <div><div className="lbl">LOCATION</div><div className="val">Ile-Ife, Osun State, Nigeria</div></div>
        </div>
      </div>
    </section>
  );
}
