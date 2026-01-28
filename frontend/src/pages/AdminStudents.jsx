import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { 
  GraduationCap, 
  LayoutDashboard,
  BookOpen,
  Users,
  Award,
  LogOut,
  Menu,
  X,
  Search,
  Mail
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { toast } from "sonner";
import axios from "axios";
import { API } from "../App";

export default function AdminStudents({ auth }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [students, setStudents] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('students');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("bt_token");
      const [studentsRes, enrollmentsRes] = await Promise.all([
        axios.get(`${API}/admin/students`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API}/admin/enrollments`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setStudents(studentsRes.data);
      setEnrollments(enrollmentsRes.data);
    } catch (error) {
      toast.error("Failed to load data");
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await auth.logout();
    navigate('/');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: BookOpen, label: 'Courses', path: '/admin/courses' },
    { icon: Users, label: 'Students', path: '/admin/students' },
    { icon: Award, label: 'Certificates', path: '/admin/certificates' },
  ];

  const filteredStudents = students.filter(student => 
    student.name?.toLowerCase().includes(search.toLowerCase()) ||
    student.email?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredEnrollments = enrollments.filter(enrollment => 
    enrollment.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
    enrollment.course?.title?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0F52BA]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]" data-testid="admin-students">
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
            <p className="text-xs text-[#64748B] font-medium uppercase tracking-wider mb-4 px-3">Menu</p>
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
            >
              <LogOut className="h-5 w-5 mr-3" />
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 min-h-screen">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
              Students & Enrollments
            </h1>
            <p className="text-[#64748B]">{students.length} students, {enrollments.length} enrollments</p>
          </div>

          {/* Tabs */}
          <div className="flex space-x-2 mb-6">
            <Button
              variant={tab === 'students' ? 'default' : 'outline'}
              onClick={() => setTab('students')}
              className={tab === 'students' ? 'bg-[#0F52BA]' : ''}
            >
              Students
            </Button>
            <Button
              variant={tab === 'enrollments' ? 'default' : 'outline'}
              onClick={() => setTab('enrollments')}
              className={tab === 'enrollments' ? 'bg-[#0F52BA]' : ''}
            >
              Enrollments
            </Button>
          </div>

          {/* Search */}
          <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
              <Input
                placeholder={tab === 'students' ? "Search students..." : "Search enrollments..."}
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Students Table */}
          {tab === 'students' && (
            <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead className="hidden md:table-cell">Email</TableHead>
                    <TableHead className="hidden lg:table-cell">Joined</TableHead>
                    <TableHead>Enrollments</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.user_id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-[#E0F2FE] flex items-center justify-center">
                            {student.picture ? (
                              <img src={student.picture} alt="" className="w-10 h-10 rounded-full" />
                            ) : (
                              <Users className="h-5 w-5 text-[#0F52BA]" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-[#0F172A]">{student.name}</p>
                            <p className="text-xs text-[#64748B] md:hidden">{student.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="flex items-center text-[#64748B]">
                          <Mail className="h-4 w-4 mr-2" />
                          {student.email}
                        </div>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-[#64748B]">
                        {new Date(student.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <span className="px-2 py-1 bg-[#E0F2FE] text-[#0F52BA] rounded-full text-sm font-medium">
                          {student.total_enrollments || 0}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {filteredStudents.length === 0 && (
                <div className="p-12 text-center text-[#64748B]">
                  <Users className="h-12 w-12 mx-auto mb-4 text-[#CBD5E1]" />
                  <p>No students found</p>
                </div>
              )}
            </div>
          )}

          {/* Enrollments Table */}
          {tab === 'enrollments' && (
            <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead className="hidden md:table-cell">Progress</TableHead>
                    <TableHead className="hidden lg:table-cell">Enrolled</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEnrollments.map((enrollment) => (
                    <TableRow key={enrollment.enrollment_id}>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 rounded-full bg-[#E0F2FE] flex items-center justify-center">
                            <Users className="h-4 w-4 text-[#0F52BA]" />
                          </div>
                          <span className="font-medium text-[#0F172A]">{enrollment.user?.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-[#0F172A] truncate max-w-[200px]">{enrollment.course?.title}</p>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="flex items-center space-x-2">
                          <div className="w-24 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-[#0F52BA] rounded-full"
                              style={{ width: `${enrollment.progress || 0}%` }}
                            />
                          </div>
                          <span className="text-sm text-[#64748B]">{Math.round(enrollment.progress || 0)}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-[#64748B]">
                        {new Date(enrollment.enrolled_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          enrollment.is_completed 
                            ? 'bg-[#D1FAE5] text-[#059669]' 
                            : 'bg-[#FEF3C7] text-[#D97706]'
                        }`}>
                          {enrollment.is_completed ? 'Completed' : 'In Progress'}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {filteredEnrollments.length === 0 && (
                <div className="p-12 text-center text-[#64748B]">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 text-[#CBD5E1]" />
                  <p>No enrollments found</p>
                </div>
              )}
            </div>
          )}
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
