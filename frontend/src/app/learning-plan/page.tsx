"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Circle,
  Trophy,
  ChevronRight,
  Play
} from "lucide-react";

interface DayPlan {
  day: number;
  title: string;
  tasks: string[];
  skill_focus: string;
  estimated_hours: number;
  completed: boolean;
}

interface Milestone {
  week: number;
  milestone: string;
  deliverable: string;
  completed: boolean;
}

export default function LearningPlanPage() {
  const [activeWeek, setActiveWeek] = useState(1);
  
  // Mock 30-day plan data
  const thirtyDayPlan: DayPlan[] = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    title: `Day ${i + 1}: ${["Foundation", "Core Concepts", "Advanced Topics", "Mastery"][Math.floor(i / 7.5)]}`,
    tasks: [
      "Watch tutorial video (30 min)",
      "Complete coding exercise (45 min)",
      "Practice quiz (15 min)",
      "Review and notes (15 min)"
    ],
    skill_focus: ["Python", "Machine Learning", "Data Analysis", "SQL"][i % 4],
    estimated_hours: 2,
    completed: i < 12 // First 12 days completed
  }));

  const weeklyMilestones: Milestone[] = [
    { week: 1, milestone: "Foundation Setup", deliverable: "Complete Python basics and environment setup", completed: true },
    { week: 2, milestone: "Core Concepts", deliverable: "Build first ML model and data pipeline", completed: true },
    { week: 3, milestone: "Advanced Topics", deliverable: "Implement complex algorithms", completed: false },
    { week: 4, milestone: "Mastery & Review", deliverable: "Final project and assessment", completed: false }
  ];

  const progress = {
    completedDays: 12,
    totalDays: 30,
    totalHours: 24,
    streakDays: 5
  };

  const getWeekDays = (week: number) => {
    const start = (week - 1) * 7;
    const end = Math.min(start + 7, 30);
    return thirtyDayPlan.slice(start, end);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl mb-4">
          <BookOpen className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">30-Day Learning Plan</h1>
        <p className="text-slate-600">Your personalized roadmap to mastery</p>
      </div>

      {/* Progress Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <span className="text-xs font-medium text-slate-500">Progress</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {progress.completedDays}/{progress.totalDays}
          </div>
          <div className="text-sm text-slate-600">Days Completed</div>
          <div className="mt-2 w-full bg-slate-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${(progress.completedDays / progress.totalDays) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-5 h-5 text-green-600" />
            <span className="text-xs font-medium text-slate-500">Time Invested</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{progress.totalHours}h</div>
          <div className="text-sm text-slate-600">Total Learning Hours</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <Trophy className="w-5 h-5 text-yellow-600" />
            <span className="text-xs font-medium text-slate-500">Streak</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{progress.streakDays} days</div>
          <div className="text-sm text-slate-600">Current Streak</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="w-5 h-5 text-purple-600" />
            <span className="text-xs font-medium text-slate-500">Completion</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {Math.round((progress.completedDays / progress.totalDays) * 100)}%
          </div>
          <div className="text-sm text-slate-600">Plan Completed</div>
        </div>
      </motion.div>

      {/* Weekly Milestones */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h3 className="font-semibold text-slate-900">Weekly Milestones</h3>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            {weeklyMilestones.map((milestone, index) => (
              <div key={milestone.week} className="flex items-center">
                <div className={`flex flex-col items-center ${
                  milestone.completed ? "text-green-600" : "text-slate-400"
                }`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    milestone.completed 
                      ? "bg-green-100 border-2 border-green-500" 
                      : "bg-slate-100 border-2 border-slate-300"
                  }`}>
                    {milestone.completed ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </div>
                  <span className="text-xs font-medium">Week {milestone.week}</span>
                  <span className="text-xs text-slate-500 text-center max-w-[80px]">{milestone.milestone}</span>
                </div>
                {index < weeklyMilestones.length - 1 && (
                  <div className={`w-16 h-0.5 mx-2 ${
                    milestone.completed ? "bg-green-500" : "bg-slate-300"
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Week Selector */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2">
        {[1, 2, 3, 4].map((week) => (
          <button
            key={week}
            onClick={() => setActiveWeek(week)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
              activeWeek === week
                ? "bg-blue-600 text-white"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            Week {week}
          </button>
        ))}
      </div>

      {/* Daily Plan */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Week {activeWeek} Schedule</h3>
        <div className="grid gap-4">
          {getWeekDays(activeWeek).map((day, index) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-white rounded-xl p-6 shadow-sm border ${
                day.completed ? "border-green-200 bg-green-50/50" : "border-slate-200"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    day.completed 
                      ? "bg-green-100 text-green-600" 
                      : "bg-blue-100 text-blue-600"
                  }`}>
                    {day.completed ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <span className="font-bold">{day.day}</span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">{day.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-slate-500 mb-3">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{day.estimated_hours} hours</span>
                      </span>
                      <span className="px-2 py-1 bg-slate-100 rounded text-xs font-medium">
                        {day.skill_focus}
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {day.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="flex items-center space-x-2 text-sm text-slate-600">
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            day.completed ? "bg-green-400" : "bg-slate-300"
                          }`} />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {!day.completed && (
                  <button className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Play className="w-4 h-4" />
                    <span>Start</span>
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex justify-center pt-4">
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center space-x-2">
          <span>Continue Learning</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
