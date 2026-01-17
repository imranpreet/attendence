import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import testService from '../services/testService';
import toast from 'react-hot-toast';
import { Clock, AlertCircle, CheckCircle, Code, FileText, ArrowRight, ArrowLeft, Send } from 'lucide-react';

const TestPage = () => {
  const { leaveId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [test, setTest] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes in seconds
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    generateTest();
  }, [leaveId]);

  useEffect(() => {
    if (test && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [test, timeRemaining]);

  const generateTest = async () => {
    try {
      setLoading(true);
      const response = await testService.generateTest(leaveId);
      const testData = response.data || response.test;
      
      if (!testData || !testData.questions || testData.questions.length === 0) {
        toast.error('No questions available for this test');
        navigate('/my-leaves');
        return;
      }
      
      setTest(testData);
      const initialAnswers = {};
      testData.questions.forEach(q => { 
        const questionId = q.question?._id || q._id;
        if (questionId) {
          initialAnswers[questionId] = ''; 
        }
      });
      setAnswers(initialAnswers);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate test');
      navigate('/my-leaves');
    } finally {
      setLoading(false);
    }
  };

  const handleAutoSubmit = async () => {
    toast.error('Time\'s up! Submitting test automatically...');
    await handleSubmit();
  };

  const handleSubmit = async () => {
    if (submitting) return;
    
    if (!test || !test._id) {
      toast.error('Test data not found. Please refresh and try again.');
      return;
    }
    
    const unanswered = Object.values(answers).filter(a => !a || a.trim() === '').length;
    if (unanswered > 0 && !window.confirm(`You have ${unanswered} unanswered questions. Submit anyway?`)) return;

    try {
      setSubmitting(true);
      const formattedAnswers = Object.keys(answers).map(qId => ({
        questionId: qId,
        studentAnswer: answers[qId] || ''
      }));
      
      console.log('Submitting test:', test._id);
      console.log('Formatted answers:', formattedAnswers);
      
      await testService.submitTest(test._id, formattedAnswers);
      toast.success('Test submitted successfully!');
      navigate(`/test-result/${test._id}`);
    } catch (error) {
      console.error('Submit error:', error);
      toast.error(error.response?.data?.message || 'Failed to submit test');
      setSubmitting(false);
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getAnsweredCount = () => {
    if (!answers) return 0;
    return Object.values(answers).filter(a => a && a.trim() !== '').length;
  };

  if (loading) return <LoadingSpinner />;
  if (!test || !test.questions || test.questions.length === 0) return null;

  const currentQuestion = test.questions[currentQuestionIndex];
  if (!currentQuestion) return null;
  
  // Handle both nested and direct question structures
  const question = currentQuestion.question || currentQuestion;
  const questionId = question._id || currentQuestion._id;
  
  // Ensure question has required properties
  if (!question || !questionId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Question data is missing</h2>
          <button onClick={() => navigate('/my-leaves')} className="px-6 py-3 bg-amber-800 text-white rounded-lg">
            Back to Leaves
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      <Navbar />
      
      {/* Timer Bar */}
      <div className={`sticky top-0 z-50 ${timeRemaining < 300 ? 'bg-red-600' : 'bg-amber-800'} text-white py-4 shadow-lg`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Clock className={timeRemaining < 300 ? 'animate-pulse' : ''} size={24} />
            <span className="text-2xl font-bold">{formatTime(timeRemaining)}</span>
            {timeRemaining < 300 && (<span className="text-sm bg-white text-red-600 px-3 py-1 rounded-full font-semibold">Hurry Up!</span>)}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">Question {currentQuestionIndex + 1} of {test.questions.length}</span>
            <span className="text-sm bg-white text-amber-700 px-3 py-1 rounded-full font-semibold">{getAnsweredCount()}/{test.questions.length} Answered</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              {question.type === 'mcq' ? (<FileText className="text-amber-700" size={28} />) : (<Code className="text-purple-600" size={28} />)}
              <div>
                <h2 className="text-2xl font-bold text-stone-900">Question {currentQuestionIndex + 1}</h2>
                <p className="text-sm text-stone-600">{question.type === 'mcq' ? 'Multiple Choice' : 'Coding'} • {question.points} points</p>
              </div>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${question.difficulty === 'easy' ? 'bg-green-100 text-green-800' : question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>{question.difficulty}</span>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-stone-900 mb-4">{question.question || question.problemStatement}</h3>
          </div>

          {/* MCQ Options */}
          {question.type === 'mcq' && question.options && (
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <label key={index} className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${answers[questionId] === option ? 'border-blue-600 bg-amber-50' : 'border-stone-200 hover:border-blue-300 hover:bg-amber-50'}`}>
                  <input type="radio" name={questionId} value={option} checked={answers[questionId] === option} onChange={(e) => handleAnswerChange(questionId, e.target.value)} className="w-5 h-5 text-amber-700" />
                  <span className="ml-3 text-stone-900 font-medium">{option}</span>
                </label>
              ))}
            </div>
          )}

          {/* Coding Answer */}
          {question.type === 'coding' && (
            <div>
              {question.constraints && (<div className="mb-4 p-4 bg-amber-100 rounded-lg"><p className="text-sm text-stone-700"><strong>Constraints:</strong> {question.constraints}</p></div>)}
              {question.testCases && Array.isArray(question.testCases) && question.testCases.filter(tc => !tc.isHidden).length > 0 && (
                <div className="mb-4 p-4 bg-amber-50 rounded-lg">
                  <p className="font-semibold text-stone-900 mb-2">Sample Test Cases:</p>
                  {question.testCases.filter(tc => !tc.isHidden).map((tc, idx) => (<div key={idx} className="text-sm mb-2"><strong>Input:</strong> {tc.input}<br /><strong>Output:</strong> {tc.expectedOutput}</div>))}
                </div>
              )}
              <textarea value={answers[questionId] || ''} onChange={(e) => handleAnswerChange(questionId, e.target.value)} placeholder="Write your code here..." className="w-full h-64 p-4 border-2 border-stone-300 rounded-xl font-mono text-sm focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none resize-none" />
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between bg-white rounded-xl shadow-lg p-6">
          <button onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))} disabled={currentQuestionIndex === 0} className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${currentQuestionIndex === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-600 text-white hover:bg-gray-700'}`}>
            <ArrowLeft size={20} />Previous
          </button>

          {currentQuestionIndex === test.questions.length - 1 ? (
            <button onClick={handleSubmit} disabled={submitting} className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-all shadow-lg disabled:opacity-50">
              <Send size={20} />{submitting ? 'Submitting...' : 'Submit Test'}
            </button>
          ) : (
            <button onClick={() => setCurrentQuestionIndex(Math.min(test.questions.length - 1, currentQuestionIndex + 1))} className="flex items-center gap-2 px-6 py-3 bg-amber-800 text-white rounded-lg font-semibold hover:bg-amber-900 transition-all">
              Next<ArrowRight size={20} />
            </button>
          )}
        </div>

        {/* Question Navigator */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h3 className="font-semibold text-stone-900 mb-4">Question Navigator</h3>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {test.questions && test.questions.length > 0 && test.questions.map((q, idx) => {
              const questionId = q.question?._id || q._id;
              const isAnswered = questionId && answers[questionId] && answers[questionId].trim();
              return (
                <button key={idx} onClick={() => setCurrentQuestionIndex(idx)} className={`p-3 rounded-lg font-semibold transition-all ${idx === currentQuestionIndex ? 'bg-amber-800 text-white' : isAnswered ? 'bg-green-100 text-green-800 hover:bg-green-200' : 'bg-amber-100 text-stone-600 hover:bg-gray-200'}`}>{idx + 1}</button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestPage;
