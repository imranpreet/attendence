import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import leaveService from '../services/leaveService';
import toast from 'react-hot-toast';
import {
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText,
  Trash2,
  Eye,
  Filter,
  ChevronLeft,
  ChevronRight,
  Award
} from 'lucide-react';

const MyLeaves = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [leaves, setLeaves] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalLeaves: 0,
    limit: 10
  });
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchLeaves();
  }, [pagination.currentPage, filter]);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const response = await leaveService.getMyLeaveRequests(pagination.currentPage, pagination.limit);
      
      let filteredLeaves = response.data;
      if (filter !== 'all') {
        if (filter === 'pending') {
          filteredLeaves = response.data.filter(leave => 
            ['pending', 'test-required', 'test-taken', 'retest'].includes(leave.status)
          );
        } else {
          filteredLeaves = response.data.filter(leave => leave.status === filter);
        }
      }
      
      setLeaves(filteredLeaves);
      setPagination(prev => ({
        ...prev,
        totalPages: response.totalPages || 1,
        totalLeaves: response.total || filteredLeaves.length
      }));
    } catch (error) {
      toast.error('Failed to fetch leave requests');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this leave request?')) {
      return;
    }

    try {
      await leaveService.deleteLeaveRequest(id);
      toast.success('Leave request deleted successfully');
      fetchLeaves();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete leave request');
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: Clock, label: 'Pending' },
      'test-required': { bg: 'bg-blue-100', text: 'text-blue-800', icon: AlertCircle, label: 'Test Required' },
      'test-taken': { bg: 'bg-indigo-100', text: 'text-indigo-800', icon: FileText, label: 'Test Taken' },
      approved: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle, label: 'Approved' },
      rejected: { bg: 'bg-red-100', text: 'text-red-800', icon: XCircle, label: 'Rejected' },
      retest: { bg: 'bg-orange-100', text: 'text-orange-800', icon: AlertCircle, label: 'Retest Required' }
    };

    const badge = badges[status] || badges.pending;
    const Icon = badge.icon;

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${badge.bg} ${badge.text}`}>
        <Icon size={16} className="mr-1" />
        {badge.label}
      </span>
    );
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination(prev => ({ ...prev, currentPage: newPage }));
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-stone-900 mb-2">My Leave Applications</h1>
          <p className="text-stone-600">Track and manage all your leave requests</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'all' ? 'bg-amber-800 text-white shadow-lg' : 'bg-white text-stone-700 hover:bg-amber-100'}`}>
            <Filter size={16} className="inline mr-2" />All Leaves ({pagination.totalLeaves})
          </button>
          <button onClick={() => setFilter('pending')} className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'pending' ? 'bg-yellow-600 text-white shadow-lg' : 'bg-white text-stone-700 hover:bg-amber-100'}`}>Pending</button>
          <button onClick={() => setFilter('approved')} className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'approved' ? 'bg-green-600 text-white shadow-lg' : 'bg-white text-stone-700 hover:bg-amber-100'}`}>Approved</button>
          <button onClick={() => setFilter('rejected')} className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'rejected' ? 'bg-red-600 text-white shadow-lg' : 'bg-white text-stone-700 hover:bg-amber-100'}`}>Rejected</button>
        </div>

        {leaves.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <FileText size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-2xl font-bold text-stone-900 mb-2">No Leave Applications</h3>
            <p className="text-stone-600 mb-6">{filter === 'all' ? "You haven't applied for any leave yet." : `No ${filter} leave applications found.`}</p>
            <Link to="/apply-leave" className="inline-block bg-amber-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-900 transition-colors">Apply for Leave</Link>
          </div>
        ) : (
          <>
            <div className="hidden md:block bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Leave Type</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Duration</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Days</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Test Score</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Applied On</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {leaves.map((leave) => (
                      <tr key={leave._id} className="hover:bg-amber-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <Calendar className="text-amber-700 mr-2" size={20} />
                            <span className="font-medium text-stone-900">{leave.leaveType}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-stone-700">
                          <div className="text-sm">
                            <div>{formatDate(leave.startDate)}</div>
                            <div className="text-stone-500">to {formatDate(leave.endDate)}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                            {leave.numberOfDays} {leave.numberOfDays === 1 ? 'day' : 'days'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            {getStatusBadge(leave.status)}
                            {leave.status === 'rejected' && leave.rejectionReason && (
                              <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-800">
                                <span className="font-semibold">Reason: </span>
                                {leave.rejectionReason}
                              </div>
                            )}
                            {leave.status === 'approved' && (
                              <div className="mt-2 p-3 bg-green-50 border-l-4 border-green-500 rounded-r text-xs">
                                <div className="flex items-center text-green-800 font-bold mb-1">
                                  <CheckCircle size={14} className="mr-1" />
                                  Leave Approved Successfully!
                                </div>
                                {leave.adminRemarks && (
                                  <p className="text-green-700">
                                    <span className="font-semibold">Admin Note: </span>
                                    {leave.adminRemarks}
                                  </p>
                                )}
                                <p className="text-green-600 mt-1 text-xs">
                                  You can now proceed with your leave as scheduled.
                                </p>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {leave.testScore !== null && leave.testScore !== undefined ? (
                            <div className="flex items-center">
                              <Award className="text-yellow-500 mr-2" size={20} />
                              <span className={`font-bold ${leave.testScore >= 70 ? 'text-green-600' : leave.testScore >= 50 ? 'text-orange-600' : 'text-red-600'}`}>{leave.testScore}%</span>
                            </div>
                          ) : (<span className="text-gray-400 text-sm">-</span>)}
                        </td>
                        <td className="px-6 py-4 text-stone-600 text-sm">{formatDate(leave.createdAt)}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            {leave.status === 'test-required' && (<Link to={`/test/${leave._id}`} className="p-2 bg-amber-800 text-white rounded-lg hover:bg-amber-900 transition-colors" title="Take Test"><FileText size={18} /></Link>)}
                            {leave.testAttempt && (<Link to={`/test-result/${leave.testAttempt}`} className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors" title="View Results"><Eye size={18} /></Link>)}
                            {['pending', 'test-required'].includes(leave.status) && (<button onClick={() => handleDelete(leave._id)} className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors" title="Delete"><Trash2 size={18} /></button>)}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="md:hidden space-y-4">
              {leaves.map((leave) => (
                <div key={leave._id} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-lg text-stone-900">{leave.leaveType}</h3>
                    {getStatusBadge(leave.status)}
                  </div>
                  
                  {/* Rejection Reason or Admin Remarks */}
                  {leave.status === 'rejected' && leave.rejectionReason && (
                    <div className="mb-4 p-3 bg-red-50 border-2 border-red-200 rounded-lg">
                      <p className="text-xs font-semibold text-red-900 mb-1">❌ Rejection Reason:</p>
                      <p className="text-sm text-red-800">{leave.rejectionReason}</p>
                    </div>
                  )}
                  {leave.status === 'approved' && (
                    <div className="mb-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-r-lg shadow-sm">
                      <div className="flex items-center text-green-800 font-bold mb-2">
                        <CheckCircle size={18} className="mr-2" />
                        <p className="text-sm">Leave Approved Successfully!</p>
                      </div>
                      {leave.adminRemarks && (
                        <div className="mb-2 pl-6">
                          <p className="text-xs font-semibold text-green-900">Admin Note:</p>
                          <p className="text-sm text-green-700">{leave.adminRemarks}</p>
                        </div>
                      )}
                      <p className="text-xs text-green-600 pl-6 italic">
                        ✓ You can proceed with your leave as scheduled.
                      </p>
                    </div>
                  )}
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-stone-700"><Calendar size={18} className="mr-2 text-amber-700" /><span className="text-sm">{formatDate(leave.startDate)} - {formatDate(leave.endDate)}</span></div>
                    <div className="flex items-center text-stone-700"><Clock size={18} className="mr-2 text-amber-700" /><span className="text-sm">{leave.numberOfDays} days</span></div>
                    {leave.testScore !== null && leave.testScore !== undefined && (<div className="flex items-center"><Award size={18} className="mr-2 text-yellow-500" /><span className={`text-sm font-bold ${leave.testScore >= 70 ? 'text-green-600' : leave.testScore >= 50 ? 'text-orange-600' : 'text-red-600'}`}>Test Score: {leave.testScore}%</span></div>)}
                  </div>
                  <div className="flex gap-2">
                    {leave.status === 'test-required' && (<Link to={`/test/${leave._id}`} className="flex-1 bg-amber-800 text-white px-4 py-2 rounded-lg text-center hover:bg-amber-900 transition-colors">Take Test</Link>)}
                    {leave.testAttempt && (<Link to={`/test-result/${leave.testAttempt}`} className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg text-center hover:bg-green-700 transition-colors">View Results</Link>)}
                    {['pending', 'test-required'].includes(leave.status) && (<button onClick={() => handleDelete(leave._id)} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"><Trash2 size={18} /></button>)}
                  </div>
                </div>
              ))}
            </div>

            {pagination.totalPages > 1 && (
              <div className="mt-8 flex items-center justify-between bg-white rounded-xl shadow-lg p-4">
                <div className="text-sm text-stone-700">Showing page {pagination.currentPage} of {pagination.totalPages}</div>
                <div className="flex gap-2">
                  <button onClick={() => handlePageChange(pagination.currentPage - 1)} disabled={pagination.currentPage === 1} className={`px-4 py-2 rounded-lg font-medium transition-all ${pagination.currentPage === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-amber-800 text-white hover:bg-amber-900'}`}><ChevronLeft size={20} /></button>
                  <button onClick={() => handlePageChange(pagination.currentPage + 1)} disabled={pagination.currentPage === pagination.totalPages} className={`px-4 py-2 rounded-lg font-medium transition-all ${pagination.currentPage === pagination.totalPages ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-amber-800 text-white hover:bg-amber-900'}`}><ChevronRight size={20} /></button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MyLeaves;
