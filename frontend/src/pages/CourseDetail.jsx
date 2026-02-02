import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { 
  GraduationCap, 
  Clock,
  BookOpen,
  Award,
  PlayCircle,
  CheckCircle,
  Users,
  ArrowLeft,
  Menu,
  X,
  Star,
  Loader2,
  Tag,
  XCircle
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { toast } from "sonner";
import axios from "axios";
import { API } from "../App";

export default function CourseDetail({ auth }) {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(null);
  const [validatingCoupon, setValidatingCoupon] = useState(false);

  useEffect(() => {
    fetchCourse();
    if (auth.user) {
      checkEnrollment();
    }
  }, [courseId, auth.user]);

  const fetchCourse = async () => {
    try {
      const response = await axios.get(`${API}/courses/${courseId}`);
      setCourse(response.data);
    } catch (error) {
      toast.error("Failed to load course");
      navigate('/courses');
    }
    setLoading(false);
  };

  const checkEnrollment = async () => {
    try {
      const token = localStorage.getItem("bt_token");
      const response = await axios.get(`${API}/enrollments/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEnrollment(response.data);
    } catch (error) {
      // Not enrolled
    }
  };

  const validateCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error("Please enter a coupon code");
      return;
    }

    if (!auth.user) {
      toast.error("Please login to apply coupon");
      return;
    }

    setValidatingCoupon(true);
    try {
      const token = localStorage.getItem("bt_token");
      const response = await axios.post(`${API}/coupons/validate`, {
        code: couponCode,
        course_id: courseId
      }, { headers: { Authorization: `Bearer ${token}` } });

      if (response.data.valid) {
        setCouponApplied(response.data);
        toast.success(`Coupon applied! You save ₹${response.data.discount_amount}`);
      } else {
        toast.error(response.data.error || "Invalid coupon");
      }
    } catch (error) {
      toast.error(error.response?.data?.detail || "Invalid coupon code");
    }
    setValidatingCoupon(false);
  };

  const removeCoupon = () => {
    setCouponApplied(null);
    setCouponCode('');
  };

  const handleEnroll = async () => {
    if (!auth.user) {
      navigate('/login', { state: { from: `/courses/${courseId}` } });
      return;
    }

    setPaymentLoading(true);

    try {
      const token = localStorage.getItem("bt_token");
      
      // Create payment order with coupon if applied
      const orderRes = await axios.post(`${API}/payments/create-order`, {
        course_id: courseId,
        coupon_code: couponApplied?.code || null
      }, { headers: { Authorization: `Bearer ${token}` } });

      // Check if demo mode (free enrollment)
      if (orderRes.data.demo_mode) {
        toast.success("Enrolled successfully! (Demo Mode - Free)");
        navigate(`/learn/${courseId}`);
        setPaymentLoading(false);
        return;
      }

      const { order_id, amount, currency, key_id } = orderRes.data;

      // Load Razorpay
      const options = {
        key: key_id,
        amount: amount,
        currency: currency,
        name: "BT Academy",
        description: course.title,
        order_id: order_id,
        handler: async function (response) {
          try {
            // Verify payment
            await axios.post(`${API}/payments/verify`, {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              course_id: courseId,
              coupon_code: couponApplied?.code || null
            }, { headers: { Authorization: `Bearer ${token}` } });

            toast.success("Payment successful! You are now enrolled.");
            navigate(`/learn/${courseId}`);
          } catch (error) {
            toast.error("Payment verification failed");
          }
        },
        prefill: {
          name: auth.user.name,
          email: auth.user.email
        },
        theme: {
          color: "#0F52BA"
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to initiate payment");
    }

    setPaymentLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0F52BA]"></div>
      </div>
    );
  }

  if (!course) return null;

  const totalDuration = course.lessons?.reduce((acc, l) => acc + (l.duration_minutes || 0), 0) || 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Razorpay Script */}
      <script src="https://checkout.razorpay.com/v1/checkout.js"></script>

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
                Courses
              </Link>
              {auth.user ? (
                <Button 
                  onClick={() => navigate('/dashboard')}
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
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/courses')}
          className="mb-6 text-[#64748B] hover:text-[#0F172A]"
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Courses
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Image */}
            <div className="relative rounded-2xl overflow-hidden animate-slide-up">
              <img 
                src={course.image_url}
                alt={course.title}
                className="w-full h-[300px] lg:h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                    {course.category}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    course.difficulty === 'Beginner' ? 'bg-[#00A896]' :
                    course.difficulty === 'Intermediate' ? 'bg-[#F59E0B]' :
                    'bg-[#EF4444]'
                  }`}>
                    {course.difficulty}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2" style={{ fontFamily: 'Outfit' }}>
                  {course.title}
                </h1>
              </div>
            </div>

            {/* Course Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-slide-up stagger-1">
              <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] text-center">
                <Clock className="h-6 w-6 text-[#0F52BA] mx-auto mb-2" />
                <p className="text-lg font-bold text-[#0F172A]">{course.duration_hours}h</p>
                <p className="text-sm text-[#64748B]">Duration</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] text-center">
                <BookOpen className="h-6 w-6 text-[#00A896] mx-auto mb-2" />
                <p className="text-lg font-bold text-[#0F172A]">{course.lessons?.length || 0}</p>
                <p className="text-sm text-[#64748B]">Lessons</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] text-center">
                <Users className="h-6 w-6 text-[#8B5CF6] mx-auto mb-2" />
                <p className="text-lg font-bold text-[#0F172A]">{course.total_enrolled || 0}</p>
                <p className="text-sm text-[#64748B]">Students</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] text-center">
                <Award className="h-6 w-6 text-[#F59E0B] mx-auto mb-2" />
                <p className="text-lg font-bold text-[#0F172A]">Yes</p>
                <p className="text-sm text-[#64748B]">Certificate</p>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl p-6 border border-[#E2E8F0] animate-slide-up stagger-2">
              <h2 className="text-xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: 'Outfit' }}>
                About This Course
              </h2>
              <p className="text-[#64748B] leading-relaxed whitespace-pre-line">
                {course.description}
              </p>
            </div>

            {/* Curriculum */}
            <div className="bg-white rounded-xl p-6 border border-[#E2E8F0] animate-slide-up stagger-3">
              <h2 className="text-xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: 'Outfit' }}>
                Course Curriculum
              </h2>
              <p className="text-[#64748B] mb-4">
                {course.lessons?.length || 0} lessons • {Math.round(totalDuration / 60)}h {totalDuration % 60}m total
              </p>

              <Accordion type="single" collapsible className="w-full">
                {course.lessons?.map((lesson, idx) => (
                  <AccordionItem key={lesson.lesson_id} value={`lesson-${idx}`}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center space-x-3 text-left">
                        <div className="w-8 h-8 rounded-full bg-[#E0F2FE] flex items-center justify-center flex-shrink-0">
                          <PlayCircle className="h-4 w-4 text-[#0F52BA]" />
                        </div>
                        <div>
                          <p className="font-medium text-[#0F172A]">{lesson.title}</p>
                          <p className="text-sm text-[#64748B]">{lesson.duration_minutes} min</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-[#64748B] pl-11">{lesson.description}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 border border-[#E2E8F0] sticky top-24 animate-slide-up">
              <div className="text-center mb-6">
                {couponApplied ? (
                  <>
                    <p className="text-lg text-[#64748B] line-through">₹{course.price?.toLocaleString()}</p>
                    <p className="text-3xl font-bold text-[#00A896]" style={{ fontFamily: 'Outfit' }}>
                      ₹{couponApplied.final_price?.toLocaleString()}
                    </p>
                    <p className="text-sm text-[#00A896]">You save ₹{couponApplied.discount_amount}</p>
                  </>
                ) : (
                  <>
                    <p className="text-3xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
                      ₹{course.price?.toLocaleString()}
                    </p>
                    <p className="text-[#64748B]">One-time payment</p>
                  </>
                )}
              </div>

              {/* Coupon Section */}
              {!enrollment && (
                <div className="mb-4">
                  {couponApplied ? (
                    <div className="flex items-center justify-between p-3 bg-[#D1FAE5] rounded-lg">
                      <div className="flex items-center">
                        <Tag className="h-4 w-4 text-[#059669] mr-2" />
                        <span className="font-mono text-[#059669] font-medium">{couponApplied.code}</span>
                      </div>
                      <button onClick={removeCoupon} className="text-[#059669] hover:text-[#047857]">
                        <XCircle className="h-5 w-5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Coupon code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        className="flex-1 font-mono"
                        data-testid="coupon-input"
                      />
                      <Button
                        variant="outline"
                        onClick={validateCoupon}
                        disabled={validatingCoupon}
                        className="border-[#0F52BA] text-[#0F52BA]"
                        data-testid="apply-coupon-btn"
                      >
                        {validatingCoupon ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Apply'}
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {enrollment ? (
                <Button 
                  onClick={() => navigate(`/learn/${courseId}`)}
                  className="w-full bg-[#00A896] hover:bg-[#00A896]/90 text-white btn-press mb-4"
                  data-testid="continue-course-btn"
                >
                  <PlayCircle className="mr-2 h-4 w-4" />
                  Continue Learning
                </Button>
              ) : (
                <Button 
                  onClick={handleEnroll}
                  className="w-full bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white btn-press mb-4"
                  disabled={paymentLoading}
                  data-testid="enroll-btn"
                >
                  {paymentLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : null}
                  Enroll Now {couponApplied && `- ₹${couponApplied.final_price?.toLocaleString()}`}
                </Button>
              )}

              <div className="space-y-3 pt-4 border-t border-[#E2E8F0]">
                <div className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-[#00A896] mr-3" />
                  <span className="text-[#64748B]">Full lifetime access</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-[#00A896] mr-3" />
                  <span className="text-[#64748B]">Certificate on completion</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-[#00A896] mr-3" />
                  <span className="text-[#64748B]">Access on mobile and desktop</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 text-[#00A896] mr-3" />
                  <span className="text-[#64748B]">{course.lessons?.length || 0} video lessons</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
