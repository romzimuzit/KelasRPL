import { useState } from "react";
import StudentForm from "./StudentForm";
import StudentCard from "./studentCard";
import { students } from "../data/students";

function Students() {
  const [studentsData, setStudentsData] = useState(students);
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("Semua");
  const [editingStudent, setEditingStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState("")
  const [editingError, setEditingError] = useState("")

  const handleAddStudent = (newStudent) => {
    const nimAlreadyExists = studentsData.some(
      (student) => student.nim === newStudent.nim
    );

    if (nimAlreadyExists) {
      setEditingError(`NIM ${newStudent.nim} sudah digunakan!`);
      return;
    }

 setStudentsData((currentStudents) => [...currentStudents, newStudent]);
    setShowForm(false);
    setSuccessMessage("Data siswa berhasil ditambahkan!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleEditStudent = (updatedStudent) => {
    setStudentsData((currentStudents) =>
      currentStudents.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student,
      ),
    );

    setEditingStudent(null);
    setSuccessMessage("Data siswa berhasil diperbarui!");
    setTimeout(() => setSuccessMessage(""), 3000);
    setShowForm(false);
  };

  const handleDeleteStudent = (studentId) => {
    const confirmDelete = window.confirm(
      "Apakah kamu yakin ingin menghapus siswa ini?",
    );

    if (!confirmDelete) {
      return;
    }

    setStudentsData((currentStudents) =>
      currentStudents.filter((student) => student.id !== studentId),
    );

    setSuccessMessage("Data siswa berhasil dihapus!");
    setTimeout(() => setSuccessMessage(""), 3000);

    if (editingStudent?.id === studentId) {
      setEditingStudent(null);
    }
  };

  const filteredStudents = studentsData.filter((student) => {
    const matchesSearch = student.nama
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesGender =
      genderFilter === "Semua" || student.gender === genderFilter;

    return matchesSearch && matchesGender;
  });

  return (
    <section id="siswa" className="students-section">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-subtitle">ANGGOTA KELAS</p>
          <h2>Data Siswa</h2>
          <p>Cari dan lihat data siswa kelas.</p>
        </div>

        {successMessage && (
          <div className="form-success">{successMessage}</div>
        )}

        {editingError && (
          <div className="form-error">{editingError}</div>
        )}

        <div className="add-student-wrapper">
          <button
            className="add-student-button"
            onClick={() => {
              setEditingStudent(null);
              setShowForm(true);
            }}
          >
            + Tambah Siswa
          </button>
        </div>

        {(showForm || editingStudent) && (
          <StudentForm
            onAddStudent={handleAddStudent}
            editingStudent={editingStudent}
            onUpdateStudent={handleEditStudent}
            onEditError={setEditingError}
            onCancelEdit={() => {
              setEditingStudent(null);
              setShowForm(false);
              setEditingError("");
            }}
          />
        )}

        <div
          className="student-search"
          style={{
            display: "flex",
            gap: 16,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <input
            type="text"
            placeholder="🔍 Cari nama siswa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              minWidth: 360,
              padding: "12px 16px",
              borderRadius: 12,
              border: "1px solid #e6eef6",
            }}
          />

          <div style={{ display: "flex", gap: 8 }}>
            {[
              { label: "Semua", value: "Semua" },
              { label: "Laki-laki", value: "Laki-laki" },
              { label: "Perempuan", value: "Perempuan" },
            ].map((btn) => (
              <button
                key={btn.value}
                onClick={() => setGenderFilter(btn.value)}
                style={
                  genderFilter === btn.value
                    ? {
                        padding: "10px 18px",
                        borderRadius: 12,
                        background: "#0b1724",
                        color: "#fff",
                        border: "none",
                      }
                    : {
                        padding: "10px 18px",
                        borderRadius: 12,
                        background: "#f8fafc",
                        color: "#0f1724",
                        border: "1px solid #e6eef6",
                      }
                }
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="students-grid">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onEdit={(student) => {
                  setEditingStudent(student);
                  setShowForm(true);
                }}
                onDelete={handleDeleteStudent}
              />
            ))
          ) : (
            <div className="student-not-found">
              <p>Siswa tidak ditemukan.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Students;
