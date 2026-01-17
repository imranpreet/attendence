import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { startEligibilityTest, submitEligibilityTest } from '../services/eligibilityService';
import { Code, CheckCircle, XCircle, Clock, Award, BookOpen } from 'lucide-react';

const EligibilityTest = () => {
  const [testData, setTestData] = useState(null);
  const [answers, setAnswers] = useState({});
  const [codingAnswers, setCodingAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes in seconds
  const [error, setError] = useState('');
  const [currentStage, setCurrentStage] = useState('quiz'); // 'quiz', 'coding', 'assessment'
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [codingQuestions, setCodingQuestions] = useState([]);
  const [showAnswers, setShowAnswers] = useState(false); // Toggle for viewing detailed answers
  const navigate = useNavigate();

  useEffect(() => {
    initializeTest();
  }, []);

  useEffect(() => {
    if (!testData) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [testData]);

  const initializeTest = async () => {
    try {
      setLoading(true);
      const data = await startEligibilityTest();
      setTestData(data);
      
      // Separate quiz (MCQ) and coding questions
      const quiz = data.questions.filter(q => q.type === 'mcq');
      const coding = data.questions.filter(q => q.type === 'coding');
      
      setQuizQuestions(quiz);
      setCodingQuestions(coding);
      
      // Calculate time remaining based on expiry
      const expiresAt = new Date(data.expiresAt);
      const now = new Date();
      const secondsRemaining = Math.floor((expiresAt - now) / 1000);
      setTimeRemaining(Math.max(0, secondsRemaining));
    } catch (err) {
      const errorMessage = err.error || err.message || 'Failed to start test';
      setError(errorMessage);
      console.error('Start test error:', err);
      console.error('Full error object:', JSON.stringify(err, null, 2));
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleCodingAnswerChange = (questionId, answer) => {
    setCodingAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleQuizComplete = () => {
    if (Object.keys(answers).length < quizQuestions.length) {
      const confirmProceed = window.confirm(
        `You have answered ${Object.keys(answers).length} out of ${quizQuestions.length} quiz questions. Proceed to coding section anyway?`
      );
      if (!confirmProceed) return;
    }
    setCurrentStage('coding');
  };

  const handleAutoSubmit = async () => {
    await handleSubmit(true);
  };

  const handleSubmit = async (isAuto = false) => {
    const totalQuestions = quizQuestions.length + codingQuestions.length;
    const answeredQuestions = Object.keys(answers).length + Object.keys(codingAnswers).length;

    if (!isAuto && answeredQuestions < totalQuestions) {
      const confirmSubmit = window.confirm(
        `You have answered ${answeredQuestions} out of ${totalQuestions} questions. Are you sure you want to submit?`
      );
      if (!confirmSubmit) return;
    }

    setSubmitting(true);
    // Combine quiz and coding answers
    const allAnswers = [
      ...Object.entries(answers).map(([questionId, answer]) => ({
        questionId,
        answer
      })),
      ...Object.entries(codingAnswers).map(([questionId, answer]) => ({
        questionId,
        answer
      }))
    ];

    let result = null;
    let submitError = null;
    try {
      result = await submitEligibilityTest(testData.testId, allAnswers);
    } catch (err) {
      // If already submitted or evaluated, try to fetch the result details
      submitError = err?.error || err?.message || 'Failed to submit test';
      try {
        result = await import('../services/eligibilityService').then(m => m.getEligibilityTestDetails(testData.testId));
      } catch (fetchErr) {
        setError(submitError + ' (Also failed to fetch result details)');
        setSubmitting(false);
        return;
      }
    }

    // Show assessment view with result (even if error occurred)
    setCurrentStage('assessment');
    setTestData(prev => ({ ...prev, result }));
    setSubmitting(false);
    if (submitError) setError(submitError); // Optionally show error, but still show result
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Preparing your eligibility test...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && !testData) {
    const isActiveTestError = error.includes('active test') || error.includes('already have');
    const isYear3Error = error.includes('3rd year') || error.includes('not available');
    
    // Show proper information page for Year 3 students
    if (isYear3Error) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <Navbar />
          <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
              {/* Main Info Card */}
              <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-4">
                    <BookOpen className="text-blue-600" size={40} />
                  </div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">Eligibility Test Information</h1>
                  <p className="text-gray-600">Current availability by year</p>
                </div>

                {/* Year-wise Information */}
                <div className="space-y-4">
                  {/* Year 1 */}
                  <div className="border border-green-200 bg-green-50 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="flex-shrink-0">
                          <CheckCircle className="text-green-600" size={32} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-800 mb-2">1st Year Students</h3>
                          <p className="text-gray-700 mb-3">Eligibility test is <span className="font-semibold text-green-700">available</span></p>
                          <div className="bg-white rounded p-3 text-sm mb-4">
                            <p className="text-gray-600 mb-1"><strong>Test Level:</strong> Basic (Easy)</p>
                            <p className="text-gray-600 mb-1"><strong>Topics:</strong> Fundamental JavaScript & Python concepts</p>
                            <p className="text-gray-600"><strong>Duration:</strong> 30 minutes</p>
                          </div>
                          <button
                            onClick={async () => {
                              setError('');
                              setLoading(true);
                              try {
                                await initializeTest();
                              } catch (err) {
                                setError(err.error || err.message || 'Failed to start test');
                                setLoading(false);
                              }
                            }}
                            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-md flex items-center gap-2"
                          >
                            <BookOpen size={20} />
                            Start Test
                          </button>
                        </div>
                      </div>
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold h-fit">Active</span>
                    </div>
                  </div>

                  {/* Year 2 */}
                  <div className="border border-green-200 bg-green-50 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="flex-shrink-0">
                          <CheckCircle className="text-green-600" size={32} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-800 mb-2">2nd Year Students</h3>
                          <p className="text-gray-700 mb-3">Eligibility test is <span className="font-semibold text-green-700">available</span></p>
                          <div className="bg-white rounded p-3 text-sm mb-4">
                            <p className="text-gray-600 mb-1"><strong>Test Level:</strong> Intermediate (Medium)</p>
                            <p className="text-gray-600 mb-1"><strong>Topics:</strong> Advanced JavaScript & Python programming</p>
                            <p className="text-gray-600"><strong>Duration:</strong> 30 minutes</p>
                          </div>
                          <button
                            onClick={async () => {
                              setError('');
                              setLoading(true);
                              try {
                                await initializeTest();
                              } catch (err) {
                                setError(err.error || err.message || 'Failed to start test');
                                setLoading(false);
                              }
                            }}
                            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-md flex items-center gap-2"
                          >
                            <BookOpen size={20} />
                            Start Test
                          </button>
                        </div>
                      </div>
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold h-fit">Active</span>
                    </div>
                  </div>

                  {/* Year 3 - Not Available */}
                  <div className="border border-orange-200 bg-orange-50 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <XCircle className="text-orange-600" size={32} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800 mb-2">3rd Year Students</h3>
                          <p className="text-gray-700 mb-3">Eligibility test is <span className="font-semibold text-orange-700">not available yet</span></p>
                          <div className="bg-white rounded p-3 text-sm">
                            <p className="text-gray-600 mb-2">
                              <strong>Status:</strong> The eligibility test for 3rd year students is currently under development.
                            </p>
                            <p className="text-gray-600">
                              <strong>Note:</strong> Please contact the administration for more information about when this will be available.
                            </p>
                          </div>
                        </div>
                      </div>
                      <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold">Inactive</span>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <Award className="text-blue-600" size={20} />
                    Important Information
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>You must score <strong>80% or above</strong> to be eligible for leave applications</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>The test includes both <strong>Multiple Choice Questions (MCQ)</strong> and <strong>Coding Questions</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>You can retake the test if needed</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>For any queries, please contact the administration</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="text-center">
                <button
                  onClick={() => navigate('/student-dashboard')}
                  className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-semibold shadow-lg"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }
    
    // Show error page for other errors
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md text-center">
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Error</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <div className="flex gap-4 justify-center">
              {isActiveTestError && (
                <button
                  onClick={async () => {
                    setError('');
                    setLoading(true);
                    try {
                      // Just retry - backend now auto-cancels old tests
                      await initializeTest();
                    } catch (err) {
                      setError(err.error || err.message || 'Failed to start test');
                      setLoading(false);
                    }
                  }}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Retake Test
                </button>
              )}
              <button
                onClick={() => navigate('/student-dashboard')}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = testData?.questions.length || 0;
  const codingAnsweredCount = Object.keys(codingAnswers).length;

  // Render Quiz Stage
  const renderQuizStage = () => (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <BookOpen className="text-indigo-600" size={32} />
              <h1 className="text-3xl font-bold text-gray-800">Quiz Section</h1>
            </div>
            <p className="text-gray-600">
              Answer the multiple choice questions
            </p>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${timeRemaining < 300 ? 'text-red-600 animate-pulse' : 'text-indigo-600'}`}>
              {formatTime(timeRemaining)}
            </div>
            <p className="text-sm text-gray-500">Time Remaining</p>
          </div>
        </div>
        
        <div className="mt-4 bg-gray-100 rounded-lg p-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Quiz Progress</span>
            <span className="font-semibold text-gray-800">
              {answeredCount} / {quizQuestions.length} answered
            </span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(answeredCount / quizQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-6">
        {quizQuestions.map((question, index) => (
          <div key={question._id} className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-start mb-4">
              <span className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                {index + 1}
              </span>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {question.question}
                </h3>
                <p className="text-sm text-gray-500">
                  {question.points} {question.points === 1 ? 'point' : 'points'}
                </p>
              </div>
            </div>
            
            <div className="ml-12 space-y-3">
              {question.options?.map((option, optIndex) => (
                <label
                  key={optIndex}
                  className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    answers[question._id] === option
                      ? 'border-indigo-600 bg-indigo-50'
                      : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${question._id}`}
                    value={option.text}
                    checked={answers[question._id] === option.text}
                    onChange={() => handleAnswerChange(question._id, option.text)}
                    className="w-5 h-5 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="ml-3 text-gray-700">{option.text}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Next Button */}
      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-600">
            {answeredCount < quizQuestions.length && (
              <p className="text-yellow-600 font-semibold">
                ⚠️ You have {quizQuestions.length - answeredCount} unanswered questions
              </p>
            )}
            {answeredCount === quizQuestions.length && (
              <p className="text-green-600 font-semibold">
                ✓ All quiz questions answered
              </p>
            )}
          </div>
          
          <button
            onClick={handleQuizComplete}
            className="px-8 py-3 rounded-lg font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
          >
            Next: Coding Section
            <Code size={20} />
          </button>
        </div>
      </div>
    </div>
  );

  // Render Coding Stage
  const renderCodingStage = () => (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Code className="text-purple-600" size={32} />
              <h1 className="text-3xl font-bold text-gray-800">Coding Section</h1>
            </div>
            <p className="text-gray-600">
              Solve {codingQuestions.length} coding problems
            </p>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${timeRemaining < 300 ? 'text-red-600 animate-pulse' : 'text-purple-600'}`}>
              {formatTime(timeRemaining)}
            </div>
            <p className="text-sm text-gray-500">Time Remaining</p>
          </div>
        </div>
        
        <div className="mt-4 bg-gray-100 rounded-lg p-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Coding Progress</span>
            <span className="font-semibold text-gray-800">
              {codingAnsweredCount} / {codingQuestions.length} answered
            </span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(codingAnsweredCount / codingQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Coding Questions */}
      <div className="space-y-6">
        {codingQuestions.map((question, index) => (
          <div key={question._id} className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-start mb-4">
              <span className="bg-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0 text-lg">
                {index + 1}
              </span>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {question.question}
                </h3>
                
                {question.problemStatement && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Problem Statement:</h4>
                    <p className="text-gray-600 whitespace-pre-wrap">{question.problemStatement}</p>
                  </div>
                )}
                
                {question.inputFormat && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Input Format:</h4>
                    <p className="text-gray-600 whitespace-pre-wrap bg-gray-50 p-3 rounded">{question.inputFormat}</p>
                  </div>
                )}
                
                {question.outputFormat && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Output Format:</h4>
                    <p className="text-gray-600 whitespace-pre-wrap bg-gray-50 p-3 rounded">{question.outputFormat}</p>
                  </div>
                )}
                
                {question.constraints && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Constraints:</h4>
                    <p className="text-gray-600 whitespace-pre-wrap text-sm bg-gray-50 p-3 rounded">{question.constraints}</p>
                  </div>
                )}
                
                {question.testCases && question.testCases.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Sample Test Cases:</h4>
                    {question.testCases.slice(0, 2).map((tc, tcIndex) => (
                      <div key={tcIndex} className="bg-gray-50 p-3 rounded mb-2">
                        <p className="text-sm"><span className="font-semibold">Input:</span> {tc.input}</p>
                        <p className="text-sm"><span className="font-semibold">Output:</span> {tc.expectedOutput}</p>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="mt-4">
                  <label className="block font-semibold text-gray-700 mb-2">
                    Your Solution:
                  </label>
                  <textarea
                    value={codingAnswers[question._id] || ''}
                    onChange={(e) => handleCodingAnswerChange(question._id, e.target.value)}
                    placeholder="Write your code here..."
                    className="w-full h-64 p-4 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:ring-2 focus:ring-purple-200 font-mono text-sm"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    {question.points} points • You can write your solution in any programming language
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}
        
        <div className="flex justify-between items-center">
          <button
            onClick={() => setCurrentStage('quiz')}
            className="px-6 py-3 rounded-lg font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition-all"
          >
            ← Back to Quiz
          </button>
          
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600">
              {codingAnsweredCount < codingQuestions.length && (
                <p className="text-yellow-600 font-semibold">
                  ⚠️ You have {codingQuestions.length - codingAnsweredCount} unanswered coding questions
                </p>
              )}
              {codingAnsweredCount === codingQuestions.length && (
                <p className="text-green-600 font-semibold">
                  ✓ All coding questions answered
                </p>
              )}
            </div>
            
            <button
              onClick={() => handleSubmit(false)}
              disabled={submitting}
              className={`px-8 py-3 rounded-lg font-semibold text-white transition-all flex items-center gap-2 ${
                submitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-700 shadow-lg hover:shadow-xl'
              }`}
            >
              {submitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Submitting...
                </>
              ) : (
                <>
                  Submit Test
                  <CheckCircle size={20} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Render Assessment Stage
  const renderAssessmentStage = () => {
    const result = testData?.result;
    const passed = result?.passed || false;
    const pointsEarned = result?.pointsEarned || 0;
    const totalPoints = result?.totalPoints || 0;
    
    // Calculate question statistics
    const totalQuestions = result?.questions?.length || (quizQuestions.length + codingQuestions.length);
    const correctAnswers = result?.questions?.filter(q => q.isCorrect).length || 0;
    const totalAnswered = result?.questions?.filter(q => q.studentAnswer && q.studentAnswer !== '').length || 0;
    
    // Calculate percentage based on CORRECT ANSWERS, not points
    const score = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8 max-w-5xl">
          {/* Result Banner */}
          <div className={`rounded-2xl shadow-2xl p-8 mb-8 text-center ${
            passed ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-red-500 to-rose-600'
          }`}>
            <div className="inline-flex items-center justify-center w-28 h-28 bg-white rounded-full mb-6">
              {passed ? (
                <CheckCircle className="text-green-600" size={72} />
              ) : (
                <XCircle className="text-red-600" size={72} />
              )}
            </div>
            
            <h1 className="text-5xl font-bold text-white mb-4">
              {passed ? '🎉 Congratulations!' : '📝 Test Complete'}
            </h1>
            <p className="text-white text-xl opacity-90">
              {passed 
                ? 'You have passed the eligibility test and can now apply for leave!' 
                : 'Unfortunately, you did not reach the 80% threshold. You can retake the test.'}
            </p>
          </div>

          {/* Score Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Performance</h2>
              
              {/* Circular Progress */}
              <div className="relative inline-flex items-center justify-center mb-6">
                <svg className="transform -rotate-90 w-48 h-48">
                  <circle cx="96" cy="96" r="88" stroke="#e5e7eb" strokeWidth="12" fill="none" />
                  <circle 
                    cx="96" cy="96" r="88" 
                    stroke={passed ? '#10b981' : '#ef4444'} 
                    strokeWidth="12" 
                    fill="none" 
                    strokeDasharray={`${score * 5.53} 553`} 
                    strokeLinecap="round" 
                  />
                </svg>
                <div className="absolute">
                  <div className="text-6xl font-bold text-gray-900">{score}%</div>
                  <div className="text-sm text-gray-600 mt-1">Your Score</div>
                </div>
              </div>

              <div className={`inline-block px-6 py-3 rounded-full text-lg font-bold ${
                passed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {passed ? '✓ Passed (80% required)' : '✗ Not Passed (80% required)'}
              </div>
            </div>

            {/* Detailed Stats */}
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center border-2 border-blue-200">
                <Award className="mx-auto mb-3 text-blue-600" size={32} />
                <div className="text-3xl font-bold text-gray-900">{pointsEarned}</div>
                <div className="text-sm text-gray-600 mt-1">Points Earned</div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 text-center border-2 border-purple-200">
                <Award className="mx-auto mb-3 text-purple-600" size={32} />
                <div className="text-3xl font-bold text-gray-900">{totalPoints}</div>
                <div className="text-sm text-gray-600 mt-1">Total Points</div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 text-center border-2 border-green-200">
                <CheckCircle className="mx-auto mb-3 text-green-600" size={32} />
                <div className="text-3xl font-bold text-gray-900">{correctAnswers}/{totalQuestions}</div>
                <div className="text-sm text-gray-600 mt-1">Correct Answers</div>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 text-center border-2 border-orange-200">
                <BookOpen className="mx-auto mb-3 text-orange-600" size={32} />
                <div className="text-3xl font-bold text-gray-900">{totalAnswered}/{totalQuestions}</div>
                <div className="text-sm text-gray-600 mt-1">Questions Attempted</div>
              </div>
            </div>

            {/* Correct vs Wrong Breakdown */}
            <div className="bg-gradient-to-r from-green-50 via-yellow-50 to-red-50 rounded-xl p-6 mb-8 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Answer Analysis</h3>
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div className="bg-green-100 rounded-lg p-4 text-center border-2 border-green-300">
                  <CheckCircle className="mx-auto mb-2 text-green-600" size={32} />
                  <div className="text-3xl font-bold text-green-800">{correctAnswers}</div>
                  <div className="text-sm text-green-700 font-semibold">Correct Answers</div>
                </div>
                <div className="bg-red-100 rounded-lg p-4 text-center border-2 border-red-300">
                  <XCircle className="mx-auto mb-2 text-red-600" size={32} />
                  <div className="text-3xl font-bold text-red-800">{totalAnswered - correctAnswers}</div>
                  <div className="text-sm text-red-700 font-semibold">Wrong Answers</div>
                </div>
                <div className="bg-gray-100 rounded-lg p-4 text-center border-2 border-gray-300">
                  <Clock className="mx-auto mb-2 text-gray-600" size={32} />
                  <div className="text-3xl font-bold text-gray-800">{totalQuestions - totalAnswered}</div>
                  <div className="text-sm text-gray-700 font-semibold">Not Attempted</div>
                </div>
              </div>
            </div>

            {/* Question Breakdown by Type */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Question Breakdown</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-5 border-2 border-indigo-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                      <BookOpen className="text-indigo-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">Quiz Questions (MCQ)</h4>
                      <p className="text-sm text-gray-600">Multiple Choice</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total Questions:</span>
                      <span className="font-bold text-gray-900">{quizQuestions.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Answered:</span>
                      <span className="font-bold text-blue-600">{answeredCount}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Unanswered:</span>
                      <span className="font-bold text-orange-600">{quizQuestions.length - answeredCount}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-5 border-2 border-purple-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <Code className="text-purple-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">Coding Questions</h4>
                      <p className="text-sm text-gray-600">Programming</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total Questions:</span>
                      <span className="font-bold text-gray-900">{codingQuestions.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Answered:</span>
                      <span className="font-bold text-blue-600">{codingAnsweredCount}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Unanswered:</span>
                      <span className="font-bold text-orange-600">{codingQuestions.length - codingAnsweredCount}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* View Answers Button */}
            <div className="text-center mb-6">
              <button
                onClick={() => setShowAnswers(!showAnswers)}
                className="px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mx-auto"
              >
                <BookOpen size={20} />
                {showAnswers ? 'Hide Answers' : 'View All Answers'}
              </button>
            </div>

            {/* Detailed Question Review - Toggle visibility */}
            {showAnswers && result?.questions && result.questions.length > 0 && (
              <div className="bg-white rounded-xl p-6 mb-8 border-2 border-gray-200">
                <h3 className="text-xl font-bold text-gray-800 mb-4">📝 Detailed Answer Sheet</h3>
                <div className="space-y-4 max-h-[600px] overflow-y-auto">
                  {result.questions.map((q, index) => {
                    return (
                      <div 
                        key={index}
                        className={`p-4 rounded-lg border-2 ${
                          q.isCorrect 
                            ? 'bg-green-50 border-green-200' 
                            : 'bg-red-50 border-red-200'
                        }`}
                      >
                        <div className="flex items-start gap-3 mb-2">
                          {q.isCorrect ? (
                            <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={24} />
                          ) : (
                            <XCircle className="text-red-600 flex-shrink-0 mt-1" size={24} />
                          )}
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <p className="font-semibold text-gray-800">
                                Q{index + 1}. {q.question}
                              </p>
                              <span className={`ml-2 px-3 py-1 rounded-full text-xs font-bold flex-shrink-0 ${
                                q.isCorrect ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                              }`}>
                                {q.isCorrect ? '✓ Correct' : '✗ Wrong'}
                              </span>
                            </div>
                            
                            {q.type === 'mcq' && (
                              <div className="mt-3 space-y-2">
                                <div className="text-sm bg-white p-3 rounded border border-gray-200">
                                  <span className="font-semibold text-gray-700">Your Answer: </span>
                                  <span className={`font-bold ${q.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                                    {q.studentAnswer || '❌ Not answered'}
                                  </span>
                                </div>
                                {!q.isCorrect && (
                                  <div className="text-sm bg-green-50 p-3 rounded border border-green-200">
                                    <span className="font-semibold text-gray-700">✓ Correct Answer: </span>
                                    <span className="text-green-700 font-bold">
                                      {q.correctAnswer}
                                    </span>
                                  </div>
                                )}
                              </div>
                            )}
                            
                            {q.type === 'coding' && (
                              <div className="mt-3 space-y-3">
                                <div className="text-sm bg-white p-3 rounded border border-gray-200">
                                  <span className="font-semibold text-gray-700">Points: </span>
                                  <span className={`font-bold ${q.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                                    {q.pointsEarned || 0} / {q.points}
                                  </span>
                                </div>
                                
                                {/* Student's Answer */}
                                {q.studentAnswer && (
                                  <div>
                                    <p className="text-sm font-semibold text-gray-700 mb-2">
                                      👤 Your Code:
                                    </p>
                                    <pre className={`p-4 rounded-lg text-xs overflow-x-auto border-2 ${
                                      q.isCorrect 
                                        ? 'bg-green-900 text-green-300 border-green-700' 
                                        : 'bg-red-900 text-red-300 border-red-700'
                                    }`}>
                                      <code>{q.studentAnswer}</code>
                                    </pre>
                                  </div>
                                )}
                                
                                {/* Correct Answer Section - Always show for wrong answers */}
                                {!q.isCorrect && (
                                  <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
                                    <p className="text-sm font-bold text-green-800 mb-3 flex items-center gap-2">
                                      ✅ Correct Answer:
                                    </p>
                                    
                                    {/* Sample Solution */}
                                    {q.sampleSolution && (
                                      <div>
                                        <p className="text-sm font-semibold text-gray-700 mb-2">
                                          💡 Sample Solution:
                                        </p>
                                        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto border-2 border-green-600">
                                          <code>{q.sampleSolution}</code>
                                        </pre>
                                      </div>
                                    )}
                                    
                                    {/* If no sample solution, show a message */}
                                    {!q.sampleSolution && (
                                      <p className="text-sm text-gray-600 italic">
                                        Sample solution will be added soon. Please consult your instructor.
                                      </p>
                                    )}
                                  </div>
                                )}
                                
                                {/* For correct answers, still show the sample solution */}
                                {q.isCorrect && q.sampleSolution && (
                                  <div>
                                    <p className="text-sm font-semibold text-gray-700 mb-2">
                                      💡 Sample Solution:
                                    </p>
                                    <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto border-2 border-gray-700">
                                      <code>{q.sampleSolution}</code>
                                    </pre>
                                  </div>
                                )}
                                
                                {/* If no answer was given */}
                                {!q.studentAnswer && (
                                  <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-3">
                                    <p className="text-sm text-orange-700">
                                      ⚠️ No code was submitted for this question
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Result Message */}
            {result?.message && (
              <div className={`p-6 rounded-xl mb-6 border-2 ${
                passed 
                  ? 'bg-green-50 text-green-800 border-green-300' 
                  : 'bg-red-50 text-red-800 border-red-300'
              }`}>
                <p className="text-center font-semibold text-lg">{result.message}</p>
              </div>
            )}

            {/* Additional Info */}
            {passed && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-green-900 mb-2">✨ You're Now Eligible!</h4>
                    <p className="text-green-800 text-sm leading-relaxed">
                      Great job! You have successfully passed the eligibility test with {score}% score. 
                      You can now apply for leave from your dashboard. The "Apply Leave" button will be unlocked.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            {!passed && (
              <button
                onClick={() => window.location.reload()}
                className="flex-1 px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <XCircle size={20} />
                Retake Test
              </button>
            )}
            <button
              onClick={() => navigate('/student-dashboard')}
              className="flex-1 px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      
      {currentStage === 'quiz' && renderQuizStage()}
      {currentStage === 'coding' && renderCodingStage()}
      {currentStage === 'assessment' && renderAssessmentStage()}
    </div>
  );
};

export default EligibilityTest;
