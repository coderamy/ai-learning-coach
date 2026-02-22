"use client";

import { motion } from "framer-motion";
import { 
  Target, 
  BookOpen, 
  MessageSquare, 
  Brain, 
  TrendingUp, 
  Award,
  Clock,
  Zap
} from "lucide-react";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const
    }
  }
};

const features = [
  {
    title: "Skill Gap Analysis",
    description: "AI-powered assessment to identify your skill gaps for target career",
    icon: Target,
    href: "/skill-gap",
    color: "from-blue-500 to-blue-600",
    stats: "5 skills analyzed"
  },
  {
    title: "30-Day Learning Plan",
    description: "Personalized curriculum with daily tasks and weekly milestones",
    icon: BookOpen,
    href: "/learning-plan",
    color: "from-green-500 to-green-600",
    stats: "Day 12 of 30"
  },
  {
    title: "Mock Interviews",
    description: "Practice with AI interviewer for real-world scenarios",
    icon: MessageSquare,
    href: "/mock-interview",
    color: "from-purple-500 to-purple-600",
    stats: "3 completed"
  },
  {
    title: "Knowledge Quizzes",
    description: "Test retention with adaptive quizzes and spaced repetition",
    icon: Brain,
    href: "/quiz",
    color: "from-orange-500 to-orange-600",
    stats: "85% avg score"
  }
];

const stats = [
  { label: "Overall Score", value: "85.5%", icon: TrendingUp, color: "text-green-600" },
  { label: "Learning Streak", value: "12 days", icon: Zap, color: "text-yellow-600" },
  { label: "Practice Hours", value: "48h", icon: Clock, color: "text-blue-600" },
  { label: "Achievements", value: "8 badges", icon: Award, color: "text-purple-600" }
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          Welcome to Your{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Learning Coach
          </span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Accelerate your career growth with AI-powered skill gap detection, 
          personalized learning plans, and real-world practice simulations.
        </p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-2">
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-sm text-slate-500">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Feature Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 gap-6"
      >
        {features.map((feature, index) => (
          <motion.div key={feature.title} variants={itemVariants}>
            <Link href={feature.href}>
              <div className="group bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-lg hover:border-blue-200 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className={`bg-gradient-to-r ${feature.color} p-3 rounded-lg`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {feature.title}
                      </h3>
                      <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
                        {feature.stats}
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold mb-2">Ready to accelerate your learning?</h3>
            <p className="text-blue-100">Start with a skill gap analysis to get your personalized roadmap.</p>
          </div>
          <Link
            href="/skill-gap"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors whitespace-nowrap"
          >
            Start Assessment
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
