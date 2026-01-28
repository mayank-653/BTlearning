import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { GraduationCap, Mail, Lock, Eye, EyeOff, Loader2, Shield } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { API } from "../App";

export default function AdminLogin({ auth }) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  useEffect(() => {
    if (auth.user?.role === 'admin') {
      navigate('/admin/dashboard');
    }
  }, [auth.user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!form.email || !form.password) {
      toast.error("Please fill in all fields");
      return;
    }
    
    setLoading(true);

    try {
      const response = await axios.post(`${API}/auth/login`, form, { withCredentials: true });
      
      if (response.data.user.role !== 'admin') {
        toast.error("This account does not have admin access");
        setLoading(false);
        return;
      }

      auth.login(response.data.user, response.data.token);
      toast.success("Admin login successful!");
      
      // Use setTimeout to ensure state is updated before navigation
      setTimeout(() => {
        navigate('/admin/dashboard', { replace: true });
      }, 100);
    } catch (error) {
      toast.error(error.response?.data?.detail || "Login failed. Please check your credentials.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-slide-up">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center space-x-2 mb-8">
          <GraduationCap className="h-10 w-10 text-[#0F52BA]" />
          <span className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit' }}>
            BT Academy
          </span>
        </Link>

        {/* Admin Card */}
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-[#E0F2FE] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-[#0F52BA]" />
            </div>
            <h1 className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: 'Outfit' }}>
              Admin Portal
            </h1>
            <p className="text-[#64748B] mt-1">Sign in to manage BT Academy</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@bikertechie.com"
                  className="pl-10"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  data-testid="admin-email-input"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className="pl-10 pr-10"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  data-testid="admin-password-input"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A]"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white btn-press"
              disabled={loading}
              data-testid="admin-login-btn"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Sign In
            </Button>
          </form>

          <p className="text-center text-sm text-[#64748B] mt-6">
            <Link to="/login" className="text-[#0F52BA] hover:underline">
              Student Login →
            </Link>
          </p>
        </div>

        <p className="text-center text-[#64748B] text-sm mt-6">
          © {new Date().getFullYear()} BT Academy. All rights reserved.
        </p>
      </div>
    </div>
  );
}
