import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AppLayout from "./components/AppLayout.jsx";
import PublicLayout from "./components/PublicLayout.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Subjects from "./pages/Subjects.jsx";
import TestSelection from "./pages/TestSelection.jsx";
import Quiz from "./pages/Quiz.jsx";
import Result from "./pages/Result.jsx";
import Profile from "./pages/Profile.jsx";
import Leaderboard from "./pages/Leaderboard.jsx";
import CareerSelection from "./pages/CareerSelection.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Teacher from "./pages/Teacher.jsx";
import TeacherLayout from "./components/TeacherLayout.jsx";
import TeacherHome from "./pages/TeacherHome.jsx";
import TeacherSubjects from "./pages/TeacherSubjects.jsx";
import useSubjectsSync from "./hooks/useSubjectsSync.js";

export default function App() {
  useSubjectsSync(); // keeps subjects in sync with what teachers change in MongoDB
  return (
    <>
      <Routes>
        {/* public */}
        <Route element={<PublicLayout />}><Route path="/" element={<Home />} /></Route>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* quiz screen has its own header, so it sits outside AppLayout */}
        <Route path="/quiz/:subject" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
        <Route path="/quiz" element={<Navigate to="/subjects" replace />} />

        {/* pages with the sidebar */}
        <Route element={<AppLayout />}>
          <Route path="/career-selection" element={<CareerSelection />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/subjects" element={<ProtectedRoute><Subjects /></ProtectedRoute>} />
          <Route path="/test-selection" element={<ProtectedRoute><TestSelection /></ProtectedRoute>} />
          <Route path="/test-selection/:subject" element={<ProtectedRoute><TestSelection /></ProtectedRoute>} />
          <Route path="/result" element={<ProtectedRoute><Result /></ProtectedRoute>} />
          <Route path="/result/:attemptId" element={<ProtectedRoute><Result /></ProtectedRoute>} />
          <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        </Route>

        {/* separate Teacher Dashboard (own layout, teacher role only) */}
        <Route element={<ProtectedRoute role="teacher"><TeacherLayout /></ProtectedRoute>}>
          <Route path="/teacher" element={<TeacherHome />} />
          <Route path="/teacher/subjects" element={<TeacherSubjects />} />
          <Route path="/teacher/questions" element={<Teacher />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer position="bottom-center" autoClose={3800} theme="dark" hideProgressBar newestOnTop />
    </>
  );
}
