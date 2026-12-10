import heroImg from "../assets/hero.png";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";

function Gallery() {
  return (
    <section id="galeri" className="gallery-section">
      <div className="section-container">

        <div className="section-heading">
          <p className="section-subtitle">DOKUMENTASI</p>
          <h2>Galeri Kegiatan</h2>
          <p>Sejumlah foto dan tangkapan layar kegiatan kelas.</p>
        </div>

        <div className="gallery-grid">
          <div className="gallery-item">
            <img src={heroImg} alt="hero" />
          </div>
          <div className="gallery-item">
            <img src={reactLogo} alt="react" />
          </div>
          <div className="gallery-item">
            <img src={viteLogo} alt="vite" />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Gallery;


