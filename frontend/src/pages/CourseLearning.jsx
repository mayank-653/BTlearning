import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { 
  GraduationCap, 
  PlayCircle,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Menu,
  X,
  Award,
  BookOpen,
  Lock
} from "lucide-react";
import { ScrollArea } from "../components/ui/scroll-area";
import { toast } from "sonner";
import axios from "axios";
import { API } from "../App";
import ReactPlayer from "react-player";

export default function CourseLearning({ auth }) {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const [enrollment, setEnrollment] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchEnrollment();
  }, [courseId]);

  const fetchEnrollment = async () => {
    try {
      const token = localStorage.getItem("bt_token");
      const response = await axios.get(`${API}/enrollments/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEnrollment(response.data);
      
      // Set first incomplete lesson as current, or first lesson
      const completedLessons = response.data.completed_lessons || [];
      const lessons = response.data.course?.lessons || [];
      const firstIncomplete = lessons.find(l => !completedLessons.includes(l.lesson_id));
      setCurrentLesson(firstIncomplete || lessons[0]);
    } catch (error) {
      toast.error("You are not enrolled in this course");
      navigate('/courses');
    }
    setLoading(false);
  };

  const handleLessonComplete = async () => {
    if (!currentLesson) return;

    try {
      const token = localStorage.getItem("bt_token");
      const response = await axios.post(`${API}/enrollments/${courseId}/progress`, {
        lesson_id: currentLesson.lesson_id
      }, { headers: { Authorization: `Bearer ${token}` } });

      // Update local state
      setEnrollment(prev => ({
        ...prev,
        progress: response.data.progress,
        completed_lessons: response.data.completed_lessons,
        is_completed: response.data.is_completed
      }));

      if (response.data.is_completed) {
        toast.success("Congratulations! You've completed the course! 🎉");
      } else {
        toast.success("Lesson completed!");
        // Move to next lesson
        const lessons = enrollment.course?.lessons || [];
        const currentIdx = lessons.findIndex(l => l.lesson_id === currentLesson.lesson_id);
        if (currentIdx < lessons.length - 1) {
          setCurrentLesson(lessons[currentIdx + 1]);
        }
      }
    } catch (error) {
      toast.error("Failed to update progress");
    }
  };

  const isLessonCompleted = (lessonId) => {
    return enrollment?.completed_lessons?.includes(lessonId);
  };

  const navigateLesson = (direction) => {
    const lessons = enrollment?.course?.lessons || [];
    const currentIdx = lessons.findIndex(l => l.lesson_id === currentLesson?.lesson_id);
    
    if (direction === 'prev' && currentIdx > 0) {
      setCurrentLesson(lessons[currentIdx - 1]);
    } else if (direction === 'next' && currentIdx < lessons.length - 1) {
      setCurrentLesson(lessons[currentIdx + 1]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0F52BA]"></div>
      </div>
    );
  }

  if (!enrollment) return null;

  const lessons = enrollment.course?.lessons || [];
  const currentIdx = lessons.findIndex(l => l.lesson_id === currentLesson?.lesson_id);

  return (
    <div className="min-h-screen bg-[#0F172A]" data-testid="course-learning-page">
      {/* Header */}
      <header className="bg-[#1E293B] border-b border-[#334155] h-16 flex items-center px-4 sticky top-0 z-50">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/dashboard')}
              className="text-[#94A3B8] hover:text-white hover:bg-[#334155]"
            >
              <ArrowLeft className="h-4 w-4 mr-2" /> Back
            </Button>
            <div className="hidden md:block">
              <h1 className="text-white font-medium truncate max-w-md" style={{ fontFamily: 'Outfit' }}>
                {enrollment.course?.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-[#94A3B8]">
              <span className="text-sm">{Math.round(enrollment.progress || 0)}% complete</span>
              <Progress value={enrollment.progress || 0} className="w-32 h-2 bg-[#334155]" />
            </div>
            
            {enrollment.is_completed && (
              <Button 
                onClick={() => {
                  // Find certificate for this course
                  navigate('/dashboard');
                }}
                className="bg-[#00A896] hover:bg-[#00A896]/90 text-white"
                data-testid="view-certificate-link"
              >
                <Award className="h-4 w-4 mr-2" /> Certificate
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-[#94A3B8] hover:text-white hover:bg-[#334155] lg:hidden"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Main Content */}
        <div className={`flex-1 flex flex-col ${sidebarOpen ? 'lg:mr-80' : ''}`}>
          {/* Video Player */}
          <div className="bg-black aspect-video w-full">
            {currentLesson?.video_url ? (
              <ReactPlayer
                url={currentLesson.video_url}
                width="100%"
                height="100%"
                controls
                playing={false}
                config={{
                  youtube: {
                    playerVars: { showinfo: 1, modestbranding: 1 }
                  }
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#64748B]">
                <BookOpen className="h-12 w-12" />
              </div>
            )}
          </div>

          {/* Lesson Info */}
          <div className="flex-1 overflow-auto p-6 bg-[#F8FAFC]">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-[#64748B]">
                  Lesson {currentIdx + 1} of {lessons.length}
                </span>
                {isLessonCompleted(currentLesson?.lesson_id) && (
                  <span className="flex items-center text-sm text-[#00A896]">
                    <CheckCircle className="h-4 w-4 mr-1" /> Completed
                  </span>
                )}
              </div>

              <h2 className="text-2xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: 'Outfit' }}>
                {currentLesson?.title}
              </h2>

              <p className="text-[#64748B] mb-6">
                {currentLesson?.description}
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => navigateLesson('prev')}
                  variant="outline"
                  disabled={currentIdx === 0}
                  className="border-[#E2E8F0]"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" /> Previous
                </Button>

                {!isLessonCompleted(currentLesson?.lesson_id) ? (
                  <Button
                    onClick={handleLessonComplete}
                    className="bg-[#00A896] hover:bg-[#00A896]/90 text-white btn-press"
                    data-testid="mark-complete-btn"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" /> Mark as Complete
                  </Button>
                ) : (
                  <Button
                    onClick={() => navigateLesson('next')}
                    disabled={currentIdx === lessons.length - 1}
                    className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white btn-press"
                    data-testid="next-lesson-btn"
                  >
                    Next Lesson <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Lesson List */}
        <aside 
          className={`fixed lg:relative right-0 top-16 h-[calc(100vh-64px)] w-80 bg-white border-l border-[#E2E8F0] transform transition-transform duration-300 z-40 ${
            sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0 lg:hidden'
          }`}
        >
          <div className="p-4 border-b border-[#E2E8F0]">
            <h3 className="font-semibold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
              Course Content
            </h3>
            <p className="text-sm text-[#64748B]">
              {enrollment.completed_lessons?.length || 0} / {lessons.length} completed
            </p>
          </div>

          <ScrollArea className="h-[calc(100%-80px)]">
            <div className="p-2">
              {lessons.map((lesson, idx) => {
                const isCompleted = isLessonCompleted(lesson.lesson_id);
                const isCurrent = currentLesson?.lesson_id === lesson.lesson_id;

                return (
                  <button
                    key={lesson.lesson_id}
                    onClick={() => setCurrentLesson(lesson)}
                    className={`w-full text-left p-3 rounded-lg mb-1 transition-colors ${
                      isCurrent 
                        ? 'bg-[#E0F2FE] border border-[#0F52BA]' 
                        : 'hover:bg-[#F1F5F9]'
                    }`}
                    data-testid={`lesson-item-${idx}`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        isCompleted 
                          ? 'bg-[#00A896] text-white' 
                          : isCurrent
                            ? 'bg-[#0F52BA] text-white'
                            : 'bg-[#E2E8F0] text-[#64748B]'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          <span className="text-xs font-medium">{idx + 1}</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${
                          isCurrent ? 'text-[#0F52BA]' : 'text-[#0F172A]'
                        }`}>
                          {lesson.title}
                        </p>
                        <p className="text-xs text-[#64748B]">
                          {lesson.duration_minutes} min
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </ScrollArea>
        </aside>
      </div>
    </div>
  );
}
