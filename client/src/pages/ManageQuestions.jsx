import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';
import toast from 'react-hot-toast';
import {
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Code,
  CheckSquare,
  Eye,
  X,
  Save,
  Award
} from 'lucide-react';

const ManageQuestions = () => {
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterYear, setFilterYear] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formData, setFormData] = useState({
    question: '',
    type: 'mcq',
    year: '1',
    difficulty: 'medium',
    points: 10,
    options: ['', '', '', ''],
    correctAnswer: '',
    sampleSolution: '',
    testCases: []
  });

  useEffect(() => {
    fetchQuestions();
  }, []);

  useEffect(() => {
    filterQuestions();
  }, [searchTerm, filterType, filterYear, questions]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      // Fetch all questions without pagination limit
      const response = await api.get('/questions?limit=1000');
      console.log('Questions response:', response.data); // Debug log
      const questionsData = response.data.data || response.data || [];
      console.log(`Total questions fetched: ${questionsData.length}`);
      setQuestions(questionsData);
    } catch (error) {
      toast.error('Failed to fetch questions');
      console.error('Error:', error);
      setQuestions([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const filterQuestions = () => {
    let filtered = [...questions];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(q =>
        q.question?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Type filter
    if (filterType !== 'all') {
      filtered = filtered.filter(q => q.type === filterType);
    }

    // Year filter
    if (filterYear !== 'all') {
      filtered = filtered.filter(q => q.year === parseInt(filterYear));
    }

    setFilteredQuestions(filtered);
  };

  const handleOpenModal = (question = null) => {
    if (question) {
      setEditingQuestion(question);
      setFormData({
        question: question.question,
        type: question.type,
        year: question.year?.toString() || '1',
        difficulty: question.difficulty || 'medium',
        points: question.points || 10,
        options: question.options || ['', '', '', ''],
        correctAnswer: question.correctAnswer || '',
        sampleSolution: question.sampleSolution || '',
        testCases: question.testCases || []
      });
    } else {
      setEditingQuestion(null);
      setFormData({
        question: '',
        type: 'mcq',
        year: '1',
        difficulty: 'medium',
        points: 10,
        options: ['', '', '', ''],
        correctAnswer: '',
        sampleSolution: '',
        testCases: []
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingQuestion(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData(prev => ({ ...prev, options: newOptions }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingQuestion) {
        await api.put(`/questions/${editingQuestion._id}`, formData);
        toast.success('Question updated successfully!');
      } else {
        await api.post('/questions', formData);
        toast.success('Question created successfully!');
      }
      handleCloseModal();
      fetchQuestions();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save question');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this question?')) {
      return;
    }

    try {
      await api.delete(`/questions/${id}`);
      toast.success('Question deleted successfully!');
      fetchQuestions();
    } catch (error) {
      toast.error('Failed to delete question');
    }
  };

  const getTypeBadge = (type) => {
    return type === 'mcq' ? (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
        <CheckSquare size={14} className="mr-1" />
        MCQ
      </span>
    ) : (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
        <Code size={14} className="mr-1" />
        Coding
      </span>
    );
  };

  const getDifficultyBadge = (difficulty) => {
    const badges = {
      easy: { bg: 'bg-green-100', text: 'text-green-800' },
      medium: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
      hard: { bg: 'bg-red-100', text: 'text-red-800' }
    };
    const badge = badges[difficulty?.toLowerCase()] || badges.medium;
    const label = difficulty ? String(difficulty).charAt(0).toUpperCase() + String(difficulty).slice(1) : 'Medium';
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${badge.bg} ${badge.text}`}>
        {label}
      </span>
    );
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-stone-900 mb-2">Manage Questions</h1>
            <p className="text-stone-600">Create and manage test questions ({filteredQuestions.length} total)</p>
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-amber-700 hover:to-orange-700 transition-all shadow-lg flex items-center"
          >
            <Plus size={20} className="mr-2" />
            Add Question
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            {/* Type Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-3 text-gray-400" size={20} />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent appearance-none"
              >
                <option value="all">All Types</option>
                <option value="mcq">MCQ Questions</option>
                <option value="coding">Coding Questions</option>
              </select>
            </div>

            {/* Year Filter */}
            <div className="relative">
              <Award className="absolute left-3 top-3 text-gray-400" size={20} />
              <select
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent appearance-none"
              >
                <option value="all">All Years</option>
                <option value="1">Year 1</option>
                <option value="2">Year 2</option>
              </select>
            </div>
          </div>
        </div>

        {/* Questions Grid */}
        <div className="grid grid-cols-1 gap-4">
          {filteredQuestions.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <Code size={64} className="mx-auto mb-4 text-gray-300" />
              <h3 className="text-2xl font-bold text-stone-900 mb-2">No Questions Found</h3>
              <p className="text-stone-600 mb-6">Start by adding some questions to the question bank.</p>
              <button
                onClick={() => handleOpenModal()}
                className="bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
              >
                Add Your First Question
              </button>
            </div>
          ) : (
            filteredQuestions.map((q) => (
              <div key={q._id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getTypeBadge(q.type)}
                      {getDifficultyBadge(q.difficulty)}
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        Year {String(q.year || 1)}
                      </span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                        {String(q.points || 10)} points
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{q.question}</h3>
                    
                    {q.type === 'mcq' && q.options && Array.isArray(q.options) && (
                      <div className="mt-3 space-y-1">
                        {q.options.map((option, idx) => (
                          <div
                            key={idx}
                            className={`text-sm px-3 py-2 rounded ${
                              option === q.correctAnswer
                                ? 'bg-green-50 text-green-800 font-medium border border-green-200'
                                : 'bg-gray-50 text-gray-700'
                            }`}
                          >
                            {String.fromCharCode(65 + idx)}. {String(option)}
                            {option === q.correctAnswer && ' ✓'}
                          </div>
                        ))}
                      </div>
                    )}

                    {q.type === 'coding' && q.sampleSolution && (
                      <div className="mt-3 bg-gray-900 text-gray-100 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                        <pre className="whitespace-pre-wrap">{q.sampleSolution.substring(0, 200)}...</pre>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleOpenModal(q)}
                      className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                      title="Edit Question"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(q._id)}
                      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                      title="Delete Question"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-amber-600 to-orange-600 text-white p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold">
                {editingQuestion ? 'Edit Question' : 'Add New Question'}
              </h2>
              <button onClick={handleCloseModal} className="hover:bg-white/20 p-2 rounded-lg transition">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Question Type and Year */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Question Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    required
                  >
                    <option value="mcq">MCQ</option>
                    <option value="coding">Coding</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    required
                  >
                    <option value="1">Year 1</option>
                    <option value="2">Year 2</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                  <select
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
              </div>

              {/* Points */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Points</label>
                <input
                  type="number"
                  name="points"
                  value={formData.points}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  min="1"
                  required
                />
              </div>

              {/* Question Text */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
                <textarea
                  name="question"
                  value={formData.question}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Enter your question here..."
                  required
                />
              </div>

              {/* MCQ Options */}
              {formData.type === 'mcq' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Options</label>
                    <div className="space-y-2">
                      {formData.options.map((option, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-600 w-8">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <input
                            type="text"
                            value={option}
                            onChange={(e) => handleOptionChange(idx, e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                            placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                            required
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Correct Answer</label>
                    <select
                      name="correctAnswer"
                      value={formData.correctAnswer}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select correct answer</option>
                      {formData.options.map((option, idx) => (
                        <option key={idx} value={option}>
                          {String.fromCharCode(65 + idx)}. {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {/* Coding Solution */}
              {formData.type === 'coding' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sample Solution</label>
                  <textarea
                    name="sampleSolution"
                    value={formData.sampleSolution}
                    onChange={handleInputChange}
                    rows="10"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent font-mono text-sm"
                    placeholder="Enter sample solution code here..."
                  />
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-amber-700 hover:to-orange-700 transition-all flex items-center justify-center"
                >
                  <Save size={20} className="mr-2" />
                  {editingQuestion ? 'Update Question' : 'Create Question'}
                </button>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageQuestions;
