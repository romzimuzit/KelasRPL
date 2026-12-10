const schedule = [
  {
    id: 1,
    hari: "SELASA",
    jam: "07:00 - 09:30",
    matkul: "OBJECT ORIENTED DESIGN",
    ruangan: "A3.5/Lab Lantai 2",
    guru: "IQBAL SABILIRRASYAD, S.ST., M.Tr.Kom.",
   
  },
  {
    id: 2,
    hari: "SELASA",
    jam: "09:30 - 12:00",
    matkul: "STATISTIK",
    ruangan: "A3.8",
    guru: "AHMAD ROMADHANI, S.Kom., M.Kom.",
  },
  {
    id: 3,
    hari: "SELASA",
    jam: "15:30 - 18:00",
    matkul: "DATA SCIENCE",
    ruangan: "A2.4/Lab Lantai 2",
    guru: "IQBAL SABILIRRASYAD, S.ST., M.Tr.Kom.",
  },
  {
    id: 4,
    hari: "RABU",
    jam: "09:30 - 12:00",
    matkul: "OBJECT ORIENTED PROGRAMMING",
    ruangan: "A3.4/Lab Lantai 2",
    guru: "FERRY WIRANTO, S.Kom., M.Si.",
  },
  {
    id: 5,
    hari: "RABU",
    jam: "13:00 - 15:30",
    matkul: "ARSITEKTUR KOMPUTER",
    ruangan: "A3.10",
    guru: "M.FAIZ FIRDAUS, S.Kom., M.Kom.",
  },
  {
    id: 6,
    hari: "KAMIS",
    jam: "09:30 - 12:00",
    matkul: "PEMEROGRAMAN SQL",
    ruangan: "A3.10/Lab Lantai 2",
    guru: "FERRY WIRANTO, S.Kom., M.Si.",
  },
  {
    id: 7,
    hari: "JUMAT",
    jam: "07:00 - 09:30",
    matkul: "PENGANTAR MANAJEMEN",
    ruangan: "A2.2",
    guru: "Dr.NELY SUPENI, S.E., M.M.",
  },
  {
    id: 8,
    hari: "JUMAT",
    jam: "13:00 - 15:30",
    matkul: "HUMAN COMPUTER INTERACTION",
    ruangan: "A3.1",
    guru: "ABDUL WAHID, S.Kom., M.Kom.",
  },
];

function Schedule() {
  return (
    <section id="jadwal" className="schedule-section">

      <div className="section-container">

        <div className="section-heading">
          <p className="section-subtitle">
            KEGIATAN BELAJAR
          </p>

          <h2>Jadwal Pelajaran</h2>

          <p>
            Lihat jadwal pelajaran kelas agar tidak
            ketinggalan kegiatan belajar.
          </p>
        </div>

        <div className="schedule-table-wrapper">

          <table className="schedule-table">

            <thead>
              <tr>
                <th>Hari</th>
                <th>Jam</th>
                <th>Matkul</th>
                <th>Dosen</th>
                <th>Ruangan</th>
              </tr>
            </thead>

            <tbody>

              {schedule.map((item) => (
                <tr key={item.id}>

                  <td data-label="Hari">
                    {item.hari}
                  </td>

                  <td data-label="Jam">
                    {item.jam}
                  </td>

                  <td data-label="Matkul">
                    {item.matkul}
                  </td>


                  <td data-label="Dosen">
                    {item.guru}
                  </td>
                
                  <td data-label="Ruangan">
                    {item.ruangan}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default Schedule;
