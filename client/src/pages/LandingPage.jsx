import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Clock, Users, Shield, Award, Zap, X, Play, Code, FileText, Lock, BarChart, ArrowLeft, GraduationCap, BookOpen, School, Building2 } from 'lucide-react';
import attendenceImg from '../attendence.jpg';
import demoVideo from '../videos.mp4';
import demoVideo2 from '../video2.mp4';
import demoVideo3 from '../video3.mp4';
import academicBgImage from '../image 1.jpg';
import everyoneBgImage from '../imagess.jpg';
import classImg from '../wood.jpg';
// Phone images for carousel
import phone from '../phone.jpg';
import phone1 from '../phone1.jpg';
import phone2 from '../phone2.jpg';
import phone3 from '../phone3.jpg';
import phone4 from '../phone4.jpg';
import phone5 from '../phone5.jpg';
// Testimonial images
import kuriImg from '../kuri.jpg';
import menImg from '../men.jpg';
import men1Img from '../men1.jpg';
import girlImg from '../girl.jpg';
// Side video
import sideVideo from '../side.mp4';
import sideVideo2 from '../side 2.mp4';

const LandingPage = () => {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showFeatureModal, setShowFeatureModal] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [activeUserType, setActiveUserType] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const featuresRef = useRef(null);
  const youtubeVideoId = "SHMoHwLz650"; // HR Management System Demo Video

  // Phone images array
  const phoneImages = [phone, phone1, phone2, phone3, phone4, phone5];

  // Testimonials data
  const testimonials = [
    {
      color: 'from-yellow-50 to-yellow-100',
      stars: 5,
      text: '"This system has revolutionized how we manage student leave. The test-based approval ensures accountability while being fair to students."',
      initial: 'RK',
      bgColor: 'bg-amber-800',
      name: 'Raj Kumar',
      position: 'College Administrator'
    },
    {
      color: 'from-purple-50 to-purple-100',
      stars: 5,
      text: '"The automated test generation is brilliant! It saves us hours of manual work and ensures unbiased evaluation of leave requests."',
      initial: 'SP',
      bgColor: 'bg-purple-700',
      name: 'Sneha Patel',
      position: 'HR Manager'
    },
    {
      color: 'from-green-50 to-green-100',
      stars: 5,
      text: '"Easy to use interface and excellent support. Our staff adapted to it quickly and productivity has increased significantly."',
      initial: 'AM',
      bgColor: 'bg-orange-700',
      name: 'Amit Mehta',
      position: 'Operations Director'
    }
  ];

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Auto-slide user types
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUserType((prev) => (prev + 1) % 5); // 5 user types
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, []);

  // Auto-slide phone images (faster)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % phoneImages.length);
    }, 2500); // 2.5 seconds - faster sliding

    return () => clearInterval(interval);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000); // 4 seconds per testimonial

    return () => clearInterval(interval);
  }, []);

  const featureDetails = {
    testBased: {
      title: "Test-Based Leave Approval",
      icon: CheckCircle,
      color: "amber",
      description: "Our innovative test-based leave approval system ensures that students maintain their academic progress even when requesting time off. Before any leave is granted, students must demonstrate their understanding of the coursework through comprehensive assessments.",
      features: [
        {
          title: "Coding Task Requirements",
          description: "Students must complete coding challenges relevant to their current coursework before leave approval.",
          icon: Code
        },
        {
          title: "MCQ Assessments",
          description: "Multiple-choice questions test theoretical understanding and ensure students are keeping up with lectures.",
          icon: FileText
        },
        {
          title: "Multi-Round Testing",
          description: "Structured evaluation across multiple rounds ensures comprehensive understanding of subject matter.",
          icon: BarChart
        },
        {
          title: "Learning Continuity",
          description: "By testing before leave, we ensure students won't fall behind and can catch up more easily when they return.",
          icon: Award
        }
      ],
      benefits: [
        "Reduces academic performance loss during leave periods",
        "Ensures fair and transparent leave approval process",
        "Motivates students to stay current with coursework",
        "Provides measurable proof of academic readiness"
      ]
    },
    automated: {
      title: "Automated Assessment System",
      icon: Clock,
      color: "orange",
      description: "Our advanced automated assessment system uses cutting-edge technology to generate, administer, and evaluate tests without manual intervention. This ensures consistency, fairness, and instant results for all students.",
      features: [
        {
          title: "Dynamic Question Generation",
          description: "Questions are automatically generated from a comprehensive database, ensuring variety and preventing cheating.",
          icon: Zap
        },
        {
          title: "Mixed Question Types",
          description: "Combination of MCQs and coding challenges provides holistic evaluation of student knowledge.",
          icon: FileText
        },
        {
          title: "Instant Evaluation",
          description: "Automated grading provides immediate results, allowing quick leave approval decisions.",
          icon: Clock
        },
        {
          title: "Performance Tracking",
          description: "Detailed analytics track student performance over time, identifying strengths and weaknesses.",
          icon: BarChart
        }
      ],
      benefits: [
        "Zero waiting time for test results",
        "Consistent and unbiased evaluation for all students",
        "Comprehensive performance analytics and insights",
        "Scalable system that handles unlimited students"
      ]
    },
    security: {
      title: "Anti-Cheating & Security",
      icon: Shield,
      color: "stone",
      description: "Academic integrity is paramount in our system. We've implemented robust anti-cheating mechanisms and security features to ensure that every test accurately reflects the student's own knowledge and abilities.",
      features: [
        {
          title: "Secure Test Environment",
          description: "Tests are conducted in a controlled environment with time limits and restricted access.",
          icon: Lock
        },
        {
          title: "Anti-Cheating Mechanisms",
          description: "Advanced algorithms detect unusual patterns and prevent unauthorized assistance during tests.",
          icon: Shield
        },
        {
          title: "Fair Evaluation System",
          description: "Standardized grading criteria ensure every student is evaluated by the same standards.",
          icon: Award
        },
        {
          title: "Unbiased Approval",
          description: "Automated system eliminates human bias in the leave approval process.",
          icon: CheckCircle
        }
      ],
      benefits: [
        "Maintains academic integrity and honesty",
        "Prevents favoritism in leave approvals",
        "Ensures test results reflect actual knowledge",
        "Builds trust in the evaluation system"
      ]
    }
  };

  const openFeatureModal = (featureKey) => {
    setSelectedFeature(featureDetails[featureKey]);
    setShowFeatureModal(true);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section - Brown & Cream Theme */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src={attendenceImg} 
            alt="Attendance Background" 
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-amber-900/80 via-amber-900/70 to-stone-900/80"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-amber-50 space-y-8 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Advanced Test-Based Leave Management System
              </h1>
              <p className="text-xl md:text-2xl text-amber-100">
                Ensuring Learning Continuity Through Academic Accountability
              </p>
              <p className="text-lg text-amber-50">
                Students must complete coding tasks and MCQ assessments before leave approval. Our system ensures you stay on track with your studies while maintaining the flexibility you need.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/register"
                  className="bg-amber-50 text-amber-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-center"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="bg-transparent border-2 border-amber-50 text-amber-50 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-50 hover:text-amber-900 transition-all duration-300 text-center"
                >
                  Student Login
                </Link>
                <Link
                  to="/admin/passkey"
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 border-2 border-purple-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-center"
                >
                  Admin Login
                </Link>
              </div>
            </div>

            {/* Right Content - Form Card */}
            <div className="bg-amber-50 rounded-2xl shadow-2xl p-8 animate-slide-up">
              <h3 className="text-2xl font-bold text-stone-800 mb-6">
                Request Leave with Confidence
              </h3>
              <p className="text-stone-600 mb-6">
                Complete your academic assessments and apply for leave seamlessly. Maintain your learning continuity while getting the time off you need!
              </p>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Name*"
                    className="input-field"
                  />
                  <input
                    type="email"
                    placeholder="Email*"
                    className="input-field"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    placeholder="Phone number*"
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Business Name*"
                    className="input-field"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full btn-primary"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Video Hero Section - Three Column Layout */}
      <section className="relative bg-gradient-to-br from-stone-50 via-amber-50 to-stone-100 py-12 overflow-hidden">
        <div className="max-w-[98%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.5fr_0.8fr_1.5fr] gap-4 items-center">
            
            {/* Left - Side 2 Video (Aligned to Left Corner - Wider) */}
            <div className="relative bg-amber-900 rounded-2xl overflow-hidden shadow-2xl h-[550px] lg:h-[650px] border-4 border-amber-200 lg:mr-auto w-full">
              <video 
                src={sideVideo2} 
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain"
              />
              {/* Vertical Text - Left Side */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <div className="writing-mode-vertical text-amber-100 font-bold text-3xl tracking-widest" style={{writingMode: 'vertical-rl', textOrientation: 'upright'}}>
                  SMART
                </div>
              </div>
              {/* Vertical Text - Right Side */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <div className="writing-mode-vertical text-amber-100 font-bold text-3xl tracking-widest" style={{writingMode: 'vertical-rl', textOrientation: 'upright'}}>
                  SMART
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"></div>
            </div>

            {/* Middle - Content Box (Narrower) */}
            <div className="relative bg-gradient-to-br from-white via-amber-50 to-orange-50 rounded-2xl overflow-hidden shadow-2xl p-6 h-[550px] lg:h-[650px] flex flex-col justify-center border-4 border-amber-200 mx-auto w-full">
              <div className="space-y-2.5">
                <div className="space-y-1">
                  <div className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-orange-700 to-amber-800">
                    Smart
                  </div>
                  <div className="text-lg md:text-xl font-bold text-amber-900">
                    Leave
                  </div>
                </div>
                
                <div className="space-y-0.5">
                  <h2 className="text-lg md:text-xl font-bold text-stone-900 leading-tight">
                    Test-Based Leave
                  </h2>
                  <h2 className="text-lg md:text-xl font-bold text-stone-900 leading-tight">
                    System for Students
                  </h2>
                </div>

                {/* Description */}
                <div className="space-y-2 pt-1">
                  <p className="text-stone-700 text-xs leading-relaxed">
                    A revolutionary attendance management system that combines eligibility testing with smart leave applications. 
                  </p>
                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-stone-600 text-xs">Pass eligibility tests to unlock leave applications</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-stone-600 text-xs">Track attendance and leave history in real-time</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 bg-amber-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-stone-600 text-xs">Admin dashboard with comprehensive analytics</p>
                  </div>
                </div>

                {/* Watch Video Button */}
                <div className="pt-2">
                  <button 
                    onClick={() => setShowVideoModal(true)}
                    className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-amber-800 via-orange-800 to-amber-900 text-white px-4 py-2 rounded-full font-semibold text-xs shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center justify-center w-5 h-5 bg-white rounded-full group-hover:scale-110 transition-transform">
                      <Play className="w-2.5 h-2.5 text-amber-800 ml-0.5" fill="currentColor" />
                    </div>
                    <span>Watch now</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right - Side Video (Aligned to Right Corner - Wider) */}
            <div className="relative bg-amber-900 rounded-2xl overflow-hidden shadow-2xl h-[550px] lg:h-[650px] border-4 border-orange-200 lg:ml-auto w-full">
              <video 
                src={sideVideo} 
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain"
              />
              {/* Vertical Text - Left Side */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <div className="writing-mode-vertical text-orange-100 font-bold text-3xl tracking-widest" style={{writingMode: 'vertical-rl', textOrientation: 'upright'}}>
                  LEAVE
                </div>
              </div>
              {/* Vertical Text - Right Side */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <div className="writing-mode-vertical text-orange-100 font-bold text-3xl tracking-widest" style={{writingMode: 'vertical-rl', textOrientation: 'upright'}}>
                  LEAVE
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Detailed Information Section */}
      <section className="relative bg-stone-100 py-12 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Eligibility Test System</h3>
              <p className="text-stone-600 leading-relaxed">
                Students must pass a comprehensive eligibility test before applying for leave. The test includes MCQ questions and coding challenges to ensure academic preparedness.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-700 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Smart Leave Management</h3>
              <p className="text-stone-600 leading-relaxed">
                Apply for different types of leave including sick leave, casual leave, and compensation leave. Track your leave status and history in real-time with an intuitive dashboard.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-orange-800 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Performance Analytics</h3>
              <p className="text-stone-600 leading-relaxed">
                View detailed test results, attendance statistics, and leave history. Admin dashboard provides comprehensive insights into student performance and leave patterns.
              </p>
            </div>
          </div>

          {/* Bottom Section - Stats and Text */}
          <div className="mt-12 text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Modern <span className="text-amber-800">HR and Payroll</span> are Complex
            </h3>
            <p className="text-lg text-stone-700 max-w-3xl mx-auto">
              greytHR solves some of the most common HR and Payroll issues that slow down your business
            </p>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="relative w-full max-w-5xl">
            {/* Close button */}
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute -top-12 right-0 text-white hover:text-amber-400 transition-colors"
            >
              <X size={40} />
            </button>
            
            {/* Video container */}
            <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&rel=0`}
                title="HR Management System Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* Feature Detail Modal */}
      {showFeatureModal && selectedFeature && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4 animate-modal-fade overflow-y-auto">
          <div className="relative w-full max-w-6xl my-8 animate-modal-slide">
            {/* Back/Close button */}
            <div className="absolute -top-14 left-0 right-0 flex justify-between items-center mb-4">
              <button
                onClick={() => setShowFeatureModal(false)}
                className="flex items-center gap-3 text-white hover:text-amber-400 transition-all duration-300 bg-white bg-opacity-10 px-6 py-3 rounded-lg hover:bg-opacity-20 font-semibold transform hover:scale-105"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Features
              </button>
              <button
                onClick={() => setShowFeatureModal(false)}
                className="text-white hover:text-red-400 transition-colors transform hover:scale-110"
              >
                <X size={36} />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl max-h-[85vh] flex flex-col">
              {/* Header */}
              <div className={`bg-gradient-to-r ${
                selectedFeature.color === 'amber' ? 'from-amber-600 to-amber-800' :
                selectedFeature.color === 'orange' ? 'from-orange-600 to-orange-800' :
                'from-stone-600 to-stone-800'
              } p-6 text-white`}>
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-14 h-14 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                    <selectedFeature.icon size={28} />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold mb-1">{selectedFeature.title}</h2>
                    <div className="h-0.5 w-24 bg-white bg-opacity-40 rounded"></div>
                  </div>
                </div>
                <p className="text-base text-white text-opacity-95 leading-relaxed">{selectedFeature.description}</p>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto flex-1">
                {/* Example Screenshots/Images Section */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-0.5 w-8 bg-amber-600 rounded"></div>
                    <h3 className="text-xl font-bold text-stone-900">Live Examples</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Coding Task Example */}
                    {selectedFeature.title.includes('Test-Based') && (
                      <>
                        <div className="bg-gray-900 rounded-lg p-4 text-white">
                          <div className="flex items-center gap-2 mb-3 text-green-400">
                            <Code size={16} />
                            <h4 className="font-bold text-sm">Coding Challenge Example</h4>
                          </div>
                          <div className="bg-gray-800 rounded p-3 font-mono text-xs mb-3">
                            <div className="text-gray-400 mb-2">// Question: Write a function to reverse a string</div>
                            <div className="text-blue-400">function <span className="text-yellow-400">reverseString</span>(str) {'{'}</div>
                            <div className="pl-4 text-gray-300">// Your code here</div>
                            <div className="text-blue-400">{'}'}</div>
                          </div>
                          <div className="text-xs text-gray-400">Students must solve coding problems before leave approval</div>
                        </div>

                        <div className="bg-blue-50 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-3 text-blue-700">
                            <FileText size={16} />
                            <h4 className="font-bold text-sm">MCQ Example</h4>
                          </div>
                          <div className="bg-white rounded p-3 border border-blue-200 mb-2">
                            <p className="font-semibold text-stone-900 mb-2 text-sm">What is the time complexity of binary search?</p>
                            <div className="space-y-1.5 text-xs">
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full border-2 border-gray-400"></div>
                                <span className="text-stone-700">O(n)</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full border-2 border-green-500 bg-green-500"></div>
                                <span className="text-stone-700 font-semibold">O(log n)</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full border-2 border-gray-400"></div>
                                <span className="text-stone-700">O(n²)</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-xs text-blue-700">Multiple choice questions test theoretical knowledge</div>
                        </div>
                      </>
                    )}

                    {/* Automated Assessment Examples */}
                    {selectedFeature.title.includes('Automated') && (
                      <>
                        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-3 text-orange-700">
                            <Zap size={16} />
                            <h4 className="font-bold text-sm">Auto-Generated Questions</h4>
                          </div>
                          <div className="bg-white rounded-lg p-3 shadow-sm space-y-2">
                            <div className="flex items-center justify-between pb-2 border-b">
                              <span className="font-semibold text-stone-900 text-xs">Question Bank</span>
                              <span className="text-xs bg-orange-200 text-orange-800 px-2 py-0.5 rounded">1000+ Questions</span>
                            </div>
                            <div className="text-xs space-y-1.5">
                              <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                                <span className="text-stone-600">Data Structures (250)</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                                <span className="text-stone-600">Algorithms (300)</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                                <span className="text-stone-600">Web Development (450)</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-3 text-green-700">
                            <BarChart size={16} />
                            <h4 className="font-bold text-sm">Instant Results Dashboard</h4>
                          </div>
                          <div className="bg-white rounded-lg p-3 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-stone-900 font-semibold text-xs">Test Score</span>
                              <span className="text-xl font-bold text-green-600">85%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                              <div className="bg-green-500 h-2 rounded-full" style={{width: '85%'}}></div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                              <div className="bg-green-50 p-1.5 rounded">
                                <div className="text-green-700 font-semibold">Passed ✓</div>
                              </div>
                              <div className="bg-blue-50 p-1.5 rounded">
                                <div className="text-blue-700 font-semibold">Time: 25 min</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Security Examples */}
                    {selectedFeature.title.includes('Security') && (
                      <>
                        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-3 text-red-700">
                            <Lock size={16} />
                            <h4 className="font-bold text-sm">Secure Test Environment</h4>
                          </div>
                          <div className="bg-white rounded-lg p-3 shadow-sm space-y-2">
                            <div className="flex items-center gap-2 pb-2 border-b">
                              <Shield className="text-red-600" size={20} />
                              <div>
                                <div className="font-semibold text-stone-900 text-xs">Test Active</div>
                                <div className="text-xs text-red-600">Tab switching: 0</div>
                              </div>
                            </div>
                            <div className="text-xs space-y-1.5">
                              <div className="flex items-center gap-2 text-green-600">
                                <CheckCircle size={14} />
                                <span>Screen recording blocked</span>
                              </div>
                              <div className="flex items-center gap-2 text-green-600">
                                <CheckCircle size={14} />
                                <span>Copy-paste disabled</span>
                              </div>
                              <div className="flex items-center gap-2 text-green-600">
                                <CheckCircle size={14} />
                                <span>Time limit enforced</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-3 text-purple-700">
                            <Award size={16} />
                            <h4 className="font-bold text-sm">Fair Evaluation Report</h4>
                          </div>
                          <div className="bg-white rounded-lg p-3 shadow-sm">
                            <div className="text-center mb-2">
                              <div className="text-3xl font-bold text-purple-600 mb-1">A</div>
                              <div className="text-xs text-stone-600">Grade Earned</div>
                            </div>
                            <div className="border-t pt-2 space-y-1.5 text-xs">
                              <div className="flex justify-between">
                                <span className="text-stone-600">MCQs Score:</span>
                                <span className="font-semibold">18/20</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-stone-600">Coding Score:</span>
                                <span className="font-semibold">8/10</span>
                              </div>
                              <div className="flex justify-between border-t pt-1.5 mt-1.5">
                                <span className="text-stone-900 font-bold">Total:</span>
                                <span className="font-bold text-purple-600">26/30</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Features Grid */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-0.5 w-8 bg-amber-600 rounded"></div>
                    <h3 className="text-xl font-bold text-stone-900">Key Features</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {selectedFeature.features.map((feature, index) => (
                      <div key={index} className="flex gap-3 p-4 bg-gradient-to-br from-gray-50 to-white rounded-lg hover:shadow-lg transition-all duration-300 border border-gray-100 transform hover:-translate-y-1">
                        <div className={`w-10 h-10 ${
                          selectedFeature.color === 'amber' ? 'bg-amber-100' :
                          selectedFeature.color === 'orange' ? 'bg-orange-100' :
                          'bg-stone-100'
                        } rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm`}>
                          <feature.icon className={`${
                            selectedFeature.color === 'amber' ? 'text-amber-700' :
                            selectedFeature.color === 'orange' ? 'text-orange-700' :
                            'text-stone-700'
                          }`} size={20} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-stone-900 mb-1 text-sm">{feature.title}</h4>
                          <p className="text-stone-600 text-xs leading-relaxed">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual Representation */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-0.5 w-8 bg-amber-600 rounded"></div>
                    <h3 className="text-xl font-bold text-stone-900">How It Works</h3>
                  </div>
                  <div className={`${
                    selectedFeature.color === 'amber' ? 'bg-gradient-to-br from-amber-50 to-amber-100' :
                    selectedFeature.color === 'orange' ? 'bg-gradient-to-br from-orange-50 to-orange-100' :
                    'bg-gradient-to-br from-stone-50 to-stone-100'
                  } rounded-xl p-6 relative overflow-hidden shadow-inner`}>
                    {/* Decorative background elements */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white bg-opacity-40 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-white bg-opacity-30 rounded-full translate-y-1/2 -translate-x-1/2"></div>
                    
                    {/* Process Flow */}
                    <div className="relative z-10 grid grid-cols-4 gap-4">
                      <div className="text-center group">
                        <div className={`w-16 h-16 ${
                          selectedFeature.color === 'amber' ? 'bg-amber-600' :
                          selectedFeature.color === 'orange' ? 'bg-orange-600' :
                          'bg-stone-600'
                        } rounded-xl flex items-center justify-center mx-auto mb-2 text-white font-bold text-xl shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                          1
                        </div>
                        <h4 className="font-bold text-stone-900 mb-1 text-xs">Student Request</h4>
                        <p className="text-xs text-stone-600 leading-relaxed">Student applies for leave</p>
                      </div>
                      <div className="text-center group">
                        <div className={`w-16 h-16 ${
                          selectedFeature.color === 'amber' ? 'bg-amber-600' :
                          selectedFeature.color === 'orange' ? 'bg-orange-600' :
                          'bg-stone-600'
                        } rounded-xl flex items-center justify-center mx-auto mb-2 text-white font-bold text-xl shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                          2
                        </div>
                        <h4 className="font-bold text-stone-900 mb-1 text-xs">Test Assignment</h4>
                        <p className="text-xs text-stone-600 leading-relaxed">System generates assessment</p>
                      </div>
                      <div className="text-center group">
                        <div className={`w-16 h-16 ${
                          selectedFeature.color === 'amber' ? 'bg-amber-600' :
                          selectedFeature.color === 'orange' ? 'bg-orange-600' :
                          'bg-stone-600'
                        } rounded-xl flex items-center justify-center mx-auto mb-2 text-white font-bold text-xl shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                          3
                        </div>
                        <h4 className="font-bold text-stone-900 mb-1 text-xs">Complete Test</h4>
                        <p className="text-xs text-stone-600 leading-relaxed">Student completes tasks</p>
                      </div>
                      <div className="text-center group">
                        <div className={`w-16 h-16 ${
                          selectedFeature.color === 'amber' ? 'bg-amber-600' :
                          selectedFeature.color === 'orange' ? 'bg-orange-600' :
                          'bg-stone-600'
                        } rounded-xl flex items-center justify-center mx-auto mb-2 text-white font-bold text-xl shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                          4
                        </div>
                        <h4 className="font-bold text-stone-900 mb-1 text-xs">Auto Approval</h4>
                        <p className="text-xs text-stone-600 leading-relaxed">Leave approved</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-0.5 w-8 bg-amber-600 rounded"></div>
                    <h3 className="text-xl font-bold text-stone-900">Benefits</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedFeature.benefits.map((benefit, index) => (
                      <div key={index} className={`flex items-start gap-3 p-3 bg-white border-l-4 ${
                        selectedFeature.color === 'amber' ? 'border-amber-600' :
                        selectedFeature.color === 'orange' ? 'border-orange-600' :
                        'border-stone-600'
                      } rounded-r-lg shadow-md hover:shadow-lg transition-shadow duration-300`}>
                        <CheckCircle className={`${
                          selectedFeature.color === 'amber' ? 'text-amber-600' :
                          selectedFeature.color === 'orange' ? 'text-orange-600' :
                          'text-stone-600'
                        } flex-shrink-0 mt-0.5`} size={16} />
                        <p className="text-stone-700 leading-relaxed text-xs">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-4 border-t border-gray-200 text-center">
                  <div className="mb-4">
                    <h4 className="text-lg font-bold text-stone-900 mb-1">Ready to Get Started?</h4>
                    <p className="text-stone-600 text-xs">Join thousands of students using our smart leave management system</p>
                  </div>
                  <Link
                    to="/register"
                    className={`inline-flex items-center gap-2 ${
                      selectedFeature.color === 'amber' ? 'bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-700 hover:to-amber-900' :
                      selectedFeature.color === 'orange' ? 'bg-gradient-to-r from-orange-600 to-orange-800 hover:from-orange-700 hover:to-orange-900' :
                      'bg-gradient-to-r from-stone-600 to-stone-800 hover:from-stone-700 hover:to-stone-900'
                    } text-white px-6 py-3 rounded-lg font-bold text-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}
                    onClick={() => setShowFeatureModal(false)}
                  >
                    Get Started Now
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Trusted By Section */}
      <section className="py-12 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-stone-600 uppercase tracking-wide">TRUSTED BY</p>
            <h3 className="mt-2 text-2xl font-bold text-stone-900">25K+ Businesses & 400K+ Employees</h3>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-6 lg:grid-cols-7 items-center justify-items-center">
            {['Zepto', 'The Spar', 'Sparky', 'Paradise', 'Mapro'].map((brand, index) => (
              <div key={index} className="flex items-center justify-center">
                <div className="w-20 h-20 bg-white rounded-lg shadow-sm flex items-center justify-center border border-amber-100">
                  <span className="text-stone-700 font-bold text-sm">{brand}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-20 bg-white relative overflow-hidden">
        {/* Background Image - Full visibility without blur */}
        <div 
          className="absolute inset-0 w-full h-full z-0 bg-cover bg-center bg-no-repeat opacity-100"
          style={{ backgroundImage: `url(${classImg})` }}
        >
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 bg-white/90 py-6 px-4 rounded-2xl shadow-lg">
            <span className="text-amber-700 font-semibold text-sm uppercase tracking-wide">
              OUR FEATURES
            </span>
            <h2 className="mt-4 text-4xl font-bold text-stone-900">
              Smart Leave Management with Academic Accountability
            </h2>
            <p className="mt-4 text-xl text-stone-600">
              Complete coding tasks and assessments to ensure learning continuity while requesting leave!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div 
              onClick={() => openFeatureModal('testBased')}
              className="bg-white/90 p-8 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border border-amber-100 cursor-pointer transform hover:-translate-y-2 group"
            >
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-200 transition-colors">
                <CheckCircle className="text-amber-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">
                <span className="text-amber-700">01</span><br />
                Test-Based Leave Approval
              </h3>
              <ul className="space-y-3 text-stone-600">
                <li className="flex items-start">
                  <span className="text-amber-700 mr-3 mt-1">✓</span>
                  <span>Complete coding tasks before leave</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-700 mr-3 mt-1">✓</span>
                  <span>MCQ assessments for eligibility</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-700 mr-3 mt-1">✓</span>
                  <span>Multi-round testing process</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-700 mr-3 mt-1">✓</span>
                  <span>Maintain learning continuity</span>
                </li>
              </ul>
              <div className="mt-6 text-amber-700 font-semibold flex items-center group-hover:translate-x-2 transition-transform">
                Click to learn more →
              </div>
            </div>

            <div 
              onClick={() => openFeatureModal('automated')}
              className="bg-white/90 p-8 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border border-amber-100 cursor-pointer transform hover:-translate-y-2 group"
            >
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-200 transition-colors">
                <Clock className="text-orange-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">
                <span className="text-orange-700">02</span><br />
                Automated Assessment
              </h3>
              <ul className="space-y-3 text-stone-600">
                <li className="flex items-start">
                  <span className="text-orange-700 mr-3 mt-1">✓</span>
                  <span>Dynamic question generation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-700 mr-3 mt-1">✓</span>
                  <span>MCQ and coding questions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-700 mr-3 mt-1">✓</span>
                  <span>Instant automated evaluation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-700 mr-3 mt-1">✓</span>
                  <span>Academic performance tracking</span>
                </li>
              </ul>
              <div className="mt-6 text-orange-700 font-semibold flex items-center group-hover:translate-x-2 transition-transform">
                Click to learn more →
              </div>
            </div>

            <div 
              onClick={() => openFeatureModal('security')}
              className="bg-white/90 p-8 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border border-amber-100 cursor-pointer transform hover:-translate-y-2 group"
            >
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-stone-200 transition-colors">
                <Shield className="text-stone-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">
                <span className="text-stone-700">03</span><br />
                Anti-Cheating & Security
              </h3>
              <ul className="space-y-3 text-stone-600">
                <li className="flex items-start">
                  <span className="text-stone-700 mr-3 mt-1">✓</span>
                  <span>Secure test environment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-stone-700 mr-3 mt-1">✓</span>
                  <span>Anti-cheating mechanisms</span>
                </li>
                <li className="flex items-start">
                  <span className="text-stone-700 mr-3 mt-1">✓</span>
                  <span>Fair evaluation system</span>
                </li>
                <li className="flex items-start">
                  <span className="text-stone-700 mr-3 mt-1">✓</span>
                  <span>Unbiased leave approval</span>
                </li>
              </ul>
              <div className="mt-6 text-stone-700 font-semibold flex items-center group-hover:translate-x-2 transition-transform">
                Click to learn more →
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <div className="mb-8">
            <button
              onClick={scrollToFeatures}
              className="inline-flex items-center gap-2 bg-white hover:bg-amber-50 text-amber-800 font-semibold px-6 py-3 rounded-lg border-2 border-amber-700 transition-all duration-300 shadow-md hover:shadow-xl transform hover:-translate-y-1"
            >
              <ArrowLeft size={20} />
              Back to Features
            </button>
          </div>

          <h2 className="text-4xl font-bold text-center text-stone-900 mb-16">
            Complete Academic Accountability System
          </h2>
          <p className="text-center text-xl text-stone-600 mb-12">
            Ensuring students maintain learning continuity through structured testing before leave approval
          </p>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            {/* Multi-Round Testing */}
            <div>
              <h3 className="text-3xl font-bold text-stone-900 mb-6">Multi-Round Testing Process</h3>
              <p className="text-stone-600 mb-6">
                Students must pass comprehensive assessments including MCQs and coding challenges before their leave request is approved.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start text-stone-700">
                  <span className="text-amber-700 mr-3">✓</span>
                  <span>Dynamic MCQ question generation</span>
                </li>
                <li className="flex items-start text-stone-700">
                  <span className="text-amber-700 mr-3">✓</span>
                  <span>Coding task assessments</span>
                </li>
                <li className="flex items-start text-stone-700">
                  <span className="text-amber-700 mr-3">✓</span>
                  <span>Structured multi-round evaluation</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl p-2 overflow-hidden shadow-lg">
              <div className="w-full rounded-xl overflow-hidden shadow-2xl bg-black" style={{ aspectRatio: '16/9' }}>
                <video 
                  className="w-full h-full object-contain"
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                >
                  <source src={demoVideo} type="video/mp4" />
                  <div className="flex items-center justify-center h-full text-center">
                    <div>
                      <Clock size={64} className="text-amber-700 mx-auto mb-4" />
                      <p className="text-stone-700 font-semibold">Testing Dashboard Preview</p>
                    </div>
                  </div>
                </video>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            {/* Automated Evaluation */}
            <div className="bg-gradient-to-br from-stone-100 to-stone-200 rounded-2xl p-2 overflow-hidden shadow-lg order-2 md:order-1">
              <div className="w-full rounded-xl overflow-hidden shadow-2xl bg-black" style={{ aspectRatio: '16/9' }}>
                <video 
                  className="w-full h-full object-contain"
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                >
                  <source src={demoVideo2} type="video/mp4" />
                  <div className="flex items-center justify-center h-full text-center">
                    <div>
                      <Award size={64} className="text-amber-800 mx-auto mb-4" />
                      <p className="text-stone-700 font-semibold">Performance Analytics</p>
                    </div>
                  </div>
                </video>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-3xl font-bold text-stone-900 mb-6">Automated Evaluation System</h3>
              <p className="text-stone-600 mb-6">
                Instant grading and feedback on all assessments to ensure fair and unbiased leave approval process
              </p>
              <ul className="space-y-3">
                <li className="flex items-start text-stone-700">
                  <span className="text-stone-700 mr-3">✓</span>
                  <span>Real-time test results and scoring</span>
                </li>
                <li className="flex items-start text-stone-700">
                  <span className="text-stone-700 mr-3">✓</span>
                  <span>Detailed performance reports for students</span>
                </li>
                <li className="flex items-start text-stone-700">
                  <span className="text-stone-700 mr-3">✓</span>
                  <span>Track learning progress and academic accountability</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Anti-Cheating Measures */}
            <div>
              <h3 className="text-3xl font-bold text-stone-900 mb-6">Anti-Cheating Mechanisms</h3>
              <p className="text-stone-600 mb-6">
                Robust security features to ensure fair evaluation and maintain academic integrity throughout the testing process.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start text-stone-700">
                  <span className="text-orange-700 mr-3">✓</span>
                  <span>Secure test environment with time limits</span>
                </li>
                <li className="flex items-start text-stone-700">
                  <span className="text-orange-700 mr-3">✓</span>
                  <span>Randomized question selection</span>
                </li>
                <li className="flex items-start text-stone-700">
                  <span className="text-orange-700 mr-3">✓</span>
                  <span>Fair and transparent evaluation process</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-2 overflow-hidden shadow-lg">
              <div className="w-full rounded-xl overflow-hidden shadow-2xl bg-black" style={{ aspectRatio: '16/9' }}>
                <video 
                  className="w-full h-full object-contain"
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                >
                  <source src={demoVideo3} type="video/mp4" />
                  <div className="flex items-center justify-center h-full text-center">
                    <div>
                      <Zap size={64} className="text-orange-700 mx-auto mb-4" />
                      <p className="text-stone-700 font-semibold">Secure Testing</p>
                    </div>
                  </div>
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Everyone Gets Value Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Background Image - Full visibility without blur */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
          style={{ backgroundImage: `url(${everyoneBgImage})` }}
        >
        </div>

        {/* Content with semi-transparent background for readability */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 bg-white/90 py-6 px-4 rounded-2xl shadow-lg">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">
              Everyone gets <span className="text-purple-600">value</span> from day 1
            </h2>
            <p className="text-xl text-stone-600">A platform loved by everyone in your institution - by administrators and students</p>
          </div>

          {/* User Type Tabs */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {[
              { name: 'Admin', icon: Shield, color: 'green' },
              { name: 'Principal', icon: Award, color: 'orange' },
              { name: 'Teachers', icon: GraduationCap, color: 'teal' },
              { name: 'Students', icon: Users, color: 'blue' },
              { name: 'Parents', icon: BookOpen, color: 'purple' },
            ].map((userType, index) => (
              <button
                key={index}
                onClick={() => setActiveUserType(index)}
                className={`flex flex-col items-center gap-2 px-6 py-4 rounded-xl transition-all duration-300 ${
                  activeUserType === index
                    ? 'bg-purple-100 border-2 border-purple-500 shadow-lg scale-105'
                    : 'bg-white border-2 border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`}
              >
                <userType.icon
                  size={32}
                  className={activeUserType === index ? 'text-purple-600' : 'text-stone-600'}
                />
                <span className={`text-sm font-semibold ${
                  activeUserType === index ? 'text-purple-600' : 'text-stone-700'
                }`}>
                  {userType.name}
                </span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Benefits */}
            <div className="space-y-8">
              {/* Without System - Admin (Green theme, Uppercase) */}
              {activeUserType === 0 && (
                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 transition-all duration-500">
                  <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2 uppercase tracking-wide">
                    <span className="text-green-600">●</span> Without Our System
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-green-600 mt-1">●</span>
                      <span className="text-green-800 uppercase text-sm tracking-wide">Manual leave request tracking across entire institution</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-600 mt-1">●</span>
                      <span className="text-green-800 uppercase text-sm tracking-wide">No centralized system to manage and monitor all approvals</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-600 mt-1">●</span>
                      <span className="text-green-800 uppercase text-sm tracking-wide">Difficulty maintaining institutional standards and accountability</span>
                    </li>
                  </ul>
                </div>
              )}

              {/* Without System - Principal (Orange theme, Normal/Bold) */}
              {activeUserType === 1 && (
                <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6 transition-all duration-500">
                  <h3 className="text-xl font-bold text-orange-900 mb-4 flex items-center gap-2">
                    <span className="text-orange-600">●</span> Without Our System
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-orange-600 mt-1">●</span>
                      <span className="text-orange-800 font-semibold">Complex workflows to oversee leave management</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-orange-600 mt-1">●</span>
                      <span className="text-orange-800 font-semibold">Limited visibility into student performance trends</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-orange-600 mt-1">●</span>
                      <span className="text-orange-800 font-semibold">Manual intervention required for approvals</span>
                    </li>
                  </ul>
                </div>
              )}

              {/* Without System - Teacher (Blue theme, Italic/Cursive) */}
              {activeUserType === 2 && (
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 transition-all duration-500">
                  <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2 italic">
                    <span className="text-blue-600">●</span> Without Our System
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">●</span>
                      <span className="text-blue-800 italic font-serif">Hours spent creating and grading leave assessment tests</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">●</span>
                      <span className="text-blue-800 italic font-serif">Difficulty ensuring students are academically ready for leave</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">●</span>
                      <span className="text-blue-800 italic font-serif">No automated tracking of student test performance</span>
                    </li>
                  </ul>
                </div>
              )}

              {/* Without System - Student (Purple theme, Casual/Normal) */}
              {activeUserType === 3 && (
                <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6 transition-all duration-500">
                  <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
                    <span className="text-purple-600">●</span> Without Our System
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-purple-600 mt-1">●</span>
                      <span className="text-purple-800">Lengthy paper-based leave application process</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-600 mt-1">●</span>
                      <span className="text-purple-800">Uncertainty about leave approval and waiting days for response</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-600 mt-1">●</span>
                      <span className="text-purple-800">No way to prove academic readiness before taking leave</span>
                    </li>
                  </ul>
                </div>
              )}

              {/* Without System - Parent (Amber theme, Lowercase style) */}
              {activeUserType === 4 && (
                <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6 transition-all duration-500">
                  <h3 className="text-xl font-bold text-amber-900 mb-4 flex items-center gap-2 lowercase">
                    <span className="text-amber-600">●</span> without our system
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-amber-600 mt-1">●</span>
                      <span className="text-amber-800 lowercase">no visibility into child's leave request status</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-amber-600 mt-1">●</span>
                      <span className="text-amber-800 lowercase">worry about academic gaps and learning loss during leaves</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-amber-600 mt-1">●</span>
                      <span className="text-amber-800 lowercase">no transparent reports on child's test performance</span>
                    </li>
                  </ul>
                </div>
              )}

              {/* With System - Dynamic colors and styles */}
              {activeUserType === 0 && (
                <div className="bg-teal-50 border-2 border-teal-200 rounded-xl p-6 transition-all duration-500">
                  <h3 className="text-xl font-bold text-teal-900 mb-4 flex items-center gap-2 uppercase tracking-wide">
                    <span className="text-teal-600">✓</span> With Our System
                  </h3>
                  <p className="text-teal-800 leading-relaxed uppercase text-sm tracking-wide">
                    Complete institutional control! As Admin, manage the entire leave system with automated workflows. Access comprehensive dashboards, oversee all student tests and approvals, configure system settings, and maintain academic accountability across your institution with real-time analytics and reports.
                  </p>
                </div>
              )}

              {activeUserType === 1 && (
                <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-6 transition-all duration-500">
                  <h3 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
                    <span className="text-emerald-600">✓</span> With Our System
                  </h3>
                  <p className="text-emerald-800 leading-relaxed font-semibold">
                    Complete institutional oversight! Monitor all leave requests, view comprehensive performance analytics, ensure academic standards are maintained, and make data-driven decisions with detailed reporting. Get bird's-eye view of student attendance patterns and academic trends.
                  </p>
                </div>
              )}

              {activeUserType === 2 && (
                <div className="bg-cyan-50 border-2 border-cyan-200 rounded-xl p-6 transition-all duration-500">
                  <h3 className="text-xl font-bold text-cyan-900 mb-4 flex items-center gap-2 italic">
                    <span className="text-cyan-600">✓</span> With Our System
                  </h3>
                  <p className="text-cyan-800 leading-relaxed italic font-serif">
                    Automated assessment made easy! Create tests quickly, grade automatically, and focus on teaching. Track each student's performance, identify who needs support, and ensure students are academically prepared before taking leave. Save hours of manual grading time.
                  </p>
                </div>
              )}

              {activeUserType === 3 && (
                <div className="bg-pink-50 border-2 border-pink-200 rounded-xl p-6 transition-all duration-500">
                  <h3 className="text-xl font-bold text-pink-900 mb-4 flex items-center gap-2">
                    <span className="text-pink-600">✓</span> With Our System
                  </h3>
                  <p className="text-pink-800 leading-relaxed">
                    Simple, fast, and fair! Apply for leave in minutes, take automated tests to prove you're ready, get instant results, and receive quick approval decisions. Know exactly where you stand and track your application status in real-time.
                  </p>
                </div>
              )}

              {activeUserType === 4 && (
                <div className="bg-lime-50 border-2 border-lime-200 rounded-xl p-6 transition-all duration-500">
                  <h3 className="text-xl font-bold text-lime-900 mb-4 flex items-center gap-2 lowercase">
                    <span className="text-lime-600">✓</span> with our system
                  </h3>
                  <p className="text-lime-800 leading-relaxed lowercase">
                    complete peace of mind! track your child's leave applications, view test results instantly, monitor academic progress, and stay informed throughout the process. ensure your child maintains academic standards even during time off with transparent reporting.
                  </p>
                </div>
              )}
            </div>

            {/* Right Side - Person Image & Info - Dynamic Formats */}
            <div className="relative">
              {/* Format 1: Admin - Grid Layout */}
              {activeUserType === 0 && (
                <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-8 shadow-xl transition-all duration-500 animate-fade-in">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="col-span-2 bg-white rounded-xl p-6 shadow-md">
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl flex items-center justify-center">
                          <Shield className="text-white" size={40} />
                        </div>
                        <div>
                          <p className="text-sm text-stone-500">System Role</p>
                          <h3 className="text-2xl font-bold text-stone-900">Admin Portal</h3>
                          <p className="text-sm text-green-600">Full System Control</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-md text-center">
                      <CheckCircle className="text-green-600 mx-auto mb-2" size={32} />
                      <p className="font-bold text-stone-900">Auto Approvals</p>
                      <p className="text-xs text-stone-600">100% Automated</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-md text-center">
                      <Zap className="text-amber-600 mx-auto mb-2" size={32} />
                      <p className="font-bold text-stone-900">Real-time</p>
                      <p className="text-xs text-stone-600">Instant Updates</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Shield className="text-white" size={64} />
                    </div>
                    <h4 className="text-center text-xl font-bold text-stone-900 mb-2">System Administrator</h4>
                    <div className="flex justify-center gap-2 mb-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Manager</span>
                      <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold">Overseer</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="bg-green-50 p-2 rounded"><p className="font-bold text-green-600">Safe</p></div>
                      <div className="bg-amber-50 p-2 rounded"><p className="font-bold text-amber-600">Fast</p></div>
                      <div className="bg-blue-50 p-2 rounded"><p className="font-bold text-blue-600">Smart</p></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Format 2: Principal - Vertical Card Stack */}
              {activeUserType === 1 && (
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 shadow-xl transition-all duration-500 animate-fade-in space-y-4">
                  <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-orange-500">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-orange-600 font-semibold">Leadership Dashboard</p>
                        <h3 className="text-2xl font-bold text-stone-900">Principal</h3>
                      </div>
                      <Award className="text-orange-500" size={40} />
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 bg-orange-50 p-3 rounded-lg text-center">
                        <p className="text-lg font-bold text-orange-600">Real-time</p>
                        <p className="text-xs text-stone-600">Analytics</p>
                      </div>
                      <div className="flex-1 bg-amber-50 p-3 rounded-lg text-center">
                        <p className="text-lg font-bold text-amber-600">Smart</p>
                        <p className="text-xs text-stone-600">Decisions</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl p-8 text-white text-center shadow-lg">
                    <div className="w-40 h-40 bg-white/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Award className="text-white" size={80} />
                    </div>
                    <h4 className="text-2xl font-bold mb-2">Institution Principal</h4>
                    <p className="text-orange-100">Complete Oversight & Analytics</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-md">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2"><CheckCircle size={16} className="text-green-600" /><span className="text-xs">Data Reports</span></div>
                      <div className="flex items-center gap-2"><Zap size={16} className="text-amber-600" /><span className="text-xs">Quick Access</span></div>
                      <div className="flex items-center gap-2"><Shield size={16} className="text-blue-600" /><span className="text-xs">Secure Data</span></div>
                      <div className="flex items-center gap-2"><BarChart size={16} className="text-purple-600" /><span className="text-xs">Analytics</span></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Format 3: Teacher - Horizontal Cards */}
              {activeUserType === 2 && (
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-xl transition-all duration-500 animate-fade-in">
                  <div className="bg-white rounded-xl p-6 shadow-md mb-4">
                    <div className="flex items-center gap-6">
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="text-white" size={48} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-blue-600 font-semibold">Faculty Portal</p>
                        <h3 className="text-3xl font-bold text-stone-900">Teacher Hub</h3>
                        <p className="text-stone-600">Instant Grading & Management</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-white rounded-lg p-4 shadow text-center">
                      <p className="text-2xl font-bold text-blue-600">Auto</p>
                      <p className="text-xs text-stone-600">Grading</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow text-center">
                      <p className="text-2xl font-bold text-cyan-600">Easy</p>
                      <p className="text-xs text-stone-600">Management</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow text-center">
                      <p className="text-2xl font-bold text-teal-600">Track</p>
                      <p className="text-xs text-stone-600">Progress</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-6 text-white">
                    <div className="flex items-center gap-4 mb-4">
                      <GraduationCap size={48} />
                      <div>
                        <h4 className="text-xl font-bold">Faculty Member</h4>
                        <p className="text-blue-100">Automated Assessment System</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white/20 p-2 rounded text-center"><p className="text-sm font-semibold">Quick Tests</p></div>
                      <div className="bg-white/20 p-2 rounded text-center"><p className="text-sm font-semibold">Automated</p></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Format 4: Student - Modern Card */}
              {activeUserType === 3 && (
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-xl transition-all duration-500 animate-fade-in">
                  <div className="bg-white rounded-2xl p-6 shadow-lg mb-4 border-t-4 border-purple-500">
                    <div className="text-center mb-4">
                      <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <Users className="text-white" size={64} />
                      </div>
                      <h3 className="text-3xl font-bold text-stone-900 mb-2">Student Portal</h3>
                      <p className="text-purple-600 font-semibold">Quick Apply & Fair Testing</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-purple-50 p-3 rounded-lg">
                        <CheckCircle className="text-purple-600 mb-1" size={20} />
                        <p className="font-bold text-stone-900 text-sm">Fast Apply</p>
                        <p className="text-xs text-stone-600">Quick Process</p>
                      </div>
                      <div className="bg-pink-50 p-3 rounded-lg">
                        <Zap className="text-pink-600 mb-1" size={20} />
                        <p className="font-bold text-stone-900 text-sm">Instant Results</p>
                        <p className="text-xs text-stone-600">Real-time</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white shadow-lg">
                    <h4 className="text-2xl font-bold mb-3 text-center">Student Benefits</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 bg-white/20 p-2 rounded"><CheckCircle size={16} /><span className="text-sm">Quick Leave Application</span></div>
                      <div className="flex items-center gap-2 bg-white/20 p-2 rounded"><Zap size={16} /><span className="text-sm">Fair Testing System</span></div>
                      <div className="flex items-center gap-2 bg-white/20 p-2 rounded"><Award size={16} /><span className="text-sm">Pass & Apply Easily</span></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Format 5: Parent - Info Cards */}
              {activeUserType === 4 && (
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 shadow-xl transition-all duration-500 animate-fade-in space-y-4">
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center">
                        <BookOpen className="text-white" size={32} />
                      </div>
                      <div>
                        <p className="text-sm text-amber-600 font-semibold">Guardian Portal</p>
                        <h3 className="text-2xl font-bold text-stone-900">Parent Access</h3>
                      </div>
                    </div>
                    <p className="text-stone-600 text-sm">Complete transparency and peace of mind with 24/7 access to your child's progress</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-xl p-4 shadow-md text-center">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <CheckCircle className="text-green-600" size={24} />
                      </div>
                      <p className="font-bold text-stone-900">Live Updates</p>
                      <p className="text-xs text-stone-600">24/7 Access</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-md text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Zap className="text-blue-600" size={24} />
                      </div>
                      <p className="font-bold text-stone-900">Transparent</p>
                      <p className="text-xs text-stone-600">Clear Info</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl p-6 text-white">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                        <BookOpen size={40} />
                      </div>
                      <div>
                        <h4 className="text-2xl font-bold">Parent/Guardian</h4>
                        <p className="text-amber-100">Monitor Child's Progress</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-white/20 p-2 rounded"><p className="text-xs font-semibold">View Results</p></div>
                      <div className="bg-white/20 p-2 rounded"><p className="text-xs font-semibold">Clear Updates</p></div>
                      <div className="bg-white/20 p-2 rounded"><p className="text-xs font-semibold">Track Leave</p></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Built for Educational Institutions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Built for Educational Institutions</h2>
            <p className="text-xl text-stone-600">Supporting student welfare and academic excellence</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {[
              { 
                name: 'Universities', 
                icon: Users,
                description: 'Comprehensive leave management for large university systems with multiple departments and thousands of students.'
              },
              { 
                name: 'Colleges', 
                icon: Award,
                description: 'Streamlined leave approval process for undergraduate and graduate college programs.'
              },
              { 
                name: 'Schools', 
                icon: Shield,
                description: 'Simple and secure leave system for K-12 schools ensuring academic continuity.'
              },
              { 
                name: 'Institutes', 
                icon: Zap,
                description: 'Specialized leave management for technical and professional institutes.'
              },
              { 
                name: 'Academies', 
                icon: CheckCircle,
                description: 'Flexible leave system for academies and specialized training programs.'
              },
              { 
                name: 'Training Centers', 
                icon: GraduationCap,
                description: 'Efficient leave tracking for vocational and skill development centers.'
              },
              { 
                name: 'Coaching Classes', 
                icon: BookOpen,
                description: 'Easy leave management for coaching institutes and test preparation centers.'
              },
              { 
                name: 'Online Platforms', 
                icon: Building2,
                description: 'Digital leave system for e-learning platforms and virtual institutions.'
              },
            ].map((institution, index) => (
              <div
                key={index}
                className="bg-amber-50 hover:bg-amber-100 rounded-xl p-6 text-center transition-all duration-300 cursor-pointer transform hover:-translate-y-1 group relative"
                title={institution.description}
              >
                <institution.icon className="mx-auto text-amber-700 mb-3 group-hover:scale-110 transition-transform" size={32} />
                <p className="text-sm font-semibold text-stone-700">{institution.name}</p>
                
                {/* Decorative Tooltip on hover */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 hidden group-hover:block z-20 animate-fade-in">
                  <div className="relative bg-gradient-to-br from-amber-600 via-orange-600 to-amber-700 text-white text-xs rounded-2xl py-4 px-5 w-64 shadow-2xl border-2 border-amber-300">
                    {/* Decorative corner accent */}
                    <div className="absolute top-0 right-0 w-12 h-12 bg-amber-400 opacity-20 rounded-bl-full"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 bg-orange-500 opacity-20 rounded-tr-full"></div>
                    
                    {/* Icon decoration */}
                    <div className="flex items-start gap-3 mb-2">
                      <div className="flex-shrink-0 w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                        <institution.icon size={16} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-sm mb-1 text-amber-50">{institution.name}</p>
                        <div className="w-12 h-0.5 bg-amber-300 rounded-full mb-2"></div>
                      </div>
                    </div>
                    
                    {/* Description */}
                    <p className="leading-relaxed text-white font-medium pl-11">{institution.description}</p>
                    
                    {/* Sparkle decorations */}
                    <div className="absolute -top-1 -left-1 w-2 h-2 bg-amber-300 rounded-full animate-pulse"></div>
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-orange-300 rounded-full animate-pulse delay-100"></div>
                    
                    {/* Arrow pointer */}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1.5">
                      <div className="border-8 border-transparent border-t-amber-600"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info Section */}
          <div className="mt-16 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Test-Based System</h3>
                <p className="text-stone-600">Students complete assessments before leave approval, ensuring academic accountability.</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Automated Process</h3>
                <p className="text-stone-600">Quick and efficient leave management with instant test evaluation and approval.</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-amber-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Secure & Fair</h3>
                <p className="text-stone-600">Anti-cheating mechanisms ensure fair evaluation for all students.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Special */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: `url(${academicBgImage})` }}
        >
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-amber-700 font-semibold text-sm uppercase tracking-wide">
              WHAT MAKES US SPECIAL
            </span>
            <h2 className="mt-4 text-4xl font-bold text-stone-900">
              Academic Excellence Through Accountability
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-6">
                <Shield size={32} className="text-amber-700" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">
                Fair & Unbiased Evaluation
              </h3>
              <p className="text-stone-600">
                Automated testing ensures every student is evaluated fairly without administrative bias.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <Award size={32} className="text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">
                Learning Continuity Guaranteed
              </h3>
              <p className="text-stone-600">
                Students prove their understanding before taking leave, ensuring no knowledge gaps.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <Clock size={32} className="text-orange-700" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">
                Instant Results & Approval
              </h3>
              <p className="text-stone-600">
                Automated evaluation provides immediate test results and quick leave approval decisions.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
                <Zap size={32} className="text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">
                Multi-Round Testing System
              </h3>
              <p className="text-stone-600">
                Comprehensive MCQ and coding assessments ensure thorough evaluation of student knowledge.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-6">
                <Users size={32} className="text-stone-700" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">
                Reduced Academic Performance Loss
              </h3>
              <p className="text-stone-600">
                Pre-leave testing minimizes learning disruption and maintains educational standards.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle size={32} className="text-stone-700" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">
                Complete Transparency & Accountability
              </h3>
              <p className="text-stone-600">
                Track all test attempts and performance metrics with detailed analytics and reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-20 bg-gradient-to-r from-amber-800 via-amber-900 to-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-4xl font-bold mb-6">
                Student Portal & Mobile App for Easy Access
              </h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="text-amber-200 mr-3 mt-1">✓</span>
                  <span>Apply for leave requests anytime, anywhere with mobile convenience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-200 mr-3 mt-1">✓</span>
                  <span>Take tests directly from your device with secure testing environment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-200 mr-3 mt-1">✓</span>
                  <span>View test results and performance analytics instantly</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-200 mr-3 mt-1">✓</span>
                  <span>Track leave status and approval progress in real-time</span>
                </li>
              </ul>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 text-center">
              <div className="w-48 h-96 bg-gradient-to-b from-stone-900 to-stone-800 rounded-3xl mx-auto flex items-center justify-center shadow-2xl">
                <p className="text-white font-semibold">Student Portal Preview</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Auto-Sliding Phone Images Section - Compact */}
      <section className="py-12 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Three Column Layout: Left Image | Center Carousel | Right Image */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            
            {/* Left Static Image */}
            <div className="hidden lg:flex justify-center items-center h-[350px]">
              <img
                src={phone1}
                alt="Feature Preview 1"
                className="h-auto object-contain rounded-2xl shadow-2xl opacity-70 hover:opacity-100 transition-opacity duration-500"
                style={{ maxHeight: '300px' }}
              />
            </div>

            {/* Center - Main Carousel */}
            <div className="relative h-[350px] overflow-hidden rounded-2xl">
              {/* Each image with fade effect - only one visible at a time */}
              {phoneImages.map((image, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 flex items-center justify-center px-6 transition-opacity duration-[1000ms] ${
                    index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={image}
                    alt={`Phone ${index + 1}`}
                    className="h-auto object-contain rounded-2xl shadow-2xl"
                    style={{ maxHeight: '320px', maxWidth: '90%' }}
                  />
                </div>
              ))}
            </div>

            {/* Right Static Image */}
            <div className="hidden lg:flex justify-center items-center h-[350px]">
              <img
                src={phone3}
                alt="Feature Preview 2"
                className="h-auto object-contain rounded-2xl shadow-2xl opacity-70 hover:opacity-100 transition-opacity duration-500"
                style={{ maxHeight: '300px' }}
              />
            </div>
          </div>

          {/* Navigation Dots - Smaller spacing */}
          <div className="flex justify-center gap-2 mt-6">
            {phoneImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentImageIndex
                    ? 'w-10 h-2.5 bg-amber-500'
                    : 'w-2.5 h-2.5 bg-gray-400 hover:bg-gray-300'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>

          {/* Image Counter - Smaller */}
          <div className="text-center mt-3">
            <p className="text-gray-400 text-xs">
              {currentImageIndex + 1} / {phoneImages.length}
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Original Simple Format */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">
              TESTIMONIALS
            </span>
            <h2 className="mt-4 text-4xl font-bold text-stone-900">
              What our customers say about us
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-16 items-center">
            {/* Left Side - 3 Testimonial Cards Stacked with Images (Shifted Left) */}
            <div className="lg:col-span-7 space-y-6 lg:ml-0 lg:pr-8">
              {/* Card 1 - Yellow with men.jpg */}
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex gap-6">
                  {/* Left - Person Image (Larger) */}
                  <div className="flex-shrink-0">
                    <img 
                      src={menImg}
                      alt="Raj Kumar"
                      className="w-32 h-32 rounded-full object-cover shadow-lg ring-4 ring-yellow-200"
                      style={{ objectPosition: 'center top' }}
                    />
                  </div>
                  
                  {/* Right - Content */}
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-500 text-xl">★</span>
                      ))}
                    </div>
                    <p className="text-stone-700 mb-4 italic text-base leading-relaxed">
                      "This system has revolutionized how we manage student leave. The test-based approval ensures accountability while being fair to students."
                    </p>
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-amber-800 rounded-full flex items-center justify-center text-white font-bold">
                        RK
                      </div>
                      <div className="ml-3">
                        <p className="font-bold text-stone-900">Raj Kumar</p>
                        <p className="text-sm text-stone-600">College Administrator</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2 - Purple with girl.jpg */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex gap-6">
                  {/* Left - Person Image (Larger) */}
                  <div className="flex-shrink-0">
                    <img 
                      src={girlImg}
                      alt="Sneha Patel"
                      className="w-32 h-32 rounded-full object-cover shadow-lg ring-4 ring-purple-200"
                    />
                  </div>
                  
                  {/* Right - Content */}
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-500 text-xl">★</span>
                      ))}
                    </div>
                    <p className="text-stone-700 mb-4 italic text-base leading-relaxed">
                      "The automated test generation is brilliant! It saves us hours of manual work and ensures unbiased evaluation of leave requests."
                    </p>
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-purple-700 rounded-full flex items-center justify-center text-white font-bold">
                        SP
                      </div>
                      <div className="ml-3">
                        <p className="font-bold text-stone-900">Sneha Patel</p>
                        <p className="text-sm text-stone-600">HR Manager</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3 - Green with men1.jpg */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex gap-6">
                  {/* Left - Person Image (Larger) */}
                  <div className="flex-shrink-0">
                    <img 
                      src={men1Img}
                      alt="Amit Mehta"
                      className="w-32 h-32 rounded-full object-cover shadow-lg ring-4 ring-green-200"
                      style={{ objectPosition: 'center top' }}
                    />
                  </div>
                  
                  {/* Right - Content */}
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-500 text-xl">★</span>
                      ))}
                    </div>
                    <p className="text-stone-700 mb-4 italic text-base leading-relaxed">
                      "Easy to use interface and excellent support. Our staff adapted to it quickly and productivity has increased significantly."
                    </p>
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-orange-700 rounded-full flex items-center justify-center text-white font-bold">
                        AM
                      </div>
                      <div className="ml-3">
                        <p className="font-bold text-stone-900">Amit Mehta</p>
                        <p className="text-sm text-stone-600">Operations Director</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Full Height Model Image (More Right) */}
            <div className="lg:col-span-5 relative flex items-center justify-end">
              <img 
                src={kuriImg} 
                alt="Happy Customer Model"
                className="h-[950px] w-auto object-cover object-center rounded-3xl"
                style={{ maxWidth: '600px', marginRight: '-80px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-amber-800 via-amber-900 to-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-5xl font-bold mb-2">25K+</div>
              <div className="text-amber-200">Active Businesses</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">400K+</div>
              <div className="text-amber-200">Employees Managed</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">1M+</div>
              <div className="text-amber-200">Leaves Processed</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">99.9%</div>
              <div className="text-amber-200">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white text-xl font-bold mb-4">Leave Management</h3>
              <p className="text-gray-400">
                Advanced test-based leave management system for modern organizations.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-amber-600 transition-colors">Features</Link></li>
                <li><Link to="/" className="hover:text-amber-600 transition-colors">Pricing</Link></li>
                <li><Link to="/" className="hover:text-amber-600 transition-colors">Security</Link></li>
                <li><Link to="/" className="hover:text-amber-600 transition-colors">Integrations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-amber-600 transition-colors">About Us</Link></li>
                <li><Link to="/" className="hover:text-amber-600 transition-colors">Careers</Link></li>
                <li><Link to="/" className="hover:text-amber-600 transition-colors">Blog</Link></li>
                <li><Link to="/" className="hover:text-amber-600 transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-amber-600 transition-colors">Help Center</Link></li>
                <li><Link to="/" className="hover:text-amber-600 transition-colors">Documentation</Link></li>
                <li><Link to="/" className="hover:text-amber-600 transition-colors">API Reference</Link></li>
                <li><Link to="/" className="hover:text-amber-600 transition-colors">Status</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Leave Management System. All rights reserved.
            </p>
            <div className="mt-4 flex justify-center space-x-6">
              <Link to="/" className="hover:text-amber-600 transition-colors">Privacy Policy</Link>
              <Link to="/" className="hover:text-amber-600 transition-colors">Terms of Service</Link>
              <Link to="/" className="hover:text-amber-600 transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
