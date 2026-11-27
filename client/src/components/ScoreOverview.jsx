import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle, 
  AlertTriangle, 
  Briefcase, 
  GraduationCap, 
  FileCheck, 
  Sparkles,
  Award,
  TrendingUp
} from 'lucide-react';

export default function ScoreOverview({ matchData }) {
  if (!matchData) return null;

  const { overallScore, breakdown, experienceDetails, educationDetails, formattingAudit } = matchData;

  // Trigger celebration confetti when score hits 85%+
  useEffect(() => {
    if (overallScore >= 85) {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  }, [overallScore]);

  // Color dynamics
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-400 stroke-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (score >= 60) return 'text-amber-400 stroke-amber-400 border-amber-500/30 bg-amber-500/10';
    return 'text-rose-400 stroke-rose-400 border-rose-500/30 bg-rose-500/10';
  };

  const getScoreGrade = (score) => {
    if (score >= 90) return { grade: 'A+', label: 'ATS Ready - High Interview Likelihood', desc: 'Outstanding keyword alignment and structural formatting.' };
    if (score >= 80) return { grade: 'A', label: 'Strong Match', desc: 'Passes major ATS algorithms with high relevancy.' };
    if (score >= 70) return { grade: 'B', label: 'Moderate Match', desc: 'Missing several key technical or cloud competencies.' };
    if (score >= 55) return { grade: 'C', label: 'Needs Improvement', desc: 'High risk of automated rejection by keyword filters.' };
    return { grade: 'D', label: 'Critical Gap', desc: 'Significant mismatch with job requirements.' };
  };

  const gradeInfo = getScoreGrade(overallScore);

  // SVG Radial properties
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallScore / 100) * circumference;

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-2xl relative overflow-hidden">
      {/* Background ambient glow */}
      <div className={`absolute -right-20 -top-20 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-20 ${
        overallScore >= 80 ? 'bg-emerald-500' : overallScore >= 60 ? 'bg-amber-500' : 'bg-rose-500'
      }`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Main Gauge */}
        <div className="lg:col-span-4 flex items-center gap-6 border-b lg:border-b-0 lg:border-r border-slate-800 pb-6 lg:pb-0 lg:pr-6">
          <div className="relative flex-shrink-0 w-28 h-28 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-slate-800 fill-none"
                strokeWidth="8"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className={`fill-none transition-all duration-1000 ease-out ${
                  overallScore >= 80 ? 'stroke-emerald-400' : overallScore >= 60 ? 'stroke-amber-400' : 'stroke-rose-400'
                }`}
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-extrabold tracking-tight text-white font-mono">
                {overallScore}%
              </span>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                ATS Score
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded text-xs font-bold font-mono border ${getScoreColor(overallScore)}`}>
                Grade {gradeInfo.grade}
              </span>
              <span className="text-xs font-semibold text-slate-200">
                {gradeInfo.label}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {gradeInfo.desc}
            </p>
          </div>
        </div>

        {/* Sub-Score Pillars */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
          {/* Hard Skills */}
          <div className="glass-card rounded-xl p-3 border border-slate-800/80 flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 mb-1.5">
              <span className="text-[11px] font-medium">Hard Skills</span>
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div>
              <div className="text-lg font-bold font-mono text-white">
                {breakdown?.hardSkills || 0}%
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${breakdown?.hardSkills || 0}%` }}
                />
              </div>
            </div>
          </div>

          {/* Soft Skills */}
          <div className="glass-card rounded-xl p-3 border border-slate-800/80 flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 mb-1.5">
              <span className="text-[11px] font-medium">Soft Skills</span>
              <Award className="w-3.5 h-3.5 text-teal-400" />
            </div>
            <div>
              <div className="text-lg font-bold font-mono text-white">
                {breakdown?.softSkills || 0}%
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div 
                  className="bg-teal-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${breakdown?.softSkills || 0}%` }}
                />
              </div>
            </div>
          </div>

          {/* Experience Alignment */}
          <div className="glass-card rounded-xl p-3 border border-slate-800/80 flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 mb-1.5">
              <span className="text-[11px] font-medium">Experience</span>
              <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
            </div>
            <div>
              <div className="text-lg font-bold font-mono text-white">
                {breakdown?.experience || 0}%
              </div>
              <div className="text-[10px] text-slate-400 mt-1 truncate">
                {experienceDetails?.resumeYearsFound || 1}y / {experienceDetails?.jdYearsRequired || 1}y req
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="glass-card rounded-xl p-3 border border-slate-800/80 flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 mb-1.5">
              <span className="text-[11px] font-medium">Education</span>
              <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <div>
              <div className="text-lg font-bold font-mono text-white">
                {breakdown?.education || 0}%
              </div>
              <div className="text-[10px] text-slate-400 mt-1 truncate">
                {educationDetails?.meetsRequirement ? 'Criteria Met' : 'Check Degree'}
              </div>
            </div>
          </div>

          {/* ATS Health & Formatting */}
          <div className="glass-card rounded-xl p-3 border border-slate-800/80 flex flex-col justify-between col-span-2 sm:col-span-1">
            <div className="flex items-center justify-between text-slate-400 mb-1.5">
              <span className="text-[11px] font-medium">ATS Format</span>
              <FileCheck className="w-3.5 h-3.5 text-sky-400" />
            </div>
            <div>
              <div className="text-lg font-bold font-mono text-white">
                {breakdown?.formatting || 0}%
              </div>
              <div className="text-[10px] text-slate-400 mt-1 truncate">
                {formattingAudit?.healthScore >= 80 ? 'Clean Layout' : 'Warnings'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
