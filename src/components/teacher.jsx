const teachers = [
  {
    id: 1,
    nama: "Bapak Ahmad Fauzi",
    jabatan: "Wali Kelas",
    mataPelajaran: "Pemrograman Web",
    emoji: "👨‍🏫",
  },
  {
    id: 2,
    nama: "Ibu Siti Rahma",
    jabatan: "Guru Mata Pelajaran",
    mataPelajaran: "Basis Data",
    emoji: "👩‍🏫",
  },
  {
    id: 3,
    nama: "Bapak Budi Santoso",
    jabatan: "Guru Mata Pelajaran",
    mataPelajaran: "Jaringan Komputer",
    emoji: "👨‍🏫",
  },
];

function Teacher() {
  return (
    <section id="guru" className="teacher-section">

      <div className="section-container">

        <div className="section-heading">
          <p className="section-subtitle">
            TENAGA PENDIDIK
          </p>

          <h2>Dosen & Wali Kelas</h2>

          <p>
            Dosen-dosen yang mendampingi dan membimbing
            kami selama proses pembelajaran.
          </p>
        </div>

        <div className="teacher-grid">

          {teachers.map((teacher) => (
            <div
              className="teacher-card"
              key={teacher.id}
            >

              <div className="teacher-avatar">
                {teacher.emoji}
              </div>

              <h3>{teacher.nama}</h3>

              <p className="teacher-role">
                {teacher.jabatan}
              </p>

              <p className="teacher-subject">
                {teacher.mataPelajaran}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Teacher;
