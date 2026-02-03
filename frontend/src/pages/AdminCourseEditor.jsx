import { useState, useEffect } from "react";
import { useNavigate, useParams, Link, useLocation } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { 
  GraduationCap, 
  LayoutDashboard,
  BookOpen,
  Users,
  Award,
  LogOut,
  Menu,
  X,
  Plus,
  Edit,
  Trash2,
  ArrowLeft,
  Loader2,
  Tag,
  GripVertical,
  Play,
  FileText,
  Video,
  Link as LinkIcon,
  Save,
  Clock
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { toast } from "sonner";
import axios from "axios";
import { API } from "../App";

export default function AdminCourseEditor({ auth }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [lessonDialogOpen, setLessonDialogOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savingCourse, setSavingCourse] = useState(false);

  const [lessonForm, setLessonForm] = useState({
    title: '',
    description: '',
    video_type: 'embed',
    video_url: '',
    duration_minutes: 30
  });

  const [courseForm, setCourseForm] = useState({
    title: '',
    short_description: '',
    description: '',
    price: 0,
    image_url: '',
    category: '',
    difficulty: 'Beginner',
    duration_hours: 0,
    is_published: true
  });

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  const fetchCourse = async () => {
    try {
      const token = localStorage.getItem("bt_token");
      const response = await axios.get(`${API}/courses/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCourse(response.data);
      setCourseForm({
        title: response.data.title,
        short_description: response.data.short_description,
        description: response.data.description,
        price: response.data.price,
        image_url: response.data.image_url,
        category: response.data.category,
        difficulty: response.data.difficulty,
        duration_hours: response.data.duration_hours,
        is_published: response.data.is_published
      });
    } catch (error) {
      toast.error("Failed to load course");
      navigate('/admin/courses');
    }
    setLoading(false);
  };

  const handleSaveCourse = async () => {
    setSavingCourse(true);
    try {
      const token = localStorage.getItem("bt_token");
      await axios.put(`${API}/admin/courses/${courseId}`, courseForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Course updated successfully");
      fetchCourse();
    } catch (error) {
      toast.error("Failed to update course");
    }
    setSavingCourse(false);
  };

  const handleAddLesson = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const token = localStorage.getItem("bt_token");
      
      if (editingLesson) {
        // Update existing lesson
        await axios.put(`${API}/admin/courses/${courseId}/lessons/${editingLesson.lesson_id}`, lessonForm, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Lesson updated successfully");
      } else {
        // Add new lesson
        await axios.post(`${API}/admin/courses/${courseId}/lessons`, lessonForm, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Lesson added successfully");
      }
      
      setLessonDialogOpen(false);
      setEditingLesson(null);
      resetLessonForm();
      fetchCourse();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to save lesson");
    }
    setSaving(false);
  };

  const handleEditLesson = (lesson) => {
    setEditingLesson(lesson);
    setLessonForm({
      title: lesson.title,
      description: lesson.description,
      video_type: lesson.video_type,
      video_url: lesson.video_url,
      duration_minutes: lesson.duration_minutes
    });
    setLessonDialogOpen(true);
  };

  const handleDeleteLesson = async (lessonId) => {
    if (!window.confirm("Are you sure you want to delete this lesson?")) return;

    try {
      const token = localStorage.getItem("bt_token");
      await axios.delete(`${API}/admin/courses/${courseId}/lessons/${lessonId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Lesson deleted successfully");
      fetchCourse();
    } catch (error) {
      toast.error("Failed to delete lesson");
    }
  };

  const resetLessonForm = () => {
    setLessonForm({
      title: '',
      description: '',
      video_type: 'embed',
      video_url: '',
      duration_minutes: 30
    });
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

  const categories = [
    'Artificial Intelligence',
    'Machine Learning',
    'Data Science',
    'Data Analytics',
    'Web Development',
    'Cloud Computing',
    'Marketing',
    'Computer Basics'
  ];

  const totalDuration = course?.lessons?.reduce((acc, l) => acc + (l.duration_minutes || 0), 0) || 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0F52BA]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]" data-testid="admin-course-editor">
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
                  location.pathname.startsWith(item.path)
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
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/admin/courses')}
                className="text-[#64748B]"
              >
                <ArrowLeft className="h-4 w-4 mr-2" /> Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
                  Edit Course
                </h1>
                <p className="text-[#64748B]">{course?.title}</p>
              </div>
            </div>
            <Button 
              onClick={handleSaveCourse}
              className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white"
              disabled={savingCourse}
              data-testid="save-course-btn"
            >
              {savingCourse ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
              Save Changes
            </Button>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Course Details Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Info */}
              <div className="bg-white rounded-xl p-6 border border-[#E2E8F0]">
                <h2 className="text-lg font-semibold text-[#0F172A] mb-4" style={{ fontFamily: 'Outfit' }}>
                  Course Information
                </h2>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input
                      value={courseForm.title}
                      onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                      data-testid="course-title-input"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Short Description</Label>
                    <Input
                      value={courseForm.short_description}
                      onChange={(e) => setCourseForm({ ...courseForm, short_description: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Full Description</Label>
                    <Textarea
                      value={courseForm.description}
                      onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                      rows={4}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Price (₹)</Label>
                      <Input
                        type="number"
                        value={courseForm.price}
                        onChange={(e) => setCourseForm({ ...courseForm, price: parseFloat(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Duration (hours)</Label>
                      <Input
                        type="number"
                        value={courseForm.duration_hours}
                        onChange={(e) => setCourseForm({ ...courseForm, duration_hours: parseInt(e.target.value) })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Cover Image URL</Label>
                    <Input
                      value={courseForm.image_url}
                      onChange={(e) => setCourseForm({ ...courseForm, image_url: e.target.value })}
                      placeholder="https://..."
                    />
                    {courseForm.image_url && (
                      <img src={courseForm.image_url} alt="Preview" className="mt-2 h-32 w-full object-cover rounded-lg" />
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select value={courseForm.category} onValueChange={(val) => setCourseForm({ ...courseForm, category: val })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Difficulty</Label>
                      <Select value={courseForm.difficulty} onValueChange={(val) => setCourseForm({ ...courseForm, difficulty: val })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Beginner">Beginner</SelectItem>
                          <SelectItem value="Intermediate">Intermediate</SelectItem>
                          <SelectItem value="Advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lessons Section */}
              <div className="bg-white rounded-xl p-6 border border-[#E2E8F0]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
                      Course Content
                    </h2>
                    <p className="text-sm text-[#64748B]">
                      {course?.lessons?.length || 0} lessons • {Math.floor(totalDuration / 60)}h {totalDuration % 60}m total
                    </p>
                  </div>
                  <Button 
                    onClick={() => {
                      setEditingLesson(null);
                      resetLessonForm();
                      setLessonDialogOpen(true);
                    }}
                    className="bg-[#00A896] hover:bg-[#00A896]/90 text-white"
                    data-testid="add-lesson-btn"
                  >
                    <Plus className="h-4 w-4 mr-2" /> Add Lesson
                  </Button>
                </div>

                {/* Lessons List */}
                <div className="space-y-3">
                  {course?.lessons?.length === 0 ? (
                    <div className="text-center py-8 text-[#64748B]">
                      <Video className="h-12 w-12 mx-auto mb-3 text-[#CBD5E1]" />
                      <p>No lessons yet</p>
                      <p className="text-sm">Add your first lesson to get started</p>
                    </div>
                  ) : (
                    course?.lessons?.map((lesson, idx) => (
                      <div 
                        key={lesson.lesson_id}
                        className="flex items-center p-4 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] hover:border-[#0F52BA] transition-colors group"
                        data-testid={`lesson-item-${idx}`}
                      >
                        <div className="flex items-center space-x-3 flex-1">
                          <div className="w-8 h-8 rounded-full bg-[#E0F2FE] flex items-center justify-center text-[#0F52BA] font-medium">
                            {idx + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-[#0F172A] truncate">{lesson.title}</p>
                            <div className="flex items-center space-x-3 text-sm text-[#64748B]">
                              <span className="flex items-center">
                                {lesson.video_type === 'embed' ? (
                                  <LinkIcon className="h-3 w-3 mr-1" />
                                ) : (
                                  <Video className="h-3 w-3 mr-1" />
                                )}
                                {lesson.video_type === 'embed' ? 'Embedded' : 'Uploaded'}
                              </span>
                              <span className="flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                {lesson.duration_minutes} min
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleEditLesson(lesson)}
                            data-testid={`edit-lesson-${idx}`}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleDeleteLesson(lesson.lesson_id)}
                            data-testid={`delete-lesson-${idx}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-6">
              {/* Course Preview */}
              <div className="bg-white rounded-xl overflow-hidden border border-[#E2E8F0]">
                <img 
                  src={course?.image_url} 
                  alt={course?.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-[#0F172A] mb-2">{course?.title}</h3>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#64748B]">{course?.category}</span>
                    <span className="font-bold text-[#0F52BA]">₹{course?.price?.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-white rounded-xl p-4 border border-[#E2E8F0]">
                <h3 className="font-semibold text-[#0F172A] mb-3" style={{ fontFamily: 'Outfit' }}>
                  Course Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Lessons</span>
                    <span className="font-medium text-[#0F172A]">{course?.lessons?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Total Duration</span>
                    <span className="font-medium text-[#0F172A]">{Math.floor(totalDuration / 60)}h {totalDuration % 60}m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Enrolled</span>
                    <span className="font-medium text-[#0F172A]">{course?.total_enrolled || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Status</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      course?.is_published ? 'bg-[#D1FAE5] text-[#059669]' : 'bg-[#FEE2E2] text-[#DC2626]'
                    }`}>
                      {course?.is_published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="bg-white rounded-xl p-4 border border-[#E2E8F0]">
                <Button 
                  variant="outline"
                  className="w-full mb-2"
                  onClick={() => window.open(`/courses/${courseId}`, '_blank')}
                >
                  <Play className="h-4 w-4 mr-2" /> Preview Course
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Lesson Dialog */}
      <Dialog open={lessonDialogOpen} onOpenChange={(open) => {
        setLessonDialogOpen(open);
        if (!open) {
          setEditingLesson(null);
          resetLessonForm();
        }
      }}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle style={{ fontFamily: 'Outfit' }}>
              {editingLesson ? 'Edit Lesson' : 'Add New Lesson'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddLesson} className="space-y-4">
            <div className="space-y-2">
              <Label>Lesson Title</Label>
              <Input
                value={lessonForm.title}
                onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
                placeholder="e.g., Introduction to the Course"
                required
                data-testid="lesson-title-input"
              />
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={lessonForm.description}
                onChange={(e) => setLessonForm({ ...lessonForm, description: e.target.value })}
                placeholder="What will students learn in this lesson?"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Video Type</Label>
                <Select value={lessonForm.video_type} onValueChange={(val) => setLessonForm({ ...lessonForm, video_type: val })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="embed">
                      <div className="flex items-center">
                        <LinkIcon className="h-4 w-4 mr-2" /> Embed URL
                      </div>
                    </SelectItem>
                    <SelectItem value="upload">
                      <div className="flex items-center">
                        <Video className="h-4 w-4 mr-2" /> Direct URL
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Duration (minutes)</Label>
                <Input
                  type="number"
                  value={lessonForm.duration_minutes}
                  onChange={(e) => setLessonForm({ ...lessonForm, duration_minutes: parseInt(e.target.value) || 0 })}
                  min="1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>
                {lessonForm.video_type === 'embed' ? 'Video URL (YouTube, Vimeo, etc.)' : 'Direct Video URL'}
              </Label>
              <Input
                value={lessonForm.video_url}
                onChange={(e) => setLessonForm({ ...lessonForm, video_url: e.target.value })}
                placeholder={lessonForm.video_type === 'embed' 
                  ? 'https://www.youtube.com/watch?v=...' 
                  : 'https://example.com/video.mp4'
                }
                required
                data-testid="lesson-video-input"
              />
              <p className="text-xs text-[#64748B]">
                {lessonForm.video_type === 'embed' 
                  ? 'Supports YouTube, Vimeo, and other embeddable video platforms'
                  : 'Direct link to video file (MP4, WebM, etc.)'
                }
              </p>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="outline" onClick={() => setLessonDialogOpen(false)}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white"
                disabled={saving}
                data-testid="save-lesson-btn"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                {editingLesson ? 'Update Lesson' : 'Add Lesson'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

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
