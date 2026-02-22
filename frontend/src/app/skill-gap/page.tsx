"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Target, 
  Search, 
  TrendingUp, 
  AlertCircle,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

interface SkillGap {
  skill: string;
  current_level: string;
  target_level: string;
  priority: string;
}

export default function SkillGapPage() {
  const [targetCareer, setTargetCareer] = useState("");
  const [currentSkills, setCurrentSkills] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("beginner");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    skill_gaps: SkillGap[];
    priority_skills: string[];
    estimated_timeline: string;
  } | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockResults: {
      skill_gaps: SkillGap[];
      priority_skills: string[];
      estimated_timeline: string;
    } = {
      skill_gaps: [
        { skill: "Python Programming", current_level: "Beginner", target_level: "Advanced", priority: "High" },
        { skill: "Machine Learning", current_level: "None", target_level: "Intermediate", priority: "High" },
        { skill: "Data Analysis", current_level: "Beginner", target_level: "Advanced", priority: "Medium" },
        { skill: "SQL", current_level: "Beginner", target_level: "Intermediate", priority: "Medium" },
        { skill: "Cloud Computing", current_level: "None", target_level: "Beginner", priority: "Low" }
      ],
      priority_skills: ["Python Programming", "Machine Learning"],
      estimated_timeline: "3-4 months"
    };
    
    setResults(mockResults);
    setIsAnalyzing(false);
  };


  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "bg-red-100 text-red-700 border-red-200";
      case "Medium": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Low": return "bg-green-100 text-green-700 border-green-200";
      default: return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl mb-4">
          <Target className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Skill Gap Analysis</h1>
        <p className="text-slate-600">Identify the skills you need to reach your career goals</p>
      </div>

      {/* Input Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-slate-200"
      >
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Target Career Role
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={targetCareer}
                onChange={(e) => setTargetCareer(e.target.value)}
                placeholder="e.g., Data Scientist, Full Stack Developer"
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Current Skills (comma separated)
            </label>
            <textarea
              value={currentSkills}
              onChange={(e) => setCurrentSkills(e.target.value)}
              placeholder="e.g., HTML, CSS, JavaScript, Excel"
              rows={3}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Experience Level
            </label>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="beginner">Beginner (0-1 years)</option>
              <option value="intermediate">Intermediate (1-3 years)</option>
              <option value="advanced">Advanced (3+ years)</option>
            </select>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!targetCareer || isAnalyzing}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <span>Analyze Skill Gaps</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Results */}
      {results && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Summary */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
            <div className="flex items-center space-x-3 mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              <h3 className="text-lg font-semibold text-slate-900">Analysis Summary</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-slate-900">{results.skill_gaps.length}</div>
                <div className="text-sm text-slate-600">Skill Gaps Identified</div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-slate-900">{results.priority_skills.length}</div>
                <div className="text-sm text-slate-600">High Priority Skills</div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-slate-900">{results.estimated_timeline}</div>
                <div className="text-sm text-slate-600">Estimated Timeline</div>
              </div>
            </div>
          </div>

          {/* Skill Gaps List */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
              <h3 className="font-semibold text-slate-900">Detailed Skill Gaps</h3>
            </div>
            <div className="divide-y divide-slate-200">
              {results.skill_gaps.map((gap, index) => (
                <motion.div
                  key={gap.skill}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="px-6 py-4 flex items-center justify-between hover:bg-slate-50"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-2 h-2 rounded-full ${
                      gap.priority === "High" ? "bg-red-500" :
                      gap.priority === "Medium" ? "bg-yellow-500" : "bg-green-500"
                    }`} />
                    <div>
                      <div className="font-medium text-slate-900">{gap.skill}</div>
                      <div className="text-sm text-slate-500">
                        {gap.current_level} → {gap.target_level}
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(gap.priority)}`}>
                    {gap.priority} Priority
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Priority Alert */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-amber-900 mb-1">Priority Focus Areas</h4>
              <p className="text-sm text-amber-800">
                Focus on <strong>{results.priority_skills.join(" and ")}</strong> first. 
                These are critical for your target role and will have the highest impact on your career growth.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex justify-center">
            <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5" />
              <span>Generate Learning Plan</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
