"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Brain, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  Trophy,
  RotateCcw,
  Target
} from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct_answer: string;
  explanation: string;
}

export default function QuizPage() {
  const [isStarted, setIsStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [answers, setAnswers] = useState<{ questionId: number; correct: boolean }[]>([]);

  const questions: Question[] = [
    {
      id: 1,
      question: "What is the primary purpose of gradient descent in machine learning?",
      options: [
        "To increase model complexity",
        "To minimize the loss function",
        "To generate more training data",
        "To visualize data distributions"
      ],
      correct_answer: "To minimize the loss function",
      explanation: "Gradient descent is an optimization algorithm used to minimize the loss function by iteratively moving in the direction of steepest descent."
    },
    {
      id: 2,
      question: "Which of the following is NOT a type of machine learning?",
      options: [
        "Supervised Learning",
        "Unsupervised Learning",
        "Reinforcement Learning",
        "Deterministic Learning"
      ],
      correct_answer: "Deterministic Learning",
      explanation: "The three main types of machine learning are Supervised, Unsupervised, and Reinforcement Learning. Deterministic Learning is not a standard category."
    },
    {
      id: 3,
      question: "What does 'overfitting' mean in machine learning?",
      options: [
        "The model performs well on training data but poorly on new data",
        "The model is too simple to capture patterns",
        "The training process is taking too long",
        "The model uses too little data"
      ],
      correct_answer: "The model performs well on training data but poorly on new data",
      explanation: "Overfitting occurs when a model learns the training data too well, including its noise, resulting in poor generalization to new data."
    },
    {
      id: 4,
      question: "In Python, what is the difference between a list and a tuple?",
      options: [
        "Lists are faster than tuples",
        "Tuples are mutable, lists are immutable",
        "Lists are mutable, tuples are immutable",
        "There is no difference"
      ],
      correct_answer: "Lists are mutable, tuples are immutable",
      explanation: "Lists can be modified after creation (mutable), while tuples cannot be changed after creation (immutable)."
    },
    {
      id: 5,
      question: "What is the purpose of cross-validation in machine learning?",
      options: [
        "To increase training speed",
        "To reduce memory usage",
        "To assess model performance on unseen data",
        "To visualize data"
      ],
      correct_answer: "To assess model performance on unseen data",
      explanation: "Cross-validation helps evaluate how well a model will generalize to independent datasets by partitioning data into training and validation sets multiple times."
    }
  ];

  const handleAnswerSelect = (answer: string) => {
    if (showExplanation) return;
    setSelectedAnswer(answer);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    
    const isCorrect = selectedAnswer === questions[currentQuestion].correct_answer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setAnswers(prev => [...prev, { questionId: questions[currentQuestion].id, correct: isCorrect }]);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setIsCompleted(true);
    }
  };

  const resetQuiz = () => {
    setIsStarted(false);
    setIsCompleted(false);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnswers([]);
  };

  if (!isStarted) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl mb-4">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Knowledge Quiz</h1>
          <p className="text-slate-600">Test your retention with adaptive quizzes</p>
        </div>

        {/* Quiz Setup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-8 shadow-sm border border-slate-200"
        >
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="text-2xl font-bold text-slate-900">5</div>
                <div className="text-sm text-slate-600">Questions</div>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="text-2xl font-bold text-slate-900">10</div>
                <div className="text-sm text-slate-600">Minutes</div>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="text-2xl font-bold text-slate-900">ML</div>
                <div className="text-sm text-slate-600">Topic</div>
              </div>
            </div>

            <div className="bg-orange-50 rounded-lg p-4 border border-orange-100">
              <h4 className="font-medium text-orange-900 mb-2 flex items-center space-x-2">
                <Target className="w-4 h-4" />
                <span>Quiz Focus Areas</span>
              </h4>
              <ul className="text-sm text-orange-800 space-y-1">
                <li>• Machine Learning fundamentals</li>
                <li>• Python programming concepts</li>
                <li>• Data science best practices</li>
                <li>• Model evaluation techniques</li>
              </ul>
            </div>

            <button
              onClick={() => setIsStarted(true)}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
            >
              <Brain className="w-5 h-5" />
              <span>Start Quiz</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (isCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
            percentage >= 80 ? "bg-green-100" : percentage >= 60 ? "bg-yellow-100" : "bg-red-100"
          }`}>
            <Trophy className={`w-10 h-10 ${
              percentage >= 80 ? "text-green-600" : percentage >= 60 ? "text-yellow-600" : "text-red-600"
            }`} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Quiz Completed!</h1>
          <p className="text-slate-600">Here's how you performed</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-8 shadow-sm border border-slate-200"
        >
          <div className="text-center mb-8">
            <div className="text-5xl font-bold text-slate-900 mb-2">{percentage}%</div>
            <div className="text-slate-600">
              You got {score} out of {questions.length} questions correct
            </div>
          </div>

          <div className="space-y-3 mb-8">
            {answers.map((answer, index) => (
              <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                answer.correct ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
              }`}>
                <span className="text-sm font-medium text-slate-700">Question {index + 1}</span>
                {answer.correct ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600" />
                )}
              </div>
            ))}
          </div>

          <div className={`rounded-lg p-4 mb-6 ${
            percentage >= 80 ? "bg-green-50 border border-green-200" : 
            percentage >= 60 ? "bg-yellow-50 border border-yellow-200" : 
            "bg-red-50 border border-red-200"
          }`}>
            <h4 className={`font-medium mb-2 ${
              percentage >= 80 ? "text-green-900" : percentage >= 60 ? "text-yellow-900" : "text-red-900"
            }`}>
              {percentage >= 80 ? "Excellent Work!" : percentage >= 60 ? "Good Job!" : "Keep Practicing!"}
            </h4>
            <p className={`text-sm ${
              percentage >= 80 ? "text-green-800" : percentage >= 60 ? "text-yellow-800" : "text-red-800"
            }`}>
              {percentage >= 80 
                ? "You have a strong grasp of these concepts. Consider moving to advanced topics."
                : percentage >= 60 
                ? "You're on the right track. Review the questions you missed and try again."
                : "Don't worry! Learning takes time. Review the material and come back stronger."}
            </p>
          </div>

          <button
            onClick={resetQuiz}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Retake Quiz</span>
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Progress Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-slate-500">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <div className="w-32 bg-slate-200 rounded-full h-2">
            <div 
              className="bg-orange-500 h-2 rounded-full transition-all"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="flex items-center space-x-2 text-slate-500">
          <Clock className="w-4 h-4" />
          <span className="text-sm">8:45 remaining</span>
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
          <h2 className="text-xl font-semibold text-slate-900 mb-6 leading-relaxed">
            {questions[currentQuestion].question}
          </h2>

          <div className="space-y-3 mb-6">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={showExplanation}
                className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                  selectedAnswer === option
                    ? showExplanation
                      ? option === questions[currentQuestion].correct_answer
                        ? "border-green-500 bg-green-50"
                        : "border-red-500 bg-red-50"
                      : "border-orange-500 bg-orange-50"
                    : showExplanation && option === questions[currentQuestion].correct_answer
                    ? "border-green-500 bg-green-50"
                    : "border-slate-200 hover:border-orange-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-medium ${
                    selectedAnswer === option || (showExplanation && option === questions[currentQuestion].correct_answer)
                      ? selectedAnswer === option && option !== questions[currentQuestion].correct_answer
                        ? "text-red-900"
                        : "text-green-900"
                      : "text-slate-700"
                  }`}>
                    {option}
                  </span>
                  {showExplanation && option === questions[currentQuestion].correct_answer && (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  )}
                  {showExplanation && selectedAnswer === option && option !== questions[currentQuestion].correct_answer && (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6"
              >
                <h4 className="font-medium text-blue-900 mb-2">Explanation</h4>
                <p className="text-sm text-blue-800">{questions[currentQuestion].explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Button */}
          <div className="flex justify-end">
            {!showExplanation ? (
              <button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                <span>{currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next Question"}</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
