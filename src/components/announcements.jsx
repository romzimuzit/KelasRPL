const announcements = [
  {
    id: 1,
    kategori: "Akademik",
    tanggal: "08 Agustus 2026",
    judul: "Jadwal Ujian Semester",
    isi: "Ujian semester akan dilaksanakan mulai hari Senin. Pastikan semua siswa mempersiapkan diri dengan baik.",
  },
  {
    id: 2,
    kategori: "Kegiatan",
    tanggal: "07 Agustus 2026",
    judul: "Persiapan Class Meeting",
    isi: "Setiap siswa diharapkan mengikuti persiapan class meeting dan berpartisipasi dalam kegiatan kelas.",
  },
  {
    id: 3,
    kategori: "Tugas",
    tanggal: "06 Agustus 2026",
    judul: "Tugas Pemrograman Web",
    isi: "Jangan lupa mengumpulkan tugas website sebelum batas waktu yang telah ditentukan oleh guru.",
  },
  {
    id: 4,
    kategori: "Informasi",
    tanggal: "05 Agustus 2026",
    judul: "Rapat Kelas",
    isi: "Rapat kelas akan dilaksanakan setelah kegiatan belajar selesai untuk membahas agenda kelas.",
  },
];

function Announcements() {
  return (
    <section
      id="pengumuman"
      className="announcements-section"
    >
      <div className="section-container">

        <div className="section-heading">
          <p className="section-subtitle">
            INFORMASI TERBARU
          </p>

          <h2>Pengumuman</h2>

          <p>
            Informasi terbaru mengenai kegiatan,
            tugas, dan agenda kelas.
          </p>
        </div>

        <div className="announcements-grid">

          {announcements.map((announcement) => (
            <article
              className="announcement-card"
              key={announcement.id}
            >

              <div className="announcement-top">

                <span className="announcement-icon">
                  📢
                </span>

                <span className="announcement-category">
                  {announcement.kategori}
                </span>

              </div>

              <p className="announcement-date">
                {announcement.tanggal}
              </p>

              <h3>
                {announcement.judul}
              </h3>

              <p className="announcement-description">
                {announcement.isi}
              </p>

              <button className="announcement-button">
                Baca Selengkapnya →
              </button>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Announcements;