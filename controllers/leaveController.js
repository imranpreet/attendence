const LeaveRequest = require('../models/LeaveRequest');
const TestAttempt = require('../models/TestAttempt');
const EligibilityTest = require('../models/EligibilityTest');

/**
 * @desc    Create a new leave request
 * @route   POST /api/leaves
 * @access  Private (Student)
 */
const createLeaveRequest = async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason, attachment } = req.body;

    console.log('Creating leave request with data:', { leaveType, startDate, endDate, reason, userId: req.user.id });

    // Check if student has passed eligibility test
    const passedEligibilityTest = await EligibilityTest.findOne({
      student: req.user.id,
      passed: true,
      status: 'evaluated'
    });

    if (!passedEligibilityTest) {
      return res.status(403).json({
        success: false,
        message: 'You must pass the eligibility test with 80% or above before applying for leave'
      });
    }

    // Check if student has reached maximum leaves limit (9 leaves per semester)
    const approvedLeaves = await LeaveRequest.countDocuments({
      student: req.user.id,
      status: 'approved'
    });

    console.log('Approved leaves count:', approvedLeaves);

    if (approvedLeaves >= 9) {
      return res.status(400).json({
        success: false,
        message: 'You have reached the maximum limit of 9 approved leaves per semester'
      });
    }

    // Calculate number of days
    const start = new Date(startDate);
    const end = new Date(endDate);
    const numberOfDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

    // Create leave request
    const leaveRequest = await LeaveRequest.create({
      student: req.user.id,
      leaveType,
      startDate,
      endDate,
      numberOfDays,
      reason,
      attachment,
      status: 'test-required'
    });

    console.log('Leave request created:', leaveRequest._id);

    await leaveRequest.populate('student', 'name email rollNumber');

    res.status(201).json({
      success: true,
      message: 'Leave request created successfully. Please attempt the test to proceed.',
      data: leaveRequest
    });
  } catch (error) {
    console.error('Error creating leave request:', error.message);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Error creating leave request',
      error: error.message
    });
  }
};

/**
 * @desc    Get all leave requests for logged in student
 * @route   GET /api/leaves/my-leaves
 * @access  Private (Student)
 */
const getMyLeaveRequests = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const leaveRequests = await LeaveRequest.find({ student: req.user.id })
      .populate('testAttempt')
      .populate('approvedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await LeaveRequest.countDocuments({ student: req.user.id });

    res.status(200).json({
      success: true,
      count: leaveRequests.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: leaveRequests
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching leave requests',
      error: error.message
    });
  }
};

/**
 * @desc    Get single leave request
 * @route   GET /api/leaves/:id
 * @access  Private
 */
const getLeaveRequest = async (req, res) => {
  try {
    const leaveRequest = await LeaveRequest.findById(req.params.id)
      .populate('student', 'name email rollNumber department year')
      .populate('testAttempt')
      .populate('approvedBy', 'name email');

    if (!leaveRequest) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }

    // Check authorization
    if (req.user.role === 'student' && leaveRequest.student._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this leave request'
      });
    }

    res.status(200).json({
      success: true,
      data: leaveRequest
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching leave request',
      error: error.message
    });
  }
};

/**
 * @desc    Get all leave requests (Admin)
 * @route   GET /api/leaves
 * @access  Private (Admin)
 */
const getAllLeaveRequests = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const status = req.query.status;

    const query = status ? { status } : {};

    const leaveRequests = await LeaveRequest.find(query)
      .populate('student', 'name email rollNumber department year')
      .populate('testAttempt')
      .populate('approvedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await LeaveRequest.countDocuments(query);

    res.status(200).json({
      success: true,
      count: leaveRequests.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: leaveRequests
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching leave requests',
      error: error.message
    });
  }
};

/**
 * @desc    Update leave request status
 * @route   PUT /api/leaves/:id/status
 * @access  Private (Admin)
 */
const updateLeaveStatus = async (req, res) => {
  try {
    const { status, adminRemarks, rejectionReason } = req.body;

    const leaveRequest = await LeaveRequest.findById(req.params.id);

    if (!leaveRequest) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }

    leaveRequest.status = status;
    leaveRequest.adminRemarks = adminRemarks;

    if (status === 'approved') {
      leaveRequest.approvedBy = req.user.id;
      leaveRequest.approvedAt = new Date();
    }

    if (status === 'rejected') {
      leaveRequest.rejectionReason = rejectionReason;
      leaveRequest.rejectedAt = new Date();
    }

    await leaveRequest.save();

    res.status(200).json({
      success: true,
      message: `Leave request ${status} successfully`,
      data: leaveRequest
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating leave status',
      error: error.message
    });
  }
};

/**
 * @desc    Delete leave request
 * @route   DELETE /api/leaves/:id
 * @access  Private (Student - own requests only)
 */
const deleteLeaveRequest = async (req, res) => {
  try {
    const leaveRequest = await LeaveRequest.findById(req.params.id);

    if (!leaveRequest) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }

    // Check authorization
    if (leaveRequest.student.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this leave request'
      });
    }

    // Can't delete if already approved
    if (leaveRequest.status === 'approved') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete approved leave request'
      });
    }

    await leaveRequest.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Leave request deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting leave request',
      error: error.message
    });
  }
};

/**
 * @desc    Get leave statistics
 * @route   GET /api/leaves/stats/summary
 * @access  Private
 */
const getLeaveStats = async (req, res) => {
  try {
    const query = req.user.role === 'student' ? { student: req.user.id } : {};

    const stats = await LeaveRequest.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const total = await LeaveRequest.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        total,
        byStatus: stats
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching leave statistics',
      error: error.message
    });
  }
};

module.exports = {
  createLeaveRequest,
  getMyLeaveRequests,
  getLeaveRequest,
  getAllLeaveRequests,
  updateLeaveStatus,
  deleteLeaveRequest,
  getLeaveStats
};
