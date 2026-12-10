import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Profile from "./components/Profile";
import Students from "./components/student";
import Schedule from "./components/schedule";
import Announcements from "./components/announcements";
import Gallery from "./components/gallery";
import Teacher from "./components/teacher";
import Footer from "./components/footer";
import NotFound from "./pages/NotFound";
import StudentDetail from "./pages/StudentDetail";
import StudentsPage from "./pages/StudentsPage";

function HomePage() {
  return (
    <>
      <Hero />
      <Profile />
      <Students />
      <Schedule />
      <Announcements />
      <Gallery />
      <Teacher />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/siswa" element={<StudentsPage />} />
          <Route path="/siswa/:id" element={<StudentDetail />} />
          <Route path="/jadwal" element={<Schedule />} />
          <Route path="/pengumuman" element={<Announcements />} />
          <Route path="/galeri" element={<Gallery />} />
          <Route path="/guru" element={<Teacher />} />
          <Route path="*" element={<NotFound />} />
          
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

