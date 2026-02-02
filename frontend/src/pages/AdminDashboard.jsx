import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Button } from "../components/ui/button";
import { 
  GraduationCap, 
  LayoutDashboard,
  BookOpen,
  Users,
  Award,
  LogOut,
  Menu,
  X,
  TrendingUp,
  DollarSign,
  UserPlus,
  Tag
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { toast } from "sonner";
import axios from "axios";
import { API } from "../App";

export default function AdminDashboard({ auth }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem("bt_token");
      const response = await axios.get(`${API}/admin/analytics`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAnalytics(response.data);
    } catch (error) {
      toast.error("Failed to load analytics");
    }
    setLoading(false);
  };

  const handleSeedCourses = async () => {
    setSeeding(true);
    try {
      const token = localStorage.getItem("bt_token");
      await axios.post(`${API}/admin/seed-courses`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Courses seeded successfully!");
      fetchAnalytics();
    } catch (error) {
      toast.error("Failed to seed courses");
    }
    setSeeding(false);
  };

  const handleLogout = async () => {
    await auth.logout();
    navigate('/');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: BookOpen, label: 'Courses', path: '/admin/courses' },
    { icon: Tag, label: 'Coupons', path: '/admin/coupons' },
    { icon: Users, label: 'Students', path: '/admin/students' },
    { icon: Award, label: 'Certificates', path: '/admin/certificates' },
  ];

  const stats = analytics ? [
    { label: 'Total Students', value: analytics.total_students, icon: Users, color: 'text-[#0F52BA]', bg: 'bg-[#E0F2FE]' },
    { label: 'Total Courses', value: analytics.total_courses, icon: BookOpen, color: 'text-[#00A896]', bg: 'bg-[#D1FAE5]' },
    { label: 'Enrollments', value: analytics.total_enrollments, icon: TrendingUp, color: 'text-[#8B5CF6]', bg: 'bg-[#EDE9FE]' },
    { label: 'Revenue', value: `₹${(analytics.total_revenue || 0).toLocaleString()}`, icon: DollarSign, color: 'text-[#F59E0B]', bg: 'bg-[#FEF3C7]' },
  ] : [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0F52BA]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]" data-testid="admin-dashboard">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-[#E2E8F0] px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <Link to="/admin/dashboard" className="flex items-center space-x-2">
          <GraduationCap className="h-8 w-8 text-[#0F52BA]" />
          <span className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>Admin</span>
        </Link>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-white border-r border-[#E2E8F0] z-40 transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
          <div className="p-6 border-b border-[#E2E8F0] hidden lg:block">
            <Link to="/admin/dashboard" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-[#0F52BA]" />
              <span className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
                BT Academy
              </span>
            </Link>
          </div>

          <nav className="p-4">
            <p className="text-xs text-[#64748B] font-medium uppercase tracking-wider mb-4 px-3">
              Menu
            </p>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg mb-1 transition-colors ${
                  location.pathname === item.path
                    ? 'bg-[#E0F2FE] text-[#0F52BA]'
                    : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#E2E8F0]">
            <Button 
              variant="ghost" 
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={handleLogout}
              data-testid="admin-logout-btn"
            >
              <LogOut className="h-5 w-5 mr-3" />
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 min-h-screen">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
                Dashboard Overview
              </h1>
              <p className="text-[#64748B]">Welcome back, {auth.user?.name}</p>
            </div>
            {analytics?.total_courses === 0 && (
              <Button 
                onClick={handleSeedCourses}
                className="bg-[#00A896] hover:bg-[#00A896]/90 text-white btn-press"
                disabled={seeding}
                data-testid="seed-courses-btn"
              >
                {seeding ? 'Seeding...' : 'Seed Initial Courses'}
              </Button>
            )}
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
                <p className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
                  {stat.value}
                </p>
                <p className="text-sm text-[#64748B]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Course Stats Chart */}
            <div className="bg-white rounded-xl p-6 border border-[#E2E8F0]">
              <h2 className="text-lg font-semibold text-[#0F172A] mb-4" style={{ fontFamily: 'Outfit' }}>
                Course Enrollments
              </h2>
              {analytics?.course_stats && analytics.course_stats.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={analytics.course_stats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis 
                      dataKey="title" 
                      tick={{ fontSize: 10 }} 
                      angle={-45}
                      textAnchor="end"
                      height={100}
                    />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="enrollments" fill="#0F52BA" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-[#64748B]">
                  No enrollment data yet
                </div>
              )}
            </div>

            {/* Recent Enrollments */}
            <div className="bg-white rounded-xl p-6 border border-[#E2E8F0]">
              <h2 className="text-lg font-semibold text-[#0F172A] mb-4" style={{ fontFamily: 'Outfit' }}>
                Recent Enrollments
              </h2>
              {analytics?.recent_enrollments && analytics.recent_enrollments.length > 0 ? (
                <div className="space-y-3">
                  {analytics.recent_enrollments.slice(0, 5).map((enrollment, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-[#E0F2FE] flex items-center justify-center">
                          <UserPlus className="h-5 w-5 text-[#0F52BA]" />
                        </div>
                        <div>
                          <p className="font-medium text-[#0F172A] text-sm">
                            {enrollment.user?.name || 'Unknown'}
                          </p>
                          <p className="text-xs text-[#64748B]">
                            {enrollment.course?.title || 'Unknown Course'}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-[#64748B]">
                        {new Date(enrollment.enrolled_at).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-[#64748B]">
                  No recent enrollments
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
