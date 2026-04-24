import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import AuthPage from "./pages/AuthPage";
import StudentDash from "./pages/StudentDash";
import Syllabus from "./pages/Syllabus";
import RoutinePage from "./pages/RoutinePage";
import LeavePage from "./pages/LeavePage";
import IDCard from "./pages/IDCard";
import Assignment from "./pages/Assignment";
import AdminDash from "./pages/AdminDash";
import StudentList from "./pages/StudentList";
import TeacherList from "./pages/TeacherList";
import AdminFees from "./pages/AdminFees";
import AdminAttendance from "./pages/AdminAttendance";
import AdminNotices from "./pages/AdminNotices";
import ExamsPage from "./pages/ExamsPage";

const ALLOWED_ROLES = new Set(["admin", "student"]);

const normalizeRole = (value) => (ALLOWED_ROLES.has(value) ? value : null);

const ProtectedRoute = ({ userRole, requiredRole, children }) => {
  if (!userRole) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AdminDashboardRoute = ({ onLogout }) => {
  const navigate = useNavigate();

  return (
    <AdminDash
      onLogout={onLogout}
      onNavigate={(page) => {
        if (page === "studentList") {
          navigate("/admin/students");
        } else if (page === "teacherList") {
          navigate("/admin/teachers");
        } else if (page === "fees") {
          navigate("/admin/fees");
        } else if (page === "attendance") {
          navigate("/admin/attendance");
        } else if (page === "notices") {
          navigate("/admin/notices");
        } else {
          navigate("/admin");
        }
      }}
    />
  );
};

const AdminStudentsRoute = () => {
  const navigate = useNavigate();
  return <StudentList onBack={() => navigate("/admin")} />;
};

const AdminTeachersRoute = () => {
  const navigate = useNavigate();
  return <TeacherList onBack={() => navigate("/admin")} />;
};

const AdminFeesRoute = () => {
  const navigate = useNavigate();
  return <AdminFees onBack={() => navigate("/admin")} />;
};

const AdminAttendanceRoute = () => {
  const navigate = useNavigate();
  return <AdminAttendance onBack={() => navigate("/admin")} />;
};

function App() {
  const [userRole, setUserRole] = useState(() => normalizeRole(localStorage.getItem("userRole")));

  useEffect(() => {
    if (userRole) {
      localStorage.setItem("userRole", userRole);
      return;
    }

    localStorage.removeItem("userRole");
  }, [userRole]);

  const landingPath = userRole ? (userRole === "admin" ? "/admin" : "/student") : "/login";

  const handleLogout = () => {
    setUserRole(null);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={landingPath} replace />} />

        <Route
          path="/login"
          element={
            !userRole ? (
              <AuthPage
                onLogin={(role) => {
                  setUserRole(normalizeRole(role));
                }}
              />
            ) : userRole === "admin" ? (
              <Navigate to="/admin" replace />
            ) : (
              <Navigate to="/student" replace />
            )
          }
        />

        <Route
          path="/student"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="student">
              <StudentDash onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/routine"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="student">
              <RoutinePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/syllabus"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="student">
              <Syllabus />
            </ProtectedRoute>
          }
        />

        <Route
          path="/leave"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="student">
              <LeavePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/idcard"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="student">
              <IDCard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/assignment"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="student">
              <Assignment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exams"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="student">
              <ExamsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="admin">
              <AdminDashboardRoute onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/students"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="admin">
              <AdminStudentsRoute />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/teachers"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="admin">
              <AdminTeachersRoute />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/fees"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="admin">
              <AdminFeesRoute />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/attendance"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="admin">
              <AdminAttendanceRoute />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/notices"
          element={
            <ProtectedRoute userRole={userRole} requiredRole="admin">
              <AdminNotices />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
