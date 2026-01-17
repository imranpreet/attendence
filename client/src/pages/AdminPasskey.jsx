import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, Key, AlertCircle, Mail, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const AdminPasskey = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    passkey: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const navigate = useNavigate();
  const { login } = useAuth();

  // Secret passkey - Change this to your desired passkey
  const SECRET_PASSKEY = 'ADMIN@2026';
  const MAX_ATTEMPTS = 3;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Check if account is blocked
    if (attempts >= MAX_ATTEMPTS) {
      setError('Account blocked! Too many failed attempts.');
      toast.error('Account blocked! Contact administrator.');
      return;
    }

    // Validate passkey first
    if (formData.passkey !== SECRET_PASSKEY) {
      const remainingAttempts = MAX_ATTEMPTS - attempts - 1;
      setAttempts(attempts + 1);
      setError(`Invalid passkey! ${remainingAttempts} attempts remaining.`);
      toast.error('Invalid passkey!');
      setFormData({ ...formData, passkey: '' });
      return;
    }

    // If passkey is correct, proceed with login
    setLoading(true);
    try {
      const response = await login({ email: formData.email, password: formData.password });
      if (response.success) {
        const userRole = response.data.user.role;
        
        if (userRole !== 'admin') {
          setError('This account is not an admin account!');
          toast.error('Access denied! Not an admin account.');
          setLoading(false);
          return;
        }

        // Passkey verified + Login successful + Admin role confirmed
        toast.success('Admin access granted! Welcome!');
        navigate('/admin/dashboard');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed. Please check your credentials.');
      toast.error('Login failed!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-red-100 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Back to Home */}
        <Link to="/" className="inline-flex items-center gap-2 text-red-700 hover:text-red-800 mb-6 font-semibold">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        {/* Security Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full mb-4 shadow-2xl">
            <Shield className="text-white" size={48} />
          </div>
          <h1 className="text-4xl font-bold text-red-900 mb-2">Admin Access</h1>
          <p className="text-red-700">Secure login for administrators</p>
        </div>

        {/* Admin Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 border-t-4 border-red-600">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Admin Email */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@citycare.com"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-300 focus:border-red-500 focus:outline-none transition-colors"
                  required
                  disabled={attempts >= MAX_ATTEMPTS}
                />
              </div>
            </div>

            {/* Admin Password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-300 focus:border-red-500 focus:outline-none transition-colors"
                  required
                  disabled={attempts >= MAX_ATTEMPTS}
                />
              </div>
            </div>

            {/* Admin Passkey */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                <div className="flex items-center gap-2">
                  <Key size={20} className="text-red-600" />
                  <span>Admin Passkey <span className="text-red-600">*</span></span>
                </div>
              </label>
              <input
                type="password"
                name="passkey"
                value={formData.passkey}
                onChange={handleChange}
                placeholder="Enter admin passkey"
                className={`w-full px-4 py-3 rounded-lg border-2 ${
                  error ? 'border-red-500' : 'border-gray-300'
                } focus:border-red-500 focus:outline-none transition-colors font-mono tracking-wider`}
                required
                disabled={attempts >= MAX_ATTEMPTS}
              />
              {attempts > 0 && attempts < MAX_ATTEMPTS && (
                <div className="mt-2 flex items-center gap-2 text-amber-600 text-sm">
                  <AlertCircle size={16} />
                  <span>You have {MAX_ATTEMPTS - attempts} attempts. Account will be blocked after {MAX_ATTEMPTS} failed attempts.</span>
                </div>
              )}
              {error && (
                <div className="mt-2 flex items-center gap-2 text-red-600 text-sm font-semibold">
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || attempts >= MAX_ATTEMPTS || !formData.email || !formData.password || !formData.passkey}
              className={`w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-105 ${
                loading || attempts >= MAX_ATTEMPTS || !formData.email || !formData.password || !formData.passkey ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Verifying...</span>
                </div>
              ) : attempts >= MAX_ATTEMPTS ? (
                <div className="flex items-center justify-center gap-2">
                  <Lock size={20} />
                  <span>Account Blocked</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <Shield size={20} />
                  <span>Admin Sign In</span>
                </div>
              )}
            </button>
          </form>

          {/* Additional Links */}
          <div className="mt-6 text-center space-y-2">
            <p className="text-gray-600 text-sm">
              Don't have admin account? <Link to="/register" className="text-red-600 hover:text-red-700 font-semibold">Register as Admin</Link>
            </p>
            <p className="text-gray-600 text-sm">
              Not an admin? <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold">Regular login</Link>
            </p>
          </div>

          {/* Security Notice */}
          <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
              <div className="text-sm text-red-800">
                <p className="font-semibold mb-1">Security Notice</p>
                <p>This area is restricted to authorized administrators only. All access attempts are logged and monitored. The passkey is known only to you.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm">
          <p className="font-semibold text-amber-900 mb-2">Demo Credentials:</p>
          <p className="text-amber-800"><strong>Admin:</strong> admin@lms.com / Admin@123</p>
          <p className="text-amber-800"><strong>Passkey:</strong> ADMIN@2026</p>
        </div>
      </div>
    </div>
  );
};

export default AdminPasskey;
