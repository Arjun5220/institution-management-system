import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import LoginPage from "./components/auth/LoginPage";
import AdminDashboard from "./components/Admin/AdminDashboard";
import FacultyList from "./components/Admin/FacultyList";
import StudentList from "./components/Admin/StudentList";
import FacultyDashboard from "./components/Faculty/FacultyDashboard";
import MyStudents from "./components/Faculty/MyStudents";
import StudentDashboard from "./components/Student/StudentDashboard";
import ProgressView from "./components/Student/ProgressView";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <Router>
        <Routes>
          {/* Public Route */}
          <Route path="/" element={<LoginPage />} />

          {/* Admin Routes */}
          <Route element={<ProtectedRoute role="admin" />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/faculties" element={<FacultyList />} />
            <Route path="/admin/students" element={<StudentList />} />
          </Route>

          {/* Faculty Routes */}
          <Route element={<ProtectedRoute role="faculty" />}>
            <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
            <Route path="/faculty/my-students" element={<MyStudents />} />
          </Route>

          {/* Student Routes */}
          <Route element={<ProtectedRoute role="student" />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/progress" element={<ProgressView />} />
          </Route>

          {/* Redirect unmatched routes */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;