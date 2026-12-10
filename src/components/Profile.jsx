function Profile() {
  return (
    <section id="profil" className="profile-section">

      <div className="section-container">

        <div className="section-heading">
          <p className="section-subtitle">TENTANG KELAS</p>
          <h2>Profil Kelas RPL</h2>
          <p>
            Kenali lebih dekat kelas, wali kelas/kaprodi, dan
            teman-teman yang ada di dalamnya.
          </p>
        </div>

        <div className="profile-content">

          <div className="profile-text">
            <h3>Kelas RPL RA2</h3>

            <p>
              Selamat datang di website resmi kelas RPL RA2.
              Website ini dibuat sebagai pusat informasi mengenai
              kegiatan kelas, jadwal pelajaran, pengumuman,
              materi, dan berbagai dokumentasi kegiatan kami.
            </p>

            <p>
              Kami adalah siswa yang belajar, berkembang,
              dan bekerja sama untuk mencapai tujuan bersama.
            </p>
          </div>

          <div className="profile-info">

            <div className="info-card">
              <span>👨‍🏫</span>
              <h4>Wali Kelas/kaprodi</h4>
              <p>Bapak/Ibu Nama Guru</p>
            </div>

            <div className="info-card">
              <span>👨‍🎓</span>
              <h4>Jumlah Mahasiswa</h4>
              <p>37 mahasiswa</p>
            </div>

            <div className="info-card">
              <span>📅</span>
              <h4>Tahun Ajaran</h4>
              <p>2026 / 2027</p>
            </div>

            <div className="info-card">
              <span>🏫</span>
              <h4>Jurusan</h4>
              <p>Rekayasa Perangkat Lunak</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Profile;
