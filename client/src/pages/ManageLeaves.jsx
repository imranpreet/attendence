import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import leaveService from '../services/leaveService';
import toast from 'react-hot-toast';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  User, 
  Calendar, 
  FileText, 
  Award,
  Eye,
  AlertCircle,
  TrendingUp
} from 'lucide-react';

const ManageLeaves = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [leaves, setLeaves] = useState([]);
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [studentHistory, setStudentHistory] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchLeaves();
  }, [filterStatus]);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const query = filterStatus !== 'all' ? `?status=${filterStatus}` : '';
      const response = await leaveService.getAllLeaves(query);
      setLeaves(response.data || []);
    } catch (error) {
      toast.error('Failed to fetch leave requests');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (leave) => {
    setSelectedLeave(leave);
    setShowModal(true);
    
    // Fetch student's leave history
    try {
      const response = await leaveService.getAllLeaves(`?student=${leave.student._id}`);
      setStudentHistory(response.data || []);
    } catch (error) {
      console.error('Failed to fetch student history');
    }
  };

  const handleApproveReject = async (leaveId, status, remarks = '') => {
    try {
      await leaveService.updateLeaveStatus(leaveId, {
        status,
        adminRemarks: remarks,
        rejectionReason: status === 'rejected' ? remarks : ''
      });
      
      toast.success(`Leave ${status} successfully!`);
      setShowModal(false);
      fetchLeaves();
    } catch (error) {
      toast.error(`Failed to ${status} leave`);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      'test-required': { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Test Pending' },
      'test-taken': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Under Review' },
      'approved': { bg: 'bg-green-100', text: 'text-green-800', label: 'Approved' },
      'rejected': { bg: 'bg-red-100', text: 'text-red-800', label: 'Rejected' },
      'retest': { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Retest Required' },
    };
    const badge = badges[status] || { bg: 'bg-gray-100', text: 'text-gray-800', label: status };
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${badge.bg} ${badge.text}`}>
        {badge.label}
      </span>
    );
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Manage Leave Requests</h1>
          <p className="text-gray-600 mt-2">Review student leave applications, test scores, and history</p>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {['all', 'test-taken', 'approved', 'rejected', 'test-required'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status === 'all' ? 'All Requests' : status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Leave Requests Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {leaves.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="mx-auto text-gray-300 mb-4" size={48} />
              <p className="text-gray-500">No leave requests found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Leave Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Test Score</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {leaves.map((leave) => (
                    <tr key={leave._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{leave.student?.name}</div>
                          <div className="text-sm text-gray-500">Roll: {leave.student?.rollNumber}</div>
                          <div className="text-sm text-gray-500">{leave.student?.department}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="capitalize text-sm text-gray-900">{leave.leaveType}</span>
                          {leave.leaveType === 'compensation' && (
                            <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full font-semibold">
                              💼 Comp
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">{leave.numberOfDays} days</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <div>{new Date(leave.startDate).toLocaleDateString('en-GB')}</div>
                        <div>to {new Date(leave.endDate).toLocaleDateString('en-GB')}</div>
                      </td>
                      <td className="px-6 py-4">
                        {leave.testScore !== null && leave.testScore !== undefined ? (
                          <div>
                            <span className={`text-lg font-bold ${getScoreColor(leave.testScore)}`}>
                              {Number(leave.testScore).toFixed(1)}%
                            </span>
                            <div className="text-xs text-gray-500 mt-1">
                              {leave.testPassed ? (
                                <span className="text-green-600 font-medium">✓ Passed</span>
                              ) : (
                                <span className="text-red-600 font-medium">✗ Failed</span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">Not taken</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(leave.status)}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleViewDetails(leave)}
                          className="inline-flex items-center px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
                        >
                          <Eye size={16} className="mr-1" />
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {showModal && selectedLeave && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6 pb-4 border-b-2 border-gray-200">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Leave Request Details</h2>
                  <p className="text-gray-600 mt-1">Complete student information and leave history</p>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-sm text-gray-500">
                      Applied on: {new Date(selectedLeave.createdAt || selectedLeave.startDate).toLocaleString('en-GB')}
                    </span>
                    {getStatusBadge(selectedLeave.status)}
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <XCircle size={28} />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Student Information */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-5 border-2 border-blue-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <User className="mr-2 text-blue-600" size={24} />
                      Student Information
                    </h3>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-3">
                        <p className="text-xs text-gray-500 uppercase">Full Name</p>
                        <p className="font-bold text-gray-900 text-lg">{selectedLeave.student?.name}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white rounded p-3">
                          <p className="text-xs text-gray-500 uppercase">Roll Number</p>
                          <p className="font-semibold text-gray-900">{selectedLeave.student?.rollNumber}</p>
                        </div>
                        <div className="bg-white rounded p-3">
                          <p className="text-xs text-gray-500 uppercase">Year</p>
                          <p className="font-semibold text-gray-900">{selectedLeave.student?.year}</p>
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <p className="text-xs text-gray-500 uppercase">Department</p>
                        <p className="font-semibold text-gray-900">{selectedLeave.student?.department}</p>
                      </div>
                      <div className="bg-white rounded p-3">
                        <p className="text-xs text-gray-500 uppercase">Email</p>
                        <p className="font-semibold text-gray-900 text-sm">{selectedLeave.student?.email}</p>
                      </div>
                    </div>
                  </div>

                  {/* Leave Details */}
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-5 border-2 border-purple-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <Calendar className="mr-2 text-purple-600" size={24} />
                      Leave Request Details
                    </h3>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-3">
                        <p className="text-xs text-gray-500 uppercase">Leave Type</p>
                        <p className="font-bold text-gray-900 text-lg capitalize flex items-center">
                          {selectedLeave.leaveType}
                          {selectedLeave.leaveType === 'compensation' && (
                            <span className="ml-2 px-2 py-0.5 bg-orange-100 text-orange-800 text-xs rounded-full font-medium">
                              💼 Compensation
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white rounded p-3">
                          <p className="text-xs text-gray-500 uppercase">Start Date</p>
                          <p className="font-semibold text-gray-900">{new Date(selectedLeave.startDate).toLocaleDateString('en-GB')}</p>
                        </div>
                        <div className="bg-white rounded p-3">
                          <p className="text-xs text-gray-500 uppercase">End Date</p>
                          <p className="font-semibold text-gray-900">{new Date(selectedLeave.endDate).toLocaleDateString('en-GB')}</p>
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <p className="text-xs text-gray-500 uppercase">Duration</p>
                        <p className="font-bold text-gray-900 text-lg">{selectedLeave.numberOfDays} Day(s)</p>
                      </div>
                      <div className="bg-white rounded p-3">
                        <p className="text-xs text-gray-500 uppercase mb-2">Reason for Leave</p>
                        <p className="text-gray-900 leading-relaxed">{selectedLeave.reason}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Test Performance */}
                  {selectedLeave.testScore !== null && selectedLeave.testScore !== undefined && (
                    <div className={`rounded-lg p-5 border-2 ${
                      selectedLeave.testPassed 
                        ? 'bg-gradient-to-br from-green-50 to-green-100 border-green-200' 
                        : 'bg-gradient-to-br from-red-50 to-red-100 border-red-200'
                    }`}>
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <Award className={`mr-2 ${selectedLeave.testPassed ? 'text-green-600' : 'text-red-600'}`} size={24} />
                        Eligibility Test Performance
                      </h3>
                      <div className="space-y-3">
                        <div className="bg-white rounded p-4 text-center">
                          <p className="text-xs text-gray-500 uppercase mb-1">Test Score</p>
                          <p className={`text-5xl font-bold ${getScoreColor(selectedLeave.testScore)}`}>
                            {Number(selectedLeave.testScore).toFixed(1)}%
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white rounded p-3">
                            <p className="text-xs text-gray-500 uppercase">Status</p>
                            <p className="font-bold text-lg">
                              {selectedLeave.testPassed ? (
                                <span className="text-green-600 flex items-center">
                                  <CheckCircle className="mr-1" size={20} />
                                  Passed
                                </span>
                              ) : (
                                <span className="text-red-600 flex items-center">
                                  <XCircle className="mr-1" size={20} />
                                  Failed
                                </span>
                              )}
                            </p>
                          </div>
                          <div className="bg-white rounded p-3">
                            <p className="text-xs text-gray-500 uppercase">Required</p>
                            <p className="font-bold text-lg text-gray-900">≥ 80%</p>
                          </div>
                        </div>
                        {selectedLeave.testPassed ? (
                          <div className="bg-green-100 border border-green-300 rounded p-3">
                            <p className="text-sm text-green-800 font-medium text-center">
                              ✅ Student is eligible for leave
                            </p>
                          </div>
                        ) : (
                          <div className="bg-red-100 border border-red-300 rounded p-3">
                            <p className="text-sm text-red-800 font-medium text-center">
                              ❌ Student did not meet the 80% requirement
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedLeave.status === 'test-required' && (
                    <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-yellow-200 rounded-lg p-5">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <AlertCircle className="mr-2 text-yellow-600" size={24} />
                        Test Status
                      </h3>
                      <div className="bg-white rounded p-4 text-center">
                        <Clock className="mx-auto mb-2 text-yellow-600" size={48} />
                        <p className="text-yellow-900 font-bold text-lg">Waiting for Test</p>
                        <p className="text-sm text-gray-600 mt-2">Student has not taken the eligibility test yet</p>
                      </div>
                    </div>
                  )}

                  {/* Previous Leave History */}
                  <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-5 border-2 border-indigo-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <TrendingUp className="mr-2 text-indigo-600" size={24} />
                      Leave History
                    </h3>
                    <div className="space-y-3">
                      {studentHistory.filter(l => l._id !== selectedLeave._id).length === 0 ? (
                        <div className="bg-white rounded p-4 text-center">
                          <p className="text-gray-600 text-sm">No previous leave records</p>
                        </div>
                      ) : (
                        <div className="max-h-48 overflow-y-auto space-y-2">
                          {studentHistory.filter(l => l._id !== selectedLeave._id).map((hist) => (
                            <div key={hist._id} className="bg-white rounded p-3 border border-indigo-200">
                              <div className="flex justify-between items-start mb-1">
                                <span className="font-semibold capitalize text-gray-900">{hist.leaveType}</span>
                                {getStatusBadge(hist.status)}
                              </div>
                              <div className="flex justify-between text-xs text-gray-500">
                                <span>{new Date(hist.startDate).toLocaleDateString('en-GB')}</span>
                                <span className="font-medium">
                                  {hist.testScore !== null && hist.testScore !== undefined 
                                    ? `${Number(hist.testScore).toFixed(1)}% score` 
                                    : 'No test'}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="pt-3 border-t-2 border-indigo-200 bg-white rounded p-3">
                        <p className="text-sm font-bold text-gray-900 flex justify-between">
                          <span>Total Approved:</span>
                          <span className="text-indigo-600">
                            {studentHistory.filter(l => l.status === 'approved').length} / 9
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons or Status Message - Below Leave History */}
                  {selectedLeave.status === 'approved' && (
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg p-6 shadow-xl">
                      <div className="flex items-center justify-center mb-3">
                        <CheckCircle size={48} className="mr-3" />
                        <div>
                          <h4 className="text-2xl font-bold">Leave Approved!</h4>
                          <p className="text-green-100 text-sm">This leave request has been approved</p>
                        </div>
                      </div>
                      {selectedLeave.adminRemarks && (
                        <div className="bg-white/20 rounded p-3 mt-3">
                          <p className="text-xs font-semibold mb-1">Admin Remarks:</p>
                          <p className="text-sm">{selectedLeave.adminRemarks}</p>
                        </div>
                      )}
                      <p className="text-center text-green-100 text-xs mt-3">
                        ✓ Student has been notified and can proceed with their leave
                      </p>
                    </div>
                  )}

                  {selectedLeave.status === 'rejected' && (
                    <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg p-6 shadow-xl">
                      <div className="flex items-center justify-center mb-3">
                        <XCircle size={48} className="mr-3" />
                        <div>
                          <h4 className="text-2xl font-bold">Leave Rejected</h4>
                          <p className="text-red-100 text-sm">This leave request has been rejected</p>
                        </div>
                      </div>
                      {selectedLeave.rejectionReason && (
                        <div className="bg-white/20 rounded p-3 mt-3">
                          <p className="text-xs font-semibold mb-1">Rejection Reason:</p>
                          <p className="text-sm">{selectedLeave.rejectionReason}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {(selectedLeave.status === 'test-taken' || selectedLeave.status === 'test-required') && (
                    <div className="grid grid-cols-3 gap-3">
                      {/* Approve Button */}
                      <button
                        onClick={() => {
                          if (!selectedLeave.testPassed && selectedLeave.testScore < 80 && selectedLeave.status === 'test-taken') {
                            const confirm = window.confirm('Student has not passed the test (score < 80%). Are you sure you want to approve?');
                            if (!confirm) return;
                          }
                          handleApproveReject(selectedLeave._id, 'approved', 'Leave approved by admin after reviewing all details');
                        }}
                        className="bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-bold transition shadow-lg hover:shadow-xl flex items-center justify-center"
                      >
                        <CheckCircle className="mr-2" size={20} />
                        Approve
                      </button>
                      
                      {/* Reject Button */}
                      <button
                        onClick={() => {
                          const reason = prompt('Enter detailed rejection reason:');
                          if (reason && reason.trim()) {
                            handleApproveReject(selectedLeave._id, 'rejected', reason);
                          }
                        }}
                        className="bg-red-600 text-white py-3 px-4 rounded-lg font-bold hover:bg-red-700 transition shadow-lg hover:shadow-xl flex items-center justify-center"
                      >
                        <XCircle className="mr-2" size={20} />
                        Reject
                      </button>
                      
                      {/* Keep Pending Button */}
                      <button
                        onClick={() => setShowModal(false)}
                        className="bg-yellow-600 text-white py-3 px-4 rounded-lg font-bold hover:bg-yellow-700 transition shadow-lg hover:shadow-xl flex items-center justify-center"
                      >
                        <Clock className="mr-2" size={20} />
                        Pending
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Compensation Details - Full Width */}
              {selectedLeave.leaveType === 'compensation' && selectedLeave.compensationDetails && (
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-5 mb-6 border-2 border-orange-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <FileText className="mr-2 text-orange-600" size={24} />
                    Compensation Work Details
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-white rounded p-3">
                      <p className="text-xs text-gray-500 uppercase">Occasion/Event</p>
                      <p className="font-bold text-gray-900">{selectedLeave.compensationDetails.occasion}</p>
                    </div>
                    <div className="bg-white rounded p-3">
                      <p className="text-xs text-gray-500 uppercase">Hours Completed</p>
                      <p className="font-bold text-gray-900">{selectedLeave.compensationDetails.hoursCompleted || 'N/A'}</p>
                    </div>
                    <div className="bg-white rounded p-3">
                      <p className="text-xs text-gray-500 uppercase">Students Present</p>
                      <p className="font-bold text-gray-900">{selectedLeave.compensationDetails.studentsPresent || 'N/A'}</p>
                    </div>
                    <div className="bg-white rounded p-3">
                      <p className="text-xs text-gray-500 uppercase">Subjects Taught</p>
                      <p className="font-semibold text-gray-900">{selectedLeave.compensationDetails.subjectsTaught || 'N/A'}</p>
                    </div>
                    <div className="md:col-span-2 bg-white rounded p-3">
                      <p className="text-xs text-gray-500 uppercase mb-1">Topics Covered</p>
                      <p className="text-gray-900">{selectedLeave.compensationDetails.topicsCovered}</p>
                    </div>
                    {selectedLeave.compensationDetails.chaptersCompleted && (
                      <div className="md:col-span-3 bg-white rounded p-3">
                        <p className="text-xs text-gray-500 uppercase mb-1">Chapters Completed</p>
                        <p className="text-gray-900">{selectedLeave.compensationDetails.chaptersCompleted}</p>
                      </div>
                    )}
                    {selectedLeave.compensationDetails.additionalNotes && (
                      <div className="md:col-span-3 bg-white rounded p-3">
                        <p className="text-xs text-gray-500 uppercase mb-1">Additional Notes</p>
                        <p className="text-gray-900">{selectedLeave.compensationDetails.additionalNotes}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Admin Remarks or Rejection Reason */}
              {(selectedLeave.adminRemarks || selectedLeave.rejectionReason) && (
                <div className={`rounded-lg p-5 mb-6 border-2 ${
                  selectedLeave.status === 'rejected'
                    ? 'bg-red-50 border-red-200'
                    : 'bg-blue-50 border-blue-200'
                }`}>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <FileText className={`mr-2 ${selectedLeave.status === 'rejected' ? 'text-red-600' : 'text-blue-600'}`} size={24} />
                    {selectedLeave.status === 'rejected' ? 'Rejection Reason' : 'Admin Remarks'}
                  </h3>
                  <div className="bg-white rounded p-4">
                    <p className="text-gray-900">
                      {selectedLeave.rejectionReason || selectedLeave.adminRemarks}
                    </p>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageLeaves;
