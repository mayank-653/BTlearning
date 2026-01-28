import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { 
  GraduationCap, 
  BookOpen, 
  Award, 
  Clock,
  PlayCircle,
  CheckCircle,
  ArrowRight,
  LogOut,
  User,
  Menu,
  X
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { toast } from "sonner";
import axios from "axios";
import { API } from "../App";

export default function StudentDashboard({ auth }) {
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("bt_token");
      const [enrollRes, certRes] = await Promise.all([
        axios.get(`${API}/enrollments`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API}/certificates`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setEnrollments(enrollRes.data);
      setCertificates(certRes.data);
    } catch (error) {
      toast.error("Failed to load dashboard data");
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await auth.logout();
    navigate('/');
  };

  const stats = [
    { label: "Enrolled Courses", value: enrollments.length, icon: BookOpen, color: "text-[#0F52BA]", bg: "bg-[#E0F2FE]" },
    { label: "Completed", value: enrollments.filter(e => e.is_completed).length, icon: CheckCircle, color: "text-[#00A896]", bg: "bg-[#D1FAE5]" },
    { label: "Certificates", value: certificates.length, icon: Award, color: "text-[#F59E0B]", bg: "bg-[#FEF3C7]" },
    { label: "In Progress", value: enrollments.filter(e => !e.is_completed).length, icon: Clock, color: "text-[#8B5CF6]", bg: "bg-[#EDE9FE]" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0F52BA]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]" data-testid="student-dashboard">
      {/* Navigation */}
      <nav className="glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-[#0F52BA]" />
              <span className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
                BT Academy
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-6">
              <Link to="/courses" className="text-[#64748B] hover:text-[#0F52BA] transition-colors">
                Browse Courses
              </Link>
              <Link to="/dashboard" className="text-[#0F52BA] font-medium">
                My Dashboard
              </Link>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2" data-testid="user-menu-btn">
                    <div className="w-8 h-8 rounded-full bg-[#0F52BA] flex items-center justify-center text-white">
                      {auth.user?.picture ? (
                        <img src={auth.user.picture} alt="" className="w-8 h-8 rounded-full" />
                      ) : (
                        <User className="h-4 w-4" />
                      )}
                    </div>
                    <span className="hidden lg:inline text-[#0F172A]">{auth.user?.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600" data-testid="logout-btn">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <Link to="/courses" className="block text-[#64748B] py-2">Browse Courses</Link>
              <Link to="/dashboard" className="block text-[#0F52BA] font-medium py-2">My Dashboard</Link>
              <Button onClick={handleLogout} variant="outline" className="w-full text-red-600">
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            </div>
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
            Welcome back, {auth.user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-[#64748B] mt-1">Continue your learning journey</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-xl p-5 border border-[#E2E8F0] animate-slide-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>{stat.value}</p>
              <p className="text-sm text-[#64748B]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* My Courses Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
              My Courses
            </h2>
            <Button 
              variant="outline" 
              onClick={() => navigate('/courses')}
              className="border-[#0F52BA] text-[#0F52BA]"
            >
              Browse More
            </Button>
          </div>

          {enrollments.length === 0 ? (
            <div className="bg-white rounded-xl p-12 border border-[#E2E8F0] text-center">
              <BookOpen className="h-12 w-12 text-[#CBD5E1] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#0F172A] mb-2" style={{ fontFamily: 'Outfit' }}>
                No courses yet
              </h3>
              <p className="text-[#64748B] mb-6">Start your learning journey by enrolling in a course</p>
              <Button 
                onClick={() => navigate('/courses')}
                className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white"
                data-testid="browse-courses-btn"
              >
                Browse Courses <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrollments.map((enrollment, idx) => (
                <div 
                  key={enrollment.enrollment_id}
                  className="bg-white rounded-xl overflow-hidden border border-[#E2E8F0] card-hover animate-slide-up"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                  data-testid={`enrollment-card-${idx}`}
                >
                  <div className="relative h-40">
                    <img 
                      src={enrollment.course?.image_url}
                      alt={enrollment.course?.title}
                      className="w-full h-full object-cover"
                    />
                    {enrollment.is_completed && (
                      <div className="absolute top-3 right-3 px-3 py-1 bg-[#00A896] text-white rounded-full text-xs font-medium flex items-center">
                        <CheckCircle className="h-3 w-3 mr-1" /> Completed
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-[#0F172A] mb-2 line-clamp-1" style={{ fontFamily: 'Outfit' }}>
                      {enrollment.course?.title}
                    </h3>
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-[#64748B] mb-1">
                        <span>Progress</span>
                        <span>{Math.round(enrollment.progress || 0)}%</span>
                      </div>
                      <Progress value={enrollment.progress || 0} className="h-2" />
                    </div>
                    <div className="flex items-center justify-between text-sm text-[#64748B] mb-4">
                      <span className="flex items-center">
                        <PlayCircle className="h-4 w-4 mr-1" />
                        {enrollment.completed_lessons?.length || 0}/{enrollment.course?.lessons?.length || 0} lessons
                      </span>
                    </div>
                    <Button 
                      onClick={() => navigate(`/learn/${enrollment.course_id}`)}
                      className="w-full bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white btn-press"
                      data-testid={`continue-learning-btn-${idx}`}
                    >
                      {enrollment.is_completed ? 'Review Course' : 'Continue Learning'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Certificates Section */}
        {certificates.length > 0 && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
                My Certificates
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((cert, idx) => (
                <div 
                  key={cert.certificate_id}
                  className="bg-white rounded-xl p-6 border border-[#E2E8F0] card-hover animate-slide-up"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                  data-testid={`certificate-card-${idx}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-[#FEF3C7] flex items-center justify-center">
                      <Award className="h-6 w-6 text-[#F59E0B]" />
                    </div>
                    <span className="px-2 py-1 bg-[#D1FAE5] text-[#059669] text-xs font-medium rounded-full">
                      Verified
                    </span>
                  </div>
                  <h3 className="font-semibold text-[#0F172A] mb-1" style={{ fontFamily: 'Outfit' }}>
                    {cert.course_title}
                  </h3>
                  <p className="text-sm text-[#64748B] mb-3">
                    Completed: {new Date(cert.completion_date).toLocaleDateString()}
                  </p>
                  <p className="text-xs font-mono text-[#64748B] bg-[#F1F5F9] px-2 py-1 rounded mb-4">
                    {cert.certificate_number}
                  </p>
                  <Button 
                    onClick={() => navigate(`/certificate/${cert.certificate_id}`)}
                    variant="outline"
                    className="w-full border-[#0F52BA] text-[#0F52BA]"
                    data-testid={`view-certificate-btn-${idx}`}
                  >
                    View Certificate
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
