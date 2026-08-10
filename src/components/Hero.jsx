import React from 'react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="eyebrow">OPEN FOR PROJECTS</div>
      <h1>Websites, book covers &amp; trailers — <span className="accent">built to fit your story.</span></h1>
      <p>I'm Richard Ayomide Eyenla, a designer working across web design, book cover art, and video trailers. Tell me what you're working on and I'll show you what I can do.</p>

      <div className="role-picker">
        <a href="#web" className="role-card role-web">
          <span className="icon">💻</span>
          <h3>I need a website</h3>
          <p>Business sites, landing pages, portfolios — built by hand with HTML, CSS &amp; JS.</p>
          <span className="go">See web work →</span>
        </a>
        <a href="#covers" className="role-card role-cover">
          <span className="icon">📕</span>
          <h3>I need a book cover</h3>
          <p>Cover design for indie authors — genre-matched, print &amp; ebook ready.</p>
          <span className="go">See cover work →</span>
        </a>
        <a href="#trailers" className="role-card role-trailer">
          <span className="icon">🎬</span>
          <h3>I need a book trailer</h3>
          <p>Short-form video trailers to promote and market your book.</p>
          <span className="go">See trailer work →</span>
        </a>
      </div>
    </section>
  );
}
