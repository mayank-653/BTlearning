import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { 
  GraduationCap, 
  Search,
  Award,
  CheckCircle,
  XCircle,
  Loader2
} from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { API } from "../App";

export default function CertificateVerify() {
  const navigate = useNavigate();
  const { certificateNumber } = useParams();
  const [searchNumber, setSearchNumber] = useState(certificateNumber || '');
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleVerify = async (e) => {
    e?.preventDefault();
    if (!searchNumber.trim()) {
      toast.error("Please enter a certificate number");
      return;
    }

    setLoading(true);
    setSearched(true);
    setNotFound(false);
    setCertificate(null);

    try {
      const response = await axios.get(`${API}/certificates/verify/${searchNumber.trim()}`);
      setCertificate(response.data.certificate);
    } catch (error) {
      setNotFound(true);
    }
    setLoading(false);
  };

  // Auto-verify if certificate number is in URL
  useState(() => {
    if (certificateNumber && certificateNumber !== 'search') {
      handleVerify();
    }
  }, [certificateNumber]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]" data-testid="certificate-verify-page">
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

            <div className="flex items-center space-x-4">
              <Link to="/courses" className="text-[#64748B] hover:text-[#0F52BA] transition-colors">
                Courses
              </Link>
              <Button 
                onClick={() => navigate('/login')}
                className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white"
              >
                Login
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-8 animate-slide-up">
          <div className="w-16 h-16 bg-[#E0F2FE] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Award className="h-8 w-8 text-[#0F52BA]" />
          </div>
          <h1 className="text-3xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: 'Outfit' }}>
            Verify Certificate
          </h1>
          <p className="text-[#64748B]">
            Enter the certificate number to verify its authenticity
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleVerify} className="mb-8 animate-slide-up stagger-1">
          <div className="bg-white rounded-xl p-6 border border-[#E2E8F0]">
            <div className="flex space-x-3">
              <Input
                placeholder="Enter certificate number (e.g., BT-2026-AI-123456)"
                className="flex-1 font-mono"
                value={searchNumber}
                onChange={(e) => setSearchNumber(e.target.value)}
                data-testid="certificate-search-input"
              />
              <Button 
                type="submit"
                className="bg-[#0F52BA] hover:bg-[#0F52BA]/90 text-white btn-press"
                disabled={loading}
                data-testid="verify-btn"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </form>

        {/* Results */}
        {loading && (
          <div className="text-center py-12">
            <Loader2 className="h-12 w-12 animate-spin text-[#0F52BA] mx-auto" />
            <p className="mt-4 text-[#64748B]">Verifying certificate...</p>
          </div>
        )}

        {!loading && searched && notFound && (
          <div className="bg-white rounded-xl p-8 border border-[#E2E8F0] text-center animate-slide-up">
            <div className="w-16 h-16 bg-[#FEE2E2] rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle className="h-8 w-8 text-[#DC2626]" />
            </div>
            <h3 className="text-xl font-semibold text-[#0F172A] mb-2" style={{ fontFamily: 'Outfit' }}>
              Certificate Not Found
            </h3>
            <p className="text-[#64748B]">
              No certificate found with the number "{searchNumber}". Please check the number and try again.
            </p>
          </div>
        )}

        {!loading && certificate && (
          <div className="bg-white rounded-xl overflow-hidden border border-[#E2E8F0] animate-slide-up" data-testid="certificate-result">
            {/* Success Header */}
            <div className="bg-[#D1FAE5] px-6 py-4 flex items-center">
              <div className="w-10 h-10 bg-[#059669] rounded-full flex items-center justify-center mr-4">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-[#059669]" style={{ fontFamily: 'Outfit' }}>
                  Valid Certificate
                </p>
                <p className="text-sm text-[#065F46]">This certificate is authentic and verified</p>
              </div>
            </div>

            {/* Certificate Details */}
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-[#64748B] mb-1">Certificate Number</p>
                <p className="font-mono text-[#0F52BA] bg-[#F1F5F9] px-3 py-2 rounded-lg inline-block">
                  {certificate.certificate_number}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Issued To</p>
                  <p className="font-semibold text-[#0F172A]" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {certificate.user_name}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Course</p>
                  <p className="font-semibold text-[#0F172A]">
                    {certificate.course_title}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Completion Date</p>
                  <p className="text-[#0F172A]">
                    {new Date(certificate.completion_date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Issued Date</p>
                  <p className="text-[#0F172A]">
                    {new Date(certificate.issued_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-[#F8FAFC] px-6 py-4 border-t border-[#E2E8F0]">
              <p className="text-sm text-[#64748B] text-center">
                Issued by <span className="font-semibold text-[#0F172A]">BT Academy</span>
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
