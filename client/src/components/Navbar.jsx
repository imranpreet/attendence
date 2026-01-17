import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { checkEligibilityStatus } from '../services/eligibilityService';
import {
  LayoutDashboard,
  FileText,
  ClipboardList,
  Users,
  BookOpen,
  User,
  LogOut,
  Menu,
  X,
  Lock,
  Calendar,
} from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isEligible, setIsEligible] = useState(true); // Default to true for admin

  // Fetch eligibility status for students
  useEffect(() => {
    const fetchEligibility = async () => {
      if (!isAdmin && user) {
        try {
          const status = await checkEligibilityStatus();
          setIsEligible(status.eligible || false);
        } catch (error) {
          console.error('Error fetching eligibility:', error);
          setIsEligible(false);
        }
      }
    };
    
    fetchEligibility();
  }, [isAdmin, user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const studentLinks = [
    { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/student/apply-leave', label: 'Apply Leave', icon: FileText },
    { to: '/student/compensation', label: 'Compensation', icon: Calendar },
    { to: '/student/my-leaves', label: 'My Leaves', icon: ClipboardList },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/leaves', label: 'Leave Requests', icon: ClipboardList },
    { to: '/admin/questions', label: 'Questions', icon: BookOpen },
    { to: '/admin/users', label: 'Users', icon: Users },
  ];

  const links = isAdmin ? adminLinks : studentLinks;

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link to={isAdmin ? '/admin/dashboard' : '/student/dashboard'} className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <FileText className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold gradient-text hidden sm:block">
                Leave Management
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {links.map(({ to, label, icon: Icon }) => {
              const isApplyLeave = to === '/student/apply-leave';
              const isLocked = isApplyLeave && !isEligible && !isAdmin;
              
              if (isLocked) {
                return (
                  <div
                    key={to}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-400 cursor-not-allowed"
                    title="Complete eligibility test to unlock"
                  >
                    <Lock size={18} />
                    <span className="font-medium">{label}</span>
                  </div>
                );
              }
              
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActive(to)
                      ? 'bg-amber-500 text-white shadow-md'
                      : 'text-stone-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{label}</span>
                </Link>
              );
            })}
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/profile"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                isActive('/profile')
                  ? 'bg-amber-500 text-white'
                  : 'text-stone-700 hover:bg-gray-100'
              }`}
            >
              <User size={18} />
              <span className="font-medium">{user?.name}</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-all duration-300"
            >
              <LogOut size={18} />
              <span className="font-medium">Logout</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-700 hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 animate-slide-down">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {links.map(({ to, label, icon: Icon }) => {
              const isApplyLeave = to === '/student/apply-leave';
              const isLocked = isApplyLeave && !isEligible && !isAdmin;
              
              if (isLocked) {
                return (
                  <div
                    key={to}
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-gray-100 text-gray-400 cursor-not-allowed"
                  >
                    <Lock size={20} />
                    <span className="font-medium">{label}</span>
                    <span className="text-xs ml-auto">Locked</span>
                  </div>
                );
              }
              
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                    isActive(to)
                      ? 'bg-amber-500 text-white'
                      : 'text-stone-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{label}</span>
                </Link>
              );
            })}
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                isActive('/profile')
                  ? 'bg-amber-500 text-white'
                  : 'text-stone-700 hover:bg-gray-100'
              }`}
            >
              <User size={20} />
              <span className="font-medium">Profile</span>
            </Link>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-all duration-300"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
