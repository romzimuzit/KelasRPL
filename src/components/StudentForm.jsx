import { useEffect, useState } from "react";

function StudentForm({
  onAddStudent,
  editingStudent,
  onUpdateStudent,
  onEditError,
  onCancelEdit
}) {

  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [gender, setGender] =
    useState("Laki-laki");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  


  useEffect(() => {

    if (editingStudent) {

      setNama(editingStudent.nama);

      setNim(editingStudent.nim);

      setGender(editingStudent.gender);

    }

  }, [editingStudent]);


  const handleSubmit = (event) => {

    event.preventDefault();
    setError("");
    setSuccess("");


    if (!nim.trim()) {
      setError("NIM wajib diisi!");
      return;
    }
    
    if (!nama.trim()) {
      setError("Nama wajib diisi!");
      return;
    }
    if (!/^\d+$/.test(nim.trim())) {
      setError("NIM harus berupa angka!");
      return;
    }

    if (nim.trim().length < 9 || nim.trim().length > 12) {
      setError("NIM harus terdiri dari 9-12 karakter!");
      return;
    }

    setError("");

    if (editingStudent) {

      const updatedStudent = {

        id: editingStudent.id,

        nama: nama,

        nim: nim,

        gender: gender,

      };

      onUpdateStudent(updatedStudent);
      setSuccess("Data siswa berhasil diperbarui!");

    }

    else {

      const newStudent = {

        id: Date.now(),

        nama: nama,

        nim: nim,

        gender: gender,

      };

      onAddStudent(newStudent);
      setSuccess("Data siswa berhasil ditambahkan!")

    }


    setNama("");

    setNim("");

    setGender("Laki-laki");

  };


  return (
    <form
      onSubmit={handleSubmit}
      className="student-form"
    >

      {error && (
        <div className="form-error">
          ⚠️ {editingStudent ? "Error saat memperbarui data siswa" : "NIM harus diisi dan berupa angka!"}
        </div>
      )}

      <h2>
        {editingStudent
          ? "Edit Siswa"
          : "Tambah Siswa"}
      </h2>


      <div className="form-group">

        <label>
          Nama
        </label>

        <input
          type="text"
          placeholder="Masukkan nama siswa"
          value={nama}
          onChange={(event) =>
            setNama(event.target.value)
          }
          required
        />

      </div>


      <div className="form-group">

        <label>
          NIM
        </label>

        <input
          type="text"
          placeholder="Masukkan NIM"
          value={nim}
          onChange={(event) =>
            setNim(event.target.value)
          }
          required
        />

      </div>


      <div className="form-group">

        <label>
          Jenis Kelamin
        </label>

        <select
          value={gender}
          onChange={(event) =>
            setGender(event.target.value)
          }
        >

          <option value="Laki-laki">
            Laki-laki
          </option>

          <option value="Perempuan">
            Perempuan
          </option>

        </select>

      </div>


      <div className="form-actions">

        <button
          type="submit"
          className="save-button"
        >
          {editingStudent
            ? "Simpan Perubahan"
            : "Simpan"}
        </button>


        {editingStudent && (

          <button
            type="button"
            className="cancel-button"
            onClick={onCancelEdit}
          >
            Batal
          </button>

        )}

      </div>

    </form>
  );
}

export default StudentForm;