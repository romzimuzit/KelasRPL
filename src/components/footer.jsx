function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">

          <h2>KELAS KITA</h2>

          <p>
            Website resmi kelas sebagai tempat berbagi
            informasi, kegiatan, dan kenangan bersama.
          </p>

        </div>

        <div className="footer-links">

          <h3>Navigasi</h3>

          <a href="#home">Beranda</a>
          <a href="#profil">Profil</a>
          <a href="#siswa">Siswa</a>
          <a href="#jadwal">Jadwal</a>
          <a href="#pengumuman">Pengumuman</a>
          <a href="#galeri">Galeri</a>

        </div>

        <div className="footer-contact">

          <h3>Kontak</h3>

          <p>📧 kelas@example.com</p>
          <p>📱 0812-3456-7890</p>
          <p>📍 Sekolah Kita</p>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 Kelas Kita. Semua hak dilindungi.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
