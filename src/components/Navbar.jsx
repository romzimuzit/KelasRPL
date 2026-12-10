
function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <a className="navbar-brand" href="#navbar">
          KELAS KITA
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
          aria-controls="navbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#profil">
                Profil
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#siswa">
                Mahasiswa
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#jadwal">
                Jadwal
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#pengumuman">
                Pengumuman
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#galeri">
                Galeri
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#guru">
                Guru
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
