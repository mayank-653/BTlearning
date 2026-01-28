import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { 
  GraduationCap, 
  BookOpen, 
  Award, 
  Users, 
  Play, 
  CheckCircle,
  ArrowRight,
  Star,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";
import { API } from "../App";

export default function Landing({ auth }) {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get(`${API}/courses`);
      setCourses(response.data.slice(0, 6));
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    }
  };

  const features = [
    { icon: BookOpen, title: "10+ Expert Courses", description: "From AI to Cloud certifications" },
    { icon: Play, title: "Video & Text Content", description: "Learn at your own pace" },
    { icon: Award, title: "Verified Certificates", description: "Unique certificate numbers" },
    { icon: Users, title: "Industry Experts", description: "Learn from the best" },
  ];

  const stats = [
    { value: "10+", label: "Courses" },
    { value: "100%", label: "Online" },
    { value: "24/7", label: "Access" },
    { value: "Verified", label: "Certificates" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Navigation */}
      <nav className="glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-[#0F52BA]" />
              <span className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit, sans-serif' }}>
                BT Academy
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/courses" className="text-[#64748B] hover:text-[#0F52BA] transition-colors font-medium">
                Courses
              </Link>
              <Link to="/verify/search" className="text-[#64748B] hover:text-[#0F52BA] transition-colors font-medium">
                Verify Certificate
              </Link>
              {auth.user ? (
                <Button 
                  data-testid="dashboard-btn"
                  onClick={() => navigate(auth.user.role === 'admin' ? '/admin/dashboard' : '/dashboard')}
                  className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white btn-press"
                >
                  Dashboard
                </Button>
              ) : (
                <div className="flex items-center space-x-3">
                  <Button 
                    data-testid="login-btn"
                    variant="outline" 
                    onClick={() => navigate('/login')}
                    className="border-[#0F52BA] text-[#0F52BA] hover:bg-[#0F52BA]/5"
                  >
                    Login
                  </Button>
                  <Button 
                    data-testid="signup-btn"
                    onClick={() => navigate('/login?tab=signup')}
                    className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white btn-press"
                  >
                    Sign Up
                  </Button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t animate-slide-down">
            <div className="px-4 py-4 space-y-3">
              <Link to="/courses" className="block text-[#64748B] hover:text-[#0F52BA] py-2">
                Courses
              </Link>
              <Link to="/verify/search" className="block text-[#64748B] hover:text-[#0F52BA] py-2">
                Verify Certificate
              </Link>
              {auth.user ? (
                <Button 
                  onClick={() => navigate(auth.user.role === 'admin' ? '/admin/dashboard' : '/dashboard')}
                  className="w-full bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white"
                >
                  Dashboard
                </Button>
              ) : (
                <div className="space-y-2">
                  <Button variant="outline" onClick={() => navigate('/login')} className="w-full">
                    Login
                  </Button>
                  <Button onClick={() => navigate('/login?tab=signup')} className="w-full bg-[#0F52BA] text-white">
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <span className="inline-block px-4 py-1.5 bg-[#E0F2FE] text-[#0F52BA] rounded-full text-sm font-medium mb-6">
                🚀 Start Learning Today
              </span>
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] leading-tight mb-6"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Unlock Your <span className="text-[#0F52BA]">Potential</span> with Expert-Led Courses
              </h1>
              <p className="text-lg text-[#64748B] mb-8 max-w-xl">
                From AI fundamentals to cloud certifications, gain industry-relevant skills and earn verified certificates that boost your career.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  data-testid="explore-courses-btn"
                  onClick={() => navigate('/courses')}
                  className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white px-8 py-6 text-lg btn-press"
                >
                  Explore Courses <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => navigate('/verify/search')}
                  className="border-[#E2E8F0] text-[#0F172A] px-8 py-6 text-lg hover:bg-[#F1F5F9]"
                >
                  Verify Certificate
                </Button>
              </div>
            </div>

            <div className="relative animate-slide-up stagger-2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1758874384930-6e1452bb9c71"
                  alt="Students learning"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center space-x-4 bg-white/90 backdrop-blur-sm rounded-xl p-4">
                    <div className="bg-[#00A896] rounded-full p-3">
                      <Play className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0F172A]">Start Your Journey</p>
                      <p className="text-sm text-[#64748B]">10+ Professional Courses</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#0F52BA] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                <p className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: 'Outfit' }}>{stat.value}</p>
                <p className="text-[#E0F2FE] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: 'Outfit' }}>
              Why Choose BT Academy?
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              We provide comprehensive learning experiences with industry-recognized certifications
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-xl p-6 border border-[#E2E8F0] card-hover animate-slide-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-[#E0F2FE] flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-[#0F52BA]" />
                </div>
                <h3 className="font-semibold text-[#0F172A] mb-2" style={{ fontFamily: 'Outfit' }}>
                  {feature.title}
                </h3>
                <p className="text-sm text-[#64748B]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview Section */}
      <section className="py-16 lg:py-24 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: 'Outfit' }}>
                Popular Courses
              </h2>
              <p className="text-[#64748B]">Start learning with our top-rated courses</p>
            </div>
            <Button 
              variant="outline"
              onClick={() => navigate('/courses')}
              className="hidden md:flex border-[#0F52BA] text-[#0F52BA] hover:bg-[#0F52BA]/5"
            >
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, idx) => (
              <div 
                key={course.course_id}
                className="bg-white rounded-xl overflow-hidden border border-[#E2E8F0] card-hover animate-slide-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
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
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-[#0F172A] mb-2 line-clamp-1" style={{ fontFamily: 'Outfit' }}>
                    {course.title}
                  </h3>
                  <p className="text-sm text-[#64748B] mb-4 line-clamp-2">
                    {course.short_description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm text-[#64748B]">{course.difficulty}</span>
                    </div>
                    <span className="font-bold text-[#0F52BA]" style={{ fontFamily: 'Outfit' }}>
                      ₹{course.price?.toLocaleString()}
                    </span>
                  </div>
                  <Button 
                    onClick={() => navigate(`/courses/${course.course_id}`)}
                    className="w-full mt-4 bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white btn-press"
                    data-testid={`view-course-btn-${idx}`}
                  >
                    View Course
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <Button 
            onClick={() => navigate('/courses')}
            className="w-full md:hidden mt-6 bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white"
          >
            View All Courses <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F52BA] rounded-2xl p-8 lg:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit' }}>
                Ready to Start Your Learning Journey?
              </h2>
              <p className="text-[#E0F2FE] mb-8 max-w-2xl mx-auto">
                Join thousands of learners who have transformed their careers with our expert-led courses. Start today and get certified!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button 
                  onClick={() => navigate('/login?tab=signup')}
                  className="bg-white text-[#0F52BA] hover:bg-white/90 px-8 py-6 text-lg btn-press"
                  data-testid="cta-signup-btn"
                >
                  Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => navigate('/courses')}
                  className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg"
                >
                  Browse Courses
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F172A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <GraduationCap className="h-8 w-8 text-[#00A896]" />
                <span className="text-xl font-bold" style={{ fontFamily: 'Outfit' }}>BT Academy</span>
              </div>
              <p className="text-[#94A3B8] text-sm">
                Empowering learners with industry-relevant skills and verified certifications.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4" style={{ fontFamily: 'Outfit' }}>Quick Links</h4>
              <ul className="space-y-2 text-[#94A3B8] text-sm">
                <li><Link to="/courses" className="hover:text-white transition-colors">All Courses</Link></li>
                <li><Link to="/verify/search" className="hover:text-white transition-colors">Verify Certificate</Link></li>
                <li><Link to="/login" className="hover:text-white transition-colors">Student Login</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4" style={{ fontFamily: 'Outfit' }}>Categories</h4>
              <ul className="space-y-2 text-[#94A3B8] text-sm">
                <li><Link to="/courses?category=Artificial+Intelligence" className="hover:text-white transition-colors">Artificial Intelligence</Link></li>
                <li><Link to="/courses?category=Cloud+Computing" className="hover:text-white transition-colors">Cloud Computing</Link></li>
                <li><Link to="/courses?category=Data+Science" className="hover:text-white transition-colors">Data Science</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4" style={{ fontFamily: 'Outfit' }}>Contact</h4>
              <ul className="space-y-2 text-[#94A3B8] text-sm">
                <li>support@btacademy.com</li>
                <li>+91 1234567890</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#334155] mt-8 pt-8 text-center text-[#94A3B8] text-sm">
            <p>© {new Date().getFullYear()} BT Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
