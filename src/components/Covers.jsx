import React from 'react';

export default function Covers() {
  return (
    <section id="covers">
      <div className="section-head">
        <div className="section-num">BOOK COVERS</div>
        <h2>Covers that stop the scroll</h2>
        <p>Genre-matched cover design for indie authors. Samples coming soon — reach out to discuss your book directly.</p>
      </div>
      <div className="cover-grid">
        <div className="cover-slot"><span className="plus">+</span><span>SAMPLE COMING SOON</span></div>
        <div className="cover-slot"><span className="plus">+</span><span>SAMPLE COMING SOON</span></div>
        <div className="cover-slot"><span className="plus">+</span><span>SAMPLE COMING SOON</span></div>
      </div>
      <div className="genre-tags">
        <div className="genre-tag">Thriller</div><div className="genre-tag">Romance</div>
        <div className="genre-tag">Fantasy</div><div className="genre-tag">Sci-Fi</div><div className="genre-tag">Non-Fiction</div>
      </div>
    </section>
  );
}
