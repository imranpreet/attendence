import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import adminService from '../services/adminService';
import toast from 'react-hot-toast';
import { Users, FileText, CheckCircle, XCircle, Clock, TrendingUp, Award, Settings, Database, Eye } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await adminService.getDashboardStats();
      console.log('Dashboard stats response:', response.data);
      
      // Extract stats from response and calculate values
      const data = response.data;
      const leavesByStatus = data.leavesByStatus || [];
      
      // Get counts by status
      const pendingCount = leavesByStatus
        .filter(l => ['test-required', 'test-taken'].includes(l._id))
        .reduce((sum, l) => sum + l.count, 0);
      
      const approvedCount = leavesByStatus
        .find(l => l._id === 'approved')?.count || 0;
      
      const rejectedCount = leavesByStatus
        .find(l => l._id === 'rejected')?.count || 0;
      
      // Calculate average score from test results
      const testResults = data.testResults || [];
      const avgScore = testResults.length > 0
        ? testResults.reduce((sum, t) => sum + (t.avgScore || 0), 0) / testResults.length
        : 0;
      
      setStats({
        totalUsers: data.totals?.students || 0,
        totalLeaves: data.totals?.leaveRequests || 0,
        pendingLeaves: pendingCount,
        approvedLeaves: approvedCount,
        rejectedLeaves: rejectedCount,
        totalTests: data.totals?.tests || 0,
        totalQuestions: data.totals?.questions || 0,
        avgScore: Math.round(avgScore)
      });
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
      toast.error('Failed to fetch dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-800 rounded-2xl p-8 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-purple-100 text-lg">Welcome back, {user.name}! Here's your system overview</p>
            </div>
            <Settings className="hidden md:block" size={64} />
          </div>
        </div>

        {/* View All Data Button - Prominent */}
        <div className="mb-8">
          <Link 
            to="/admin/leaves" 
            className="block bg-gradient-to-r from-red-600 via-red-700 to-red-800 rounded-2xl p-8 text-white hover:from-red-700 hover:to-red-900 transition-all shadow-2xl transform hover:scale-[1.02] border-4 border-red-500"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="bg-white bg-opacity-20 p-4 rounded-xl">
                  <Database size={48} />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-2">View All Student Data</h2>
                  <p className="text-red-100 text-lg mb-3">Complete overview of all leave requests, test scores, and compensation details</p>
                  <div className="flex gap-4 text-sm">
                    <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">📊 Leave Applications</span>
                    <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">🎯 Test Scores</span>
                    <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">💼 Compensation Requests</span>
                    <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">✅ Approve/Reject</span>
                  </div>
                </div>
              </div>
              <div className="hidden lg:flex items-center gap-2 bg-white text-red-700 px-6 py-3 rounded-xl font-bold text-lg">
                <Eye size={24} />
                <span>View Now</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link to="/admin/users" className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-amber-700 hover:shadow-2xl hover:scale-105 transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center"><Users className="text-amber-700" size={24} /></div>
              <span className="text-3xl font-bold text-stone-900">{stats?.totalUsers || 0}</span>
            </div>
            <h3 className="text-stone-600 font-semibold">Total Users</h3>
            <p className="text-sm text-stone-500 mt-1">Registered students</p>
          </Link>

          <Link to="/admin/leaves" className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500 hover:shadow-2xl hover:scale-105 transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center"><FileText className="text-purple-600" size={24} /></div>
              <span className="text-3xl font-bold text-stone-900">{stats?.totalLeaves || 0}</span>
            </div>
            <h3 className="text-stone-600 font-semibold">Total Leave Requests</h3>
            <p className="text-sm text-stone-500 mt-1">All time submissions</p>
          </Link>

          <Link to="/admin/leaves" className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500 hover:shadow-2xl hover:scale-105 transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center"><Clock className="text-yellow-600" size={24} /></div>
              <span className="text-3xl font-bold text-stone-900">{stats?.pendingLeaves || 0}</span>
            </div>
            <h3 className="text-stone-600 font-semibold">Pending Requests</h3>
            <p className="text-sm text-stone-500 mt-1">Awaiting review</p>
          </Link>

          <Link to="/admin/leaves" className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500 hover:shadow-2xl hover:scale-105 transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center"><CheckCircle className="text-green-600" size={24} /></div>
              <span className="text-3xl font-bold text-stone-900">{stats?.approvedLeaves || 0}</span>
            </div>
            <h3 className="text-stone-600 font-semibold">Approved</h3>
            <p className="text-sm text-stone-500 mt-1">Successfully granted</p>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link to="/admin/leaves" className="bg-gradient-to-br from-amber-700 to-amber-800 rounded-xl p-8 text-white hover:from-blue-600 hover:to-blue-700 transition-all shadow-xl">
            <FileText className="mb-4" size={40} />
            <h3 className="text-2xl font-bold mb-2">Manage Leaves</h3>
            <p className="text-amber-100">Review and approve/reject leave requests</p>
          </Link>

          <Link to="/admin/questions" className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-8 text-white hover:from-purple-600 hover:to-purple-700 transition-all shadow-xl">
            <Award className="mb-4" size={40} />
            <h3 className="text-2xl font-bold mb-2">Manage Questions</h3>
            <p className="text-purple-100">Create and edit test questions</p>
          </Link>

          <Link to="/admin/users" className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-8 text-white hover:from-green-600 hover:to-green-700 transition-all shadow-xl">
            <Users className="mb-4" size={40} />
            <h3 className="text-2xl font-bold mb-2">Manage Users</h3>
            <p className="text-green-100">Add, edit, and manage student accounts</p>
          </Link>
        </div>

        {/* Statistics Overview */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-stone-900 mb-6">System Statistics</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-stone-700 mb-4">Leave Status Distribution</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-stone-700">Approved</span>
                  <span className="font-bold text-green-600">{stats?.approvedLeaves || 0}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <span className="text-stone-700">Pending</span>
                  <span className="font-bold text-yellow-600">{stats?.pendingLeaves || 0}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <span className="text-stone-700">Rejected</span>
                  <span className="font-bold text-red-600">{stats?.rejectedLeaves || 0}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-stone-700 mb-4">Test Performance</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                  <span className="text-stone-700">Total Tests Taken</span>
                  <span className="font-bold text-amber-700">{stats?.totalTests || 0}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <span className="text-stone-700">Average Score</span>
                  <span className="font-bold text-purple-600">{stats?.avgScore ? `${stats.avgScore}%` : 'N/A'}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-lg">
                  <span className="text-stone-700">Question Bank</span>
                  <span className="font-bold text-indigo-600">{stats?.totalQuestions || 0} questions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
