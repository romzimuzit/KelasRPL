import { Link } from "react-router-dom";

function StudentCard({ student, onEdit, onDelete }) {
  return (
    <div className="student-card">
      <div className="student-avatar">👤</div>

      <h3>{student.nama}</h3>

      <p>NIM: {student.nim}</p>

      <span>{student.gender}</span>

      <div className="student-card-actions">
        <Link to={`/siswa/${student.id}`} className="student-detail-button">
          Lihat Detail →
        </Link>

        <button
          type="button"
          className="edit-button"
          onClick={() => onEdit?.(student)}
        >
          Edit
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete?.(student.id)}
        >
          Hapus
        </button>
      </div>
    </div>
  );
}

export default StudentCard;