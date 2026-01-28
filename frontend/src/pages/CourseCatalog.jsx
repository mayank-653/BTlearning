import { useState, useEffect } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { 
  GraduationCap, 
  Search, 
  Filter,
  Clock,
  BookOpen,
  Star,
  Menu,
  X,
  Users
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import axios from "axios";
import { API } from "../App";

export default function CourseCatalog({ auth }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchCategories();
    fetchCourses();
  }, [category]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  const fetchCourses = async () => {
    setLoading(true);
    try {
      let url = `${API}/courses`;
      const params = new URLSearchParams();
      if (category && category !== 'all') params.append('category', category);
      if (search) params.append('search', search);
      if (params.toString()) url += `?${params.toString()}`;
      
      const response = await axios.get(url);
      setCourses(response.data);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCourses();
  };

  const filteredCourses = search 
    ? courses.filter(c => 
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.description?.toLowerCase().includes(search.toLowerCase())
      )
    : courses;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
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
              <Link to="/courses" className="text-[#0F52BA] font-medium">
                Courses
              </Link>
              <Link to="/verify/search" className="text-[#64748B] hover:text-[#0F52BA] transition-colors">
                Verify Certificate
              </Link>
              {auth.user ? (
                <Button 
                  onClick={() => navigate(auth.user.role === 'admin' ? '/admin/dashboard' : '/dashboard')}
                  className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white"
                >
                  Dashboard
                </Button>
              ) : (
                <Button 
                  onClick={() => navigate('/login')}
                  className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white"
                >
                  Login
                </Button>
              )}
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
              <Link to="/courses" className="block text-[#0F52BA] font-medium py-2">Courses</Link>
              <Link to="/verify/search" className="block text-[#64748B] py-2">Verify Certificate</Link>
              {auth.user ? (
                <Button onClick={() => navigate('/dashboard')} className="w-full bg-[#0F52BA] text-white">
                  Dashboard
                </Button>
              ) : (
                <Button onClick={() => navigate('/login')} className="w-full bg-[#0F52BA] text-white">
                  Login
                </Button>
              )}
            </div>
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: 'Outfit' }}>
            Explore Courses
          </h1>
          <p className="text-[#64748B]">Find the perfect course to advance your career</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] mb-8 animate-slide-up stagger-1">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
              <Input
                placeholder="Search courses..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="search-input"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full md:w-[200px]" data-testid="category-filter">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="submit" className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white" data-testid="search-btn">
              Search
            </Button>
          </form>
        </div>

        {/* Results */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-[#64748B]">
            Showing <span className="font-medium text-[#0F172A]">{filteredCourses.length}</span> courses
          </p>
        </div>

        {/* Courses Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0F52BA]"></div>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="bg-white rounded-xl p-12 border border-[#E2E8F0] text-center">
            <BookOpen className="h-12 w-12 text-[#CBD5E1] mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-[#0F172A] mb-2" style={{ fontFamily: 'Outfit' }}>
              No courses found
            </h3>
            <p className="text-[#64748B]">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course, idx) => (
              <div 
                key={course.course_id}
                className="bg-white rounded-xl overflow-hidden border border-[#E2E8F0] card-hover animate-slide-up"
                style={{ animationDelay: `${idx * 0.05}s` }}
                data-testid={`course-card-${idx}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={course.image_url}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-[#0F52BA]">
                      {course.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      course.difficulty === 'Beginner' ? 'bg-[#D1FAE5] text-[#059669]' :
                      course.difficulty === 'Intermediate' ? 'bg-[#FEF3C7] text-[#D97706]' :
                      'bg-[#FEE2E2] text-[#DC2626]'
                    }`}>
                      {course.difficulty}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-[#0F172A] mb-2 line-clamp-1" style={{ fontFamily: 'Outfit' }}>
                    {course.title}
                  </h3>
                  <p className="text-sm text-[#64748B] mb-4 line-clamp-2">
                    {course.short_description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-[#64748B] mb-4">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {course.duration_hours}h
                    </span>
                    <span className="flex items-center">
                      <BookOpen className="h-4 w-4 mr-1" />
                      {course.total_lessons} lessons
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {course.total_enrolled || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-[#0F52BA]" style={{ fontFamily: 'Outfit' }}>
                      ₹{course.price?.toLocaleString()}
                    </span>
                    <Button 
                      onClick={() => navigate(`/courses/${course.course_id}`)}
                      className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white btn-press"
                      data-testid={`view-course-btn-${idx}`}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
