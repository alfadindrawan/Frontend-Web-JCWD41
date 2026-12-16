import React from "react";
import ProfileImage from '../../assets/GambarProfile.png'
import { Link } from "react-router";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* Layout untuk gambar orang */}
        <div className="hero-media">
          <img src={ProfileImage} alt="Foto profil di bagian hero" className="hero-image" />
        </div>

        {/* Layout untuk judul/konten hero */}
        <div className="hero-content">
          <span className="hero-badge">HELLO!</span>
          <h1 className="hero-title">I&apos;m Alfad Indrawan, a Software Engineer</h1>
          <p className="hero-credit">
            IMAGE FROM <a href="#credit">FREEPIK</a>
          </p>

          <Link to='/login' className="btn btn-dark">READ MORE</Link>
        </div>
      </div>
    </section>
  );
}
