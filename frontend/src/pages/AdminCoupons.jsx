import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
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
  Search,
  Loader2,
  Tag,
  Percent,
  DollarSign,
  Copy,
  CheckCircle,
  XCircle
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Switch } from "../components/ui/switch";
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

export default function AdminCoupons({ auth }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [coupons, setCoupons] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    code: '',
    discount_type: 'percentage',
    discount_value: 10,
    min_purchase: 0,
    max_discount: null,
    valid_from: '',
    valid_until: '',
    usage_limit: null,
    is_active: true,
    applicable_courses: []
  });

  useEffect(() => {
    fetchCoupons();
    fetchCourses();
  }, []);

  const fetchCoupons = async () => {
    try {
      const token = localStorage.getItem("bt_token");
      const response = await axios.get(`${API}/admin/coupons`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCoupons(response.data);
    } catch (error) {
      toast.error("Failed to load coupons");
    }
    setLoading(false);
  };

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("bt_token");
      const response = await axios.get(`${API}/admin/courses`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCourses(response.data);
    } catch (error) {
      console.error("Failed to load courses:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const token = localStorage.getItem("bt_token");
      const payload = {
        ...form,
        max_discount: form.max_discount || null,
        usage_limit: form.usage_limit || null,
        valid_from: form.valid_from || null,
        valid_until: form.valid_until || null
      };
      
      if (editingCoupon) {
        await axios.put(`${API}/admin/coupons/${editingCoupon.coupon_id}`, payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Coupon updated successfully");
      } else {
        await axios.post(`${API}/admin/coupons`, payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Coupon created successfully");
      }
      
      setDialogOpen(false);
      setEditingCoupon(null);
      resetForm();
      fetchCoupons();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to save coupon");
    }
    setSaving(false);
  };

  const handleEdit = (coupon) => {
    setEditingCoupon(coupon);
    setForm({
      code: coupon.code,
      discount_type: coupon.discount_type,
      discount_value: coupon.discount_value,
      min_purchase: coupon.min_purchase || 0,
      max_discount: coupon.max_discount || null,
      valid_from: coupon.valid_from?.split('T')[0] || '',
      valid_until: coupon.valid_until?.split('T')[0] || '',
      usage_limit: coupon.usage_limit || null,
      is_active: coupon.is_active,
      applicable_courses: coupon.applicable_courses || []
    });
    setDialogOpen(true);
  };

  const handleDelete = async (couponId) => {
    if (!window.confirm("Are you sure you want to delete this coupon?")) return;

    try {
      const token = localStorage.getItem("bt_token");
      await axios.delete(`${API}/admin/coupons/${couponId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Coupon deleted successfully");
      fetchCoupons();
    } catch (error) {
      toast.error("Failed to delete coupon");
    }
  };

  const toggleCouponStatus = async (coupon) => {
    try {
      const token = localStorage.getItem("bt_token");
      await axios.put(`${API}/admin/coupons/${coupon.coupon_id}`, {
        is_active: !coupon.is_active
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success(`Coupon ${coupon.is_active ? 'deactivated' : 'activated'}`);
      fetchCoupons();
    } catch (error) {
      toast.error("Failed to update coupon status");
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const resetForm = () => {
    setForm({
      code: '',
      discount_type: 'percentage',
      discount_value: 10,
      min_purchase: 0,
      max_discount: null,
      valid_from: '',
      valid_until: '',
      usage_limit: null,
      is_active: true,
      applicable_courses: []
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

  const filteredCoupons = coupons.filter(coupon => 
    coupon.code.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0F52BA]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]" data-testid="admin-coupons">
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
                Discount Coupons
              </h1>
              <p className="text-[#64748B]">{coupons.length} coupons total</p>
            </div>
            
            <Dialog open={dialogOpen} onOpenChange={(open) => {
              setDialogOpen(open);
              if (!open) {
                setEditingCoupon(null);
                resetForm();
              }
            }}>
              <DialogTrigger asChild>
                <Button className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white btn-press" data-testid="add-coupon-btn">
                  <Plus className="h-4 w-4 mr-2" /> Add Coupon
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle style={{ fontFamily: 'Outfit' }}>
                    {editingCoupon ? 'Edit Coupon' : 'Create New Coupon'}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Coupon Code</Label>
                      <Input
                        value={form.code}
                        onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                        placeholder="e.g., SAVE20"
                        required
                        disabled={editingCoupon}
                        data-testid="coupon-code-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Discount Type</Label>
                      <Select value={form.discount_type} onValueChange={(val) => setForm({ ...form, discount_type: val })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="percentage">Percentage (%)</SelectItem>
                          <SelectItem value="fixed">Fixed Amount (₹)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Discount Value</Label>
                      <div className="relative">
                        {form.discount_type === 'percentage' ? (
                          <Percent className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                        ) : (
                          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                        )}
                        <Input
                          type="number"
                          value={form.discount_value}
                          onChange={(e) => setForm({ ...form, discount_value: parseFloat(e.target.value) })}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                    {form.discount_type === 'percentage' && (
                      <div className="space-y-2">
                        <Label>Max Discount (₹)</Label>
                        <Input
                          type="number"
                          value={form.max_discount || ''}
                          onChange={(e) => setForm({ ...form, max_discount: e.target.value ? parseFloat(e.target.value) : null })}
                          placeholder="No limit"
                        />
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Min Purchase (₹)</Label>
                      <Input
                        type="number"
                        value={form.min_purchase}
                        onChange={(e) => setForm({ ...form, min_purchase: parseFloat(e.target.value) || 0 })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Usage Limit</Label>
                      <Input
                        type="number"
                        value={form.usage_limit || ''}
                        onChange={(e) => setForm({ ...form, usage_limit: e.target.value ? parseInt(e.target.value) : null })}
                        placeholder="Unlimited"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Valid From</Label>
                      <Input
                        type="date"
                        value={form.valid_from}
                        onChange={(e) => setForm({ ...form, valid_from: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Valid Until</Label>
                      <Input
                        type="date"
                        value={form.valid_until}
                        onChange={(e) => setForm({ ...form, valid_until: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Applicable Courses (leave empty for all)</Label>
                    <Select 
                      value={form.applicable_courses.length > 0 ? form.applicable_courses[0] : "all"}
                      onValueChange={(val) => {
                        if (val === "all") {
                          setForm({ ...form, applicable_courses: [] });
                        } else {
                          setForm({ ...form, applicable_courses: [val] });
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="All courses" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Courses</SelectItem>
                        {courses.map(course => (
                          <SelectItem key={course.course_id} value={course.course_id}>
                            {course.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Active</Label>
                    <Switch
                      checked={form.is_active}
                      onCheckedChange={(checked) => setForm({ ...form, is_active: checked })}
                    />
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white"
                      disabled={saving}
                      data-testid="save-coupon-btn"
                    >
                      {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                      {editingCoupon ? 'Update' : 'Create'}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Search */}
          <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
              <Input
                placeholder="Search coupons..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="search-coupons-input"
              />
            </div>
          </div>

          {/* Coupons Table */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Discount</TableHead>
                  <TableHead className="hidden md:table-cell">Usage</TableHead>
                  <TableHead className="hidden lg:table-cell">Validity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCoupons.map((coupon) => (
                  <TableRow key={coupon.coupon_id}>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <code className="px-2 py-1 bg-[#F1F5F9] rounded text-[#0F52BA] font-mono text-sm">
                          {coupon.code}
                        </code>
                        <button 
                          onClick={() => copyToClipboard(coupon.code)}
                          className="text-[#64748B] hover:text-[#0F172A]"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        {coupon.discount_type === 'percentage' ? (
                          <>
                            <Percent className="h-4 w-4 mr-1 text-[#00A896]" />
                            <span className="font-medium">{coupon.discount_value}%</span>
                            {coupon.max_discount && (
                              <span className="text-xs text-[#64748B] ml-1">(max ₹{coupon.max_discount})</span>
                            )}
                          </>
                        ) : (
                          <>
                            <span className="font-medium">₹{coupon.discount_value}</span>
                          </>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <span className="text-[#0F172A]">
                        {coupon.usage_count || 0}
                        {coupon.usage_limit && ` / ${coupon.usage_limit}`}
                      </span>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-[#64748B] text-sm">
                      {coupon.valid_until ? (
                        <>Until {new Date(coupon.valid_until).toLocaleDateString()}</>
                      ) : (
                        'No expiry'
                      )}
                    </TableCell>
                    <TableCell>
                      <button
                        onClick={() => toggleCouponStatus(coupon)}
                        className={`flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          coupon.is_active 
                            ? 'bg-[#D1FAE5] text-[#059669]' 
                            : 'bg-[#FEE2E2] text-[#DC2626]'
                        }`}
                      >
                        {coupon.is_active ? (
                          <><CheckCircle className="h-3 w-3 mr-1" /> Active</>
                        ) : (
                          <><XCircle className="h-3 w-3 mr-1" /> Inactive</>
                        )}
                      </button>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEdit(coupon)}
                          data-testid={`edit-coupon-${coupon.coupon_id}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleDelete(coupon.coupon_id)}
                          data-testid={`delete-coupon-${coupon.coupon_id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {filteredCoupons.length === 0 && (
              <div className="p-12 text-center text-[#64748B]">
                <Tag className="h-12 w-12 mx-auto mb-4 text-[#CBD5E1]" />
                <p>No coupons found</p>
                <p className="text-sm mt-2">Create your first coupon to offer discounts</p>
              </div>
            )}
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
