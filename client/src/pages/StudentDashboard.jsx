import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import leaveService from '../services/leaveService';
import { checkEligibilityStatus } from '../services/eligibilityService';
import toast from 'react-hot-toast';
import {
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Calendar,
  BarChart3,
  Bell,
  Users,
  Award,
  Lock,
  Unlock
} from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [recentLeaves, setRecentLeaves] = useState([]);
  const [eligibilityStatus, setEligibilityStatus] = useState(null);

  useEffect(() => {
    fetchDashboardData();
    // Show test result message if coming from test
    if (location.state?.testResult) {
      const result = location.state.testResult;
      if (result.passed) {
        toast.success(result.message || 'Eligibility test passed!');
      } else {
        toast.error(result.message || 'Eligibility test not passed. Try again.');
      }
      // Clear the location state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Add a manual refresh button
  const handleRefresh = async () => {
    setLoading(true);
    await fetchDashboardData();
    setLoading(false);
    toast.success('Dashboard refreshed!');
  };

  const fetchDashboardData = async () => {
    try {
      const [statsRes, leavesRes, eligibilityRes] = await Promise.all([
        leaveService.getLeaveStats(),
        leaveService.getMyLeaveRequests(1, 5),
        checkEligibilityStatus()
      ]);

      setStats(statsRes.data);
      setRecentLeaves(leavesRes.data);
      setEligibilityStatus(eligibilityRes);
    } catch (error) {
      toast.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge badge-warning',
      'test-required': 'badge badge-info',
      'test-taken': 'badge badge-info',
      approved: 'badge badge-success',
      rejected: 'badge badge-danger',
      retest: 'badge badge-warning',
    };
    return badges[status] || 'badge';
  };

  const getStatusCounts = () => {
    if (!stats || !stats.byStatus) return { approved: 0, pending: 0, rejected: 0 };
    
    const counts = { approved: 0, pending: 0, rejected: 0 };
    stats.byStatus.forEach(item => {
      if (item._id === 'approved') counts.approved = item.count;
      else if (['pending', 'test-required', 'test-taken', 'retest'].includes(item._id)) {
        counts.pending += item.count;
      } else if (item._id === 'rejected') counts.rejected = item.count;
    });
    
    return counts;
  };

  if (loading) return <LoadingSpinner />;

  const statusCounts = getStatusCounts();
  const availableLeaves = 9 - (statusCounts.approved || 0);
  const isEligible = eligibilityStatus?.eligible || false;
  const testPassed = eligibilityStatus?.testPassed || false;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex justify-end mb-2">
          <button
            onClick={handleRefresh}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow text-sm font-semibold"
          >
            Refresh
          </button>
        </div>
        {/* Header with User Info */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{user?.name}</h1>
              <p className="text-sm text-gray-500">Roll No: {user?.rollNumber || 'N/A'}</p>
            </div>
          </div>
          <Bell className="text-gray-400 cursor-pointer hover:text-gray-600" size={24} />
        </div>

        {/* Eligibility Status Banner */}
        {!isEligible && (
          <div className="mb-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-white bg-opacity-20 rounded-full p-3">
                  <Lock size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">
                    Eligibility Test Required
                  </h3>
                  <p className="text-indigo-100">
                    You must pass the eligibility test with 80% or above to unlock leave application privileges
                  </p>
                </div>
              </div>
              <Link
                to="/student/eligibility-test"
                className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition shadow-lg whitespace-nowrap"
              >
                Take Test Now
              </Link>
            </div>
          </div>
        )}

        {isEligible && testPassed && (
          <div className="mb-6 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg shadow-lg p-6 text-white">
            <div className="flex items-center gap-4">
              <div className="bg-white bg-opacity-20 rounded-full p-3">
                <Unlock size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">
                  ✓ Eligibility Test Passed!
                </h3>
                <p className="text-green-100">
                  You scored {eligibilityStatus.score?.toFixed(0)}% - You can now apply for leaves
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Available Leaves */}
          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-800">{availableLeaves}</p>
                <p className="text-sm text-gray-500 mt-1">DAYS</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Available</p>
                <p className="text-sm font-medium text-gray-700">Leaves</p>
              </div>
            </div>
            {isEligible ? (
              <Link
                to="/student/apply-leave"
                className="mt-4 block w-full text-center bg-blue-600 text-white py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition"
              >
                Apply
              </Link>
            ) : (
              <div className="mt-4">
                <button
                  disabled
                  className="w-full bg-gray-300 text-gray-500 py-2 rounded-md text-sm font-medium cursor-not-allowed flex items-center justify-center gap-2"
                  title="Pass eligibility test to unlock"
                >
                  <Lock size={16} />
                  Locked
                </button>
                <p className="text-xs text-gray-500 text-center mt-1">Pass test to unlock</p>
              </div>
            )}
          </div>

          {/* Compensation/Duty Card */}
          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-800">0</p>
                <p className="text-sm text-gray-500 mt-1">DAYS</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Pending</p>
                <p className="text-sm font-medium text-gray-700">Compensation</p>
              </div>
            </div>
            {isEligible ? (
              <Link
                to="/student/apply-leave"
                className="mt-4 block w-full text-center bg-orange-500 text-white py-2 rounded-md text-sm font-medium hover:bg-orange-600 transition"
              >
                Apply on Duty
              </Link>
            ) : (
              <div className="mt-4">
                <button
                  disabled
                  className="w-full bg-gray-300 text-gray-500 py-2 rounded-md text-sm font-medium cursor-not-allowed flex items-center justify-center gap-2"
                  title="Pass eligibility test to unlock"
                >
                  <Lock size={16} />
                  Locked
                </button>
                <p className="text-xs text-gray-500 text-center mt-1">Pass test to unlock</p>
              </div>
            )}
          </div>

          {/* Pending Test */}
          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-800">{statusCounts.pending || 0}</p>
                <p className="text-sm text-gray-500 mt-1">REQUESTS</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Pending</p>
                <p className="text-sm font-medium text-gray-700">Tests/Approval</p>
              </div>
            </div>
            <Link
              to="/student/my-leaves"
              className="mt-4 block w-full text-center bg-yellow-500 text-white py-2 rounded-md text-sm font-medium hover:bg-yellow-600 transition"
            >
              View Status
            </Link>
          </div>
        </div>

        {/* Recent Leave Requests Table */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Recent Leave Requests</h2>
            <Link to="/student/my-leaves" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All →
            </Link>
          </div>

          {recentLeaves.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="mx-auto text-gray-300 mb-4" size={48} />
              <p className="text-gray-500 mb-4">No leave requests yet</p>
              {isEligible ? (
                <Link
                  to="/student/apply-leave"
                  className="inline-block px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                  Apply for Leave
                </Link>
              ) : (
                <div>
                  <button
                    disabled
                    className="inline-flex items-center gap-2 px-6 py-2 bg-gray-300 text-gray-500 rounded-md cursor-not-allowed"
                    title="Pass eligibility test to apply for leave"
                  >
                    <Lock size={16} />
                    Apply for Leave (Locked)
                  </button>
                  <p className="text-sm text-gray-500 mt-2">
                    Pass the eligibility test to apply for leaves
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Leave Type</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Test Score</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applied On</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentLeaves.map((leave) => (
                    <tr key={leave._id} className="hover:bg-gray-50 transition">
                      <td className="px-4 py-4">
                        <span className="capitalize font-medium text-gray-900 text-sm">
                          {leave.leaveType}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {new Date(leave.startDate).toLocaleDateString('en-GB')} - {new Date(leave.endDate).toLocaleDateString('en-GB')}
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          leave.status === 'approved' ? 'bg-green-100 text-green-800' :
                          leave.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          leave.status === 'test-required' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {leave.status === 'test-required' ? 'Test Pending' : 
                           leave.status === 'test-taken' ? 'Under Review' :
                           leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm">
                        {leave.testScore !== null && leave.testScore !== undefined ? (
                          <span className={`font-semibold ${leave.testScore >= 80 ? 'text-green-600' : leave.testScore >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {leave.testScore.toFixed(1)}%
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {new Date(leave.createdAt).toLocaleDateString('en-GB')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Award className="text-white" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm">Test Requirement</h3>
                <p className="text-xs text-gray-600 mt-1">
                  You need to score minimum <span className="font-bold text-blue-600">80%</span> in the test to get your leave approved
                </p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="text-white" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm">Compensation Leave</h3>
                <p className="text-xs text-gray-600 mt-1">
                  Worked on Sunday or Holiday? Apply for compensation leave to balance your attendance
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
