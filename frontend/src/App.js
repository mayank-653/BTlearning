import { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate, Navigate } from "react-router-dom";
import axios from "axios";
import { Toaster } from "./components/ui/sonner";

// Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import CourseCatalog from "./pages/CourseCatalog";
import CourseDetail from "./pages/CourseDetail";
import CourseLearning from "./pages/CourseLearning";
import Certificate from "./pages/Certificate";
import CertificateVerify from "./pages/CertificateVerify";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCourses from "./pages/AdminCourses";
import AdminCourseEditor from "./pages/AdminCourseEditor";
import AdminCoupons from "./pages/AdminCoupons";
import AdminStudents from "./pages/AdminStudents";
import AdminCertificates from "./pages/AdminCertificates";
import AdminCertificateDesigner from "./pages/AdminCertificateDesigner";
import AuthCallback from "./pages/AuthCallback";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

// Auth Context
export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem("bt_token"));

  const checkAuth = async () => {
    const storedToken = localStorage.getItem("bt_token");
    if (!storedToken) {
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(`${API}/auth/me`, {
        headers: { Authorization: `Bearer ${storedToken}` },
        withCredentials: true
      });
      setUser(response.data);
      setToken(storedToken);
    } catch (error) {
      localStorage.removeItem("bt_token");
      setToken(null);
      setUser(null);
    }
    setLoading(false);
  };

  const login = (userData, authToken) => {
    localStorage.setItem("bt_token", authToken);
    setToken(authToken);
    setUser(userData);
  };

  const logout = async () => {
    try {
      await axios.post(`${API}/auth/logout`, {}, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true
      });
    } catch (e) {
      console.error(e);
    }
    localStorage.removeItem("bt_token");
    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return { user, setUser, token, loading, login, logout, checkAuth };
};

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false, auth }) => {
  const location = useLocation();
  
  if (auth.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!auth.user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (adminOnly && auth.user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

function AppRouter() {
  const location = useLocation();
  const auth = useAuth();
  
  // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
  // Check URL fragment for session_id synchronously during render
  if (location.hash?.includes('session_id=')) {
    return <AuthCallback auth={auth} />;
  }

  return (
    <Routes>
      <Route path="/" element={<Landing auth={auth} />} />
      <Route path="/login" element={<Login auth={auth} />} />
      <Route path="/courses" element={<CourseCatalog auth={auth} />} />
      <Route path="/courses/:courseId" element={<CourseDetail auth={auth} />} />
      <Route path="/verify/:certificateNumber" element={<CertificateVerify />} />
      
      {/* Student Routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute auth={auth}>
          <StudentDashboard auth={auth} />
        </ProtectedRoute>
      } />
      <Route path="/learn/:courseId" element={
        <ProtectedRoute auth={auth}>
          <CourseLearning auth={auth} />
        </ProtectedRoute>
      } />
      <Route path="/certificate/:certificateId" element={
        <ProtectedRoute auth={auth}>
          <Certificate auth={auth} />
        </ProtectedRoute>
      } />
      
      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLogin auth={auth} />} />
      <Route path="/admin/dashboard" element={
        <ProtectedRoute auth={auth} adminOnly={true}>
          <AdminDashboard auth={auth} />
        </ProtectedRoute>
      } />
      <Route path="/admin/courses" element={
        <ProtectedRoute auth={auth} adminOnly={true}>
          <AdminCourses auth={auth} />
        </ProtectedRoute>
      } />
      <Route path="/admin/courses/:courseId/edit" element={
        <ProtectedRoute auth={auth} adminOnly={true}>
          <AdminCourseEditor auth={auth} />
        </ProtectedRoute>
      } />
      <Route path="/admin/coupons" element={
        <ProtectedRoute auth={auth} adminOnly={true}>
          <AdminCoupons auth={auth} />
        </ProtectedRoute>
      } />
      <Route path="/admin/students" element={
        <ProtectedRoute auth={auth} adminOnly={true}>
          <AdminStudents auth={auth} />
        </ProtectedRoute>
      } />
      <Route path="/admin/certificates" element={
        <ProtectedRoute auth={auth} adminOnly={true}>
          <AdminCertificates auth={auth} />
        </ProtectedRoute>
      } />
      <Route path="/admin/certificate-designer" element={
        <ProtectedRoute auth={auth} adminOnly={true}>
          <AdminCertificateDesigner auth={auth} />
        </ProtectedRoute>
      } />
    </Routes>
  );
}

function App() {
  return (
    <div className="App min-h-screen bg-background">
      <Toaster position="top-right" />
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </div>
  );
}

export default App;
