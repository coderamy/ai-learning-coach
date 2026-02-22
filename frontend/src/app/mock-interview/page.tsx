"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageSquare, 
  Mic, 
  MicOff, 
  Clock, 
  ChevronRight, 
  ChevronLeft,
  CheckCircle2,
  AlertCircle,
  Play,
  RotateCcw
} from "lucide-react";

interface InterviewQuestion {
  id: number;
  type: string;
  question: string;
  expected_duration: string;
  tips: string[];
  userAnswer?: string;
}

export default function MockInterviewPage() {
  const [isStarted, setIsStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [role, setRole] = useState("Data Scientist");
  const [experienceLevel, setExperienceLevel] = useState("intermediate");

  const questions: InterviewQuestion[] = [
    {
      id: 1,
      type: "Technical",
      question: "Explain the difference between supervised and unsupervised learning. Give examples of when you would use each.",
      expected_duration: "3-4 minutes",
      tips: ["Define both clearly", "Provide real-world examples", "Mention specific algorithms"]
    },
    {
      id: 2,
      type: "Behavioral",
      question: "Tell me about a time when you had to work with a difficult dataset. How did you handle missing values and outliers?",
      expected_duration: "4-5 minutes",
      tips: ["Use STAR method", "Be specific about techniques", "Show problem-solving skills"]
    },
    {
      id: 3,
      type: "Technical",
      question: "How would you explain a complex machine learning model to a non-technical stakeholder?",
      expected_duration: "3-4 minutes",
      tips: ["Avoid jargon", "Use analogies", "Focus on business impact"]
    },
    {
      id: 4,
      type: "Problem Solving",
      question: "You notice your model's accuracy dropped significantly after deployment. Walk me through your debugging process.",
      expected_duration: "5-6 minutes",
      tips: ["Systematic approach", "Mention data drift", "Discuss monitoring strategies"]
    }
  ];

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setIsRecording(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      setIsRecording(false);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  const resetInterview = () => {
    setIsStarted(false);
    setIsCompleted(false);
    setCurrentQuestion(0);
    setIsRecording(false);
  };

  if (!isStarted) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl mb-4">
            <MessageSquare className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Mock Interview</h1>
          <p className="text-slate-600">Practice with AI-powered interview simulations</p>
        </div>

        {/* Setup Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-8 shadow-sm border border-slate-200"
        >
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Target Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="Data Scientist">Data Scientist</option>
                <option value="Software Engineer">Software Engineer</option>
                <option value="Product Manager">Product Manager</option>
                <option value="UX Designer">UX Designer</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Experience Level
              </label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="entry">Entry Level (0-2 years)</option>
                <option value="intermediate">Intermediate (2-5 years)</option>
                <option value="senior">Senior (5+ years)</option>
              </select>
            </div>

            <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
              <h4 className="font-medium text-purple-900 mb-2 flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Interview Details</span>
              </h4>
              <ul className="text-sm text-purple-800 space-y-1">
                <li>• 4 questions tailored to {role}</li>
                <li>• Estimated duration: 20-25 minutes</li>
                <li>• Mix of technical and behavioral questions</li>
                <li>• Real-time feedback on your responses</li>
              </ul>
            </div>

            <button
              onClick={() => setIsStarted(true)}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
            >
              <Play className="w-5 h-5" />
              <span>Start Mock Interview</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (isCompleted) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Interview Completed!</h1>
          <p className="text-slate-600">Great job completing your mock interview</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-8 shadow-sm border border-slate-200"
        >
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Performance Summary</h3>
          
          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <span className="text-slate-600">Questions Answered</span>
              <span className="font-semibold text-slate-900">{questions.length}/{questions.length}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <span className="text-slate-600">Average Response Time</span>
              <span className="font-semibold text-slate-900">4.2 minutes</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <span className="text-slate-600">Overall Score</span>
              <span className="font-semibold text-green-600">85/100</span>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-amber-900 mb-1">Areas for Improvement</h4>
                <ul className="text-sm text-amber-800 space-y-1">
                  <li>• Provide more specific examples in behavioral questions</li>
                  <li>• Structure technical explanations more clearly</li>
                  <li>• Show more enthusiasm and confidence in responses</li>
                </ul>
              </div>
            </div>
          </div>

          <button
            onClick={resetInterview}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Start New Interview</span>
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-slate-500">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <div className="w-32 bg-slate-200 rounded-full h-2">
            <div 
              className="bg-purple-600 h-2 rounded-full transition-all"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="flex items-center space-x-2 text-slate-500">
          <Clock className="w-4 h-4" />
          <span className="text-sm">20:00 remaining</span>
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-xl p-8 shadow-sm border border-slate-200"
        >
          <div className="mb-6">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              questions[currentQuestion].type === "Technical" 
                ? "bg-blue-100 text-blue-700" 
                : questions[currentQuestion].type === "Behavioral"
                ? "bg-green-100 text-green-700"
                : "bg-purple-100 text-purple-700"
            }`}>
              {questions[currentQuestion].type}
            </span>
          </div>

          <h2 className="text-xl font-semibold text-slate-900 mb-6 leading-relaxed">
            {questions[currentQuestion].question}
          </h2>

          <div className="bg-slate-50 rounded-lg p-4 mb-6">
            <h4 className="font-medium text-slate-700 mb-2 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4" />
              <span>Tips for a great answer:</span>
            </h4>
            <ul className="space-y-1">
              {questions[currentQuestion].tips.map((tip, index) => (
                <li key={index} className="text-sm text-slate-600 flex items-start space-x-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-slate-500">
              <Clock className="w-4 h-4" />
              <span>Expected: {questions[currentQuestion].expected_duration}</span>
            </div>
            
            <button
              onClick={toggleRecording}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                isRecording 
                  ? "bg-red-100 text-red-700 hover:bg-red-200" 
                  : "bg-purple-100 text-purple-700 hover:bg-purple-200"
              }`}
            >
              {isRecording ? (
                <>
                  <MicOff className="w-5 h-5" />
                  <span>Stop Recording</span>
                </>
              ) : (
                <>
                  <Mic className="w-5 h-5" />
                  <span>Start Recording</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="flex items-center space-x-2 px-6 py-3 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Previous</span>
        </button>

        <button
          onClick={handleNext}
          className="flex items-center space-x-2 px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90 transition-opacity"
        >
          <span>{currentQuestion === questions.length - 1 ? "Finish" : "Next"}</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
