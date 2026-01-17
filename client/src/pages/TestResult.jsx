import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import testService from '../services/testService';
import toast from 'react-hot-toast';
import { CheckCircle, XCircle, Award, TrendingUp, Clock, FileText, Home, RefreshCw } from 'lucide-react';

const TestResult = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetchResult();
  }, [testId]);

  const fetchResult = async () => {
    try {
      setLoading(true);
      const response = await testService.getTestResult(testId);
      setResult(response.data);
    } catch (error) {
      toast.error('Failed to fetch test result');
      navigate('/my-leaves');
    } finally {
      setLoading(false);
    }
  };

  const getResultColor = (score) => {
    if (score >= 70) return { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-500' };
    if (score >= 50) return { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-500' };
    return { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-500' };
  };

  const getResultMessage = (score, result) => {
    if (score >= 70) return { title: '🎉 Congratulations!', message: 'Your leave request has been APPROVED!', icon: CheckCircle, color: 'text-green-600' };
    if (score >= 50) return { title: '🔄 Retest Required', message: 'You need to retake the test to get your leave approved.', icon: RefreshCw, color: 'text-orange-600' };
    return { title: '❌ Leave Rejected', message: 'Unfortunately, your leave request has been rejected.', icon: XCircle, color: 'text-red-600' };
  };

  if (loading) return <LoadingSpinner />;
  if (!result) return null;

  const colors = getResultColor(result.score);
  const message = getResultMessage(result.score, result.result);
  const Icon = message.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Result Banner */}
        <div className={`${colors.bg} ${colors.text} border-4 ${colors.border} rounded-2xl p-8 mb-8 text-center`}>
          <Icon className="mx-auto mb-4" size={64} />
          <h1 className="text-4xl font-bold mb-2">{message.title}</h1>
          <p className="text-xl">{message.message}</p>
        </div>

        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <div className="text-center mb-8">
            <div className="relative inline-flex items-center justify-center">
              <svg className="transform -rotate-90 w-48 h-48">
                <circle cx="96" cy="96" r="88" stroke="#e5e7eb" strokeWidth="12" fill="none" />
                <circle cx="96" cy="96" r="88" stroke={result.score >= 70 ? '#10b981' : result.score >= 50 ? '#f59e0b' : '#ef4444'} strokeWidth="12" fill="none" strokeDasharray={`${result.score * 5.53} 553`} strokeLinecap="round" />
              </svg>
              <div className="absolute">
                <div className="text-5xl font-bold text-stone-900">{result.score}%</div>
                <div className="text-sm text-stone-600">Your Score</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-amber-50 rounded-xl p-6 text-center">
              <Award className="mx-auto mb-3 text-amber-700" size={32} />
              <div className="text-3xl font-bold text-stone-900">{result.pointsEarned}</div>
              <div className="text-sm text-stone-600">Points Earned</div>
            </div>
            <div className="bg-purple-50 rounded-xl p-6 text-center">
              <FileText className="mx-auto mb-3 text-purple-600" size={32} />
              <div className="text-3xl font-bold text-stone-900">{result.totalPoints}</div>
              <div className="text-sm text-stone-600">Total Points</div>
            </div>
            <div className="bg-green-50 rounded-xl p-6 text-center">
              <TrendingUp className="mx-auto mb-3 text-green-600" size={32} />
              <div className="text-3xl font-bold text-stone-900">{result.questions.filter(q => q.isCorrect).length}/{result.questions.length}</div>
              <div className="text-sm text-stone-600">Correct Answers</div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="text-stone-600" size={24} />
                <div>
                  <div className="font-semibold text-stone-900">Time Taken</div>
                  <div className="text-sm text-stone-600">{Math.floor(result.duration / 60)} minutes {result.duration % 60} seconds</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-stone-900">Status</div>
                <div className={`text-sm ${colors.text} font-bold`}>{result.result.toUpperCase()}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Question Breakdown */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-stone-900 mb-6">Question Breakdown</h2>
          <div className="space-y-4">
            {result.questions.map((q, idx) => (
              <div key={idx} className={`border-2 rounded-xl p-6 ${q.isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {q.isCorrect ? (<CheckCircle className="text-green-600" size={24} />) : (<XCircle className="text-red-600" size={24} />)}
                    <div>
                      <h3 className="font-semibold text-stone-900">Question {idx + 1}</h3>
                      <p className="text-sm text-stone-600">{q.question.type} • {q.question.points} points</p>
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-bold ${q.isCorrect ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                    {q.isCorrect ? `+${q.pointsEarned} pts` : '0 pts'}
                  </span>
                </div>
                <p className="text-stone-900 mb-3">{q.question.question || q.question.problemStatement}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4">
                    <p className="text-sm text-stone-600 mb-1">Your Answer:</p>
                    <p className="text-stone-900 font-medium">{q.studentAnswer || <span className="text-gray-400">No answer</span>}</p>
                  </div>
                  {q.question.type === 'mcq' && (
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-sm text-stone-600 mb-1">Correct Answer:</p>
                      <p className="text-green-600 font-bold">{q.question.correctAnswer}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/dashboard" className="flex items-center justify-center gap-2 px-8 py-4 bg-amber-800 text-white rounded-xl font-bold hover:bg-amber-900 transition-all shadow-lg">
            <Home size={20} />Go to Dashboard
          </Link>
          <Link to="/my-leaves" className="flex items-center justify-center gap-2 px-8 py-4 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-all shadow-lg">
            <FileText size={20} />View My Leaves
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TestResult;
