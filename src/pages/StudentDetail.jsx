import { Link, useParams } from "react-router-dom";
import { students } from "../data/students";
function StudentDetail() {
  const { id } = useParams();
  const student = students.find((item) => item.id === Number(id));

  if (!student) {
    return (
      <section className="student-detail-section">
        <div className="student-detail-container">
          <h2>Siswa Tidak Ditemukan</h2>
          <p>Data siswa yang kamu cari tidak tersedia.</p>
          <Link to="/siswa">← Kembali ke Data Siswa</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="student-detail-section">
      <div className="student-detail-container">
        <Link to="/siswa" className="back-button">
          ← Kembali
        </Link>

        <div className="student-detail-card">
          <div className="student-detail-avatar">👤</div>

          <h1>{student.nama}</h1>

          <div className="student-detail-info">
            <div>
              <span>NIM</span>
              <strong>{student.nim}</strong>
            </div>

            <div>
              <span>Jenis Kelamin</span>
              <strong>{student.gender}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudentDetail;