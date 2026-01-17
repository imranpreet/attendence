import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Calendar, BookOpen, FileText, Send, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import leaveService from '../services/leaveService';

const CompensationLeave = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    occasion: '',
    topicsCovered: '',
    chaptersCompleted: '',
    subjectsTaught: '',
    hoursCompleted: '',
    additionalNotes: '',
    studentsPresent: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.date || !formData.occasion || !formData.topicsCovered) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      setLoading(true);
      
      // Prepare compensation data
      const compensationData = {
        leaveType: 'compensation',
        startDate: formData.date,
        endDate: formData.date,
        reason: `Compensation for ${formData.occasion}`,
        compensationDetails: {
          occasion: formData.occasion,
          topicsCovered: formData.topicsCovered,
          chaptersCompleted: formData.chaptersCompleted,
          subjectsTaught: formData.subjectsTaught,
          hoursCompleted: formData.hoursCompleted,
          additionalNotes: formData.additionalNotes,
          studentsPresent: formData.studentsPresent,
        }
      };

      await leaveService.applyForLeave(compensationData);
      
      toast.success('Compensation leave submitted successfully!');
      navigate('/student/my-leaves');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to submit compensation leave');
      console.error('Compensation submit error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-orange-100 p-3 rounded-lg">
              <Calendar className="text-orange-600" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Compensation Leave</h1>
              <p className="text-gray-600">Submit details for festival/Sunday compensation</p>
            </div>
          </div>
        </div>

        {/* Information Banner */}
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-blue-600 flex-shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">About Compensation Leave</h3>
              <p className="text-blue-800 text-sm">
                If you worked on a festival day or Sunday to compensate for missed classes, 
                please fill this form with complete details of the work done, topics covered, 
                and students present.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6">
          <div className="space-y-6">
            {/* Date and Occasion */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Compensation Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                />
                <p className="text-xs text-gray-500 mt-1">Date when you worked</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Occasion/Reason <span className="text-red-500">*</span>
                </label>
                <select
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                >
                  <option value="">Select occasion</option>
                  <option value="Sunday">Sunday</option>
                  <option value="Diwali">Diwali</option>
                  <option value="Holi">Holi</option>
                  <option value="Independence Day">Independence Day</option>
                  <option value="Republic Day">Republic Day</option>
                  <option value="Gandhi Jayanti">Gandhi Jayanti</option>
                  <option value="Christmas">Christmas</option>
                  <option value="Eid">Eid</option>
                  <option value="Other Festival">Other Festival</option>
                </select>
              </div>
            </div>

            {/* Topics Covered */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <BookOpen className="inline mr-2" size={16} />
                Topics Covered <span className="text-red-500">*</span>
              </label>
              <textarea
                name="topicsCovered"
                value={formData.topicsCovered}
                onChange={handleChange}
                required
                rows="4"
                placeholder="List all topics covered in detail... e.g., Data Structures: Arrays, Linked Lists, Stacks; Algorithms: Sorting, Searching..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              />
              <p className="text-xs text-gray-500 mt-1">Provide detailed list of topics taught</p>
            </div>

            {/* Chapters Completed */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Chapters/Units Completed
              </label>
              <textarea
                name="chaptersCompleted"
                value={formData.chaptersCompleted}
                onChange={handleChange}
                rows="3"
                placeholder="e.g., Chapter 3: Functions, Chapter 4: Arrays, Unit 2: Object Oriented Programming..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              />
            </div>

            {/* Subjects Taught */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Subjects Taught
                </label>
                <input
                  type="text"
                  name="subjectsTaught"
                  value={formData.subjectsTaught}
                  onChange={handleChange}
                  placeholder="e.g., Mathematics, Computer Science, Physics"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Total Hours Completed
                </label>
                <input
                  type="number"
                  name="hoursCompleted"
                  value={formData.hoursCompleted}
                  onChange={handleChange}
                  min="1"
                  max="12"
                  placeholder="e.g., 6"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                />
                <p className="text-xs text-gray-500 mt-1">Number of teaching hours</p>
              </div>
            </div>

            {/* Students Present */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Number of Students Present
              </label>
              <input
                type="number"
                name="studentsPresent"
                value={formData.studentsPresent}
                onChange={handleChange}
                min="1"
                placeholder="e.g., 45"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              />
              <p className="text-xs text-gray-500 mt-1">Total attendance on that day</p>
            </div>

            {/* Additional Notes */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FileText className="inline mr-2" size={16} />
                Additional Notes/Details
              </label>
              <textarea
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleChange}
                rows="4"
                placeholder="Any additional information, special activities conducted, practicals done, assignments given, etc..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              />
            </div>

            {/* Summary Box */}
            <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-4">
              <h3 className="font-semibold text-orange-900 mb-2">Submission Summary</h3>
              <div className="text-sm text-orange-800 space-y-1">
                <p>📅 Date: {formData.date || 'Not selected'}</p>
                <p>🎉 Occasion: {formData.occasion || 'Not selected'}</p>
                <p>📚 Topics: {formData.topicsCovered ? 'Provided' : 'Not provided'}</p>
                <p>⏰ Hours: {formData.hoursCompleted || 'Not specified'}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate('/student/dashboard')}
                className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className={`flex-1 px-6 py-3 rounded-lg font-semibold text-white transition-all flex items-center justify-center gap-2 ${
                  loading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg hover:shadow-xl'
                }`}
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Submit Compensation Leave
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompensationLeave;
