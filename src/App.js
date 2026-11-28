import React, { useState } from "react";
import "./App.css";

const photos = [
  { src: "/photos/photo1.jpeg", caption: "The beginning of forever ❤️" },
  { src: "/photos/photo2.jpeg", caption: "A moment to remember ✨" },
  { src: "/photos/photo3.jpeg", caption: "Two hearts, one promise 💍" },
  { src: "/photos/photo4.jpeg", caption: "Together is our favourite place" },
  { src: "/photos/photo5.jpeg", caption: "A beautiful new beginning 🌸" },
  { src: "/photos/photo6.jpeg", caption: "Forever starts here ❤️" },
];

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="website">
      {/* Floating hearts */}
      <div className="hearts">
        {Array.from({ length: 15 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 6}s`,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="small-title">A BEAUTIFUL BEGINNING</p>

          <div className="ring">💍</div>

          <h1>Finally Engaged!</h1>

          <div className="names">
            Deepak <span>&</span> Prity
          </div>

          <p className="hero-message">
            Two souls, one heart, and a lifetime of love.
          </p>

          <div className="date">22 · 11 · 2026</div>

          <a href="#gallery" className="explore-btn">
            Explore Our Memories ↓
          </a>
        </div>
      </section>

      {/* Story */}
      <section className="story">
        <p className="section-tag">OUR BEAUTIFUL JOURNEY</p>
        <h2>And So, Forever Begins...</h2>
        <div className="ornament">♡ ❀ ♡</div>
        <p className="story-text">
          Some moments become memories, some memories become stories, and some
          stories become forever. Today, we celebrate the beginning of our
          forever.
        </p>
      </section>

      {/* Gallery */}
      <section className="gallery-section" id="gallery">
        <p className="section-tag">OUR SPECIAL MOMENTS</p>
        <h2>Engagement Memories</h2>
        <p className="gallery-subtitle">
          Every picture holds a little piece of our happiness.
        </p>

        <div className="gallery">
          {photos.map((photo, index) => (
            <div
              className="photo-card"
              key={index}
              onClick={() => setSelected(photo)}
            >
              <img src={photo.src} alt={photo.caption} />
              <div className="photo-overlay">
                <span>♡</span>
                <p>{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Love message */}
      <section className="love-section">
        <div className="love-card">
          <div className="big-heart">♥</div>
          <p className="section-tag">A PROMISE OF FOREVER</p>
          <h2>One Ring, Infinite Promises</h2>
          <p>
            Here's to holding hands through every season, laughing through every
            little moment, and choosing each other every single day.
          </p>
          <div className="signature">With Love, Deepak & Prity</div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div>♥ DEEPAK & PRITY ♥</div>
        <p>Finally Engaged · 22 November 2026</p>
        <p>Made with Love ♡</p>
        {/* Special PDF Section */}
        <section className="pdf-section">
          <p className="section-tag">A LITTLE SURPRISE FOR YOU</p>
          <h2>Our Special Memories 📖</h2>
          <p>
            Some memories are too precious to be forgotten. Open this little
            book of love ❤️
          </p>

          <a
            href="/photos/our-memories.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="pdf-button"
          >
            📖 Open Our Memories PDF
          </a>
        </section>
      </footer>

      {/* Fullscreen image preview */}
      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button className="close-btn" onClick={() => setSelected(null)}>
            ×
          </button>
          <img src={selected.src} alt={selected.caption} />
          <p>{selected.caption}</p>
        </div>
      )}
    </div>
  );
}
