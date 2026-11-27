import React from 'react';
import { 
  Sparkles, 
  FileText, 
  Download, 
  History, 
  Mail, 
  RefreshCw, 
  Laptop, 
  CheckCircle2, 
  Layers,
  ChevronDown
} from 'lucide-react';

export default function Header({ 
  onLoadSample, 
  onReset, 
  onExport, 
  onOpenCoverLetter, 
  onOpenTracker,
  activeSample,
  overallScore,
  savedCount
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-4 lg:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Sparkles className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
                  Resume Matcher <span className="text-emerald-400 font-extrabold">Pro</span>
                </h1>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                  <Laptop className="w-3 h-3" /> Desktop
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Privacy-first ATS reverse engineering & real-time optimization
              </p>
            </div>
          </div>

          {/* Quick Score Badge on Mobile */}
          {overallScore > 0 && (
            <div className="md:hidden flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-400">Match:</span>
              <span className={`text-sm font-bold ${
                overallScore >= 80 ? 'text-emerald-400' : overallScore >= 60 ? 'text-amber-400' : 'text-rose-400'
              }`}>
                {overallScore}%
              </span>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center flex-wrap gap-2 w-full md:w-auto justify-end">
          {/* Preset Demos */}
          <div className="flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 rounded-lg p-1">
            <span className="text-xs text-slate-400 px-2 font-medium hidden sm:inline">Demos:</span>
            <button
              onClick={() => onLoadSample('softwareEngineer')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all ${
                activeSample === 'softwareEngineer'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              Full Stack Dev
            </button>
            <button
              onClick={() => onLoadSample('devOpsEngineer')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all ${
                activeSample === 'devOpsEngineer'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              Cloud DevOps
            </button>
          </div>

          {/* Cover Letter Button */}
          <button
            onClick={onOpenCoverLetter}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/70 text-slate-200 transition-all shadow-sm"
          >
            <Mail className="w-3.5 h-3.5 text-teal-400" />
            <span>Cover Letter</span>
          </button>

          {/* Job Applications Tracker Button */}
          <button
            onClick={onOpenTracker}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/70 text-slate-200 transition-all shadow-sm relative"
          >
            <History className="w-3.5 h-3.5 text-indigo-400" />
            <span>Tracker</span>
            {savedCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-indigo-500 text-[10px] text-white flex items-center justify-center font-bold">
                {savedCount}
              </span>
            )}
          </button>

          {/* Export Dropdown / Action */}
          <div className="relative group">
            <button
              onClick={() => onExport('txt')}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md shadow-emerald-900/30"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export ATS Resume</span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>
            <div className="absolute right-0 mt-1 w-44 rounded-lg bg-slate-900 border border-slate-800 shadow-xl py-1 hidden group-hover:block z-50">
              <button
                onClick={() => onExport('txt')}
                className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 flex items-center justify-between"
              >
                <span>Plain Text (.txt)</span>
                <span className="text-[10px] text-emerald-400 font-mono">Max ATS</span>
              </button>
              <button
                onClick={() => onExport('md')}
                className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 flex items-center justify-between"
              >
                <span>Markdown (.md)</span>
                <span className="text-[10px] text-slate-400 font-mono">Formatted</span>
              </button>
              <button
                onClick={() => window.print()}
                className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 flex items-center justify-between"
              >
                <span>Print / Save PDF</span>
                <span className="text-[10px] text-indigo-400 font-mono">Print</span>
              </button>
            </div>
          </div>

          {/* Reset */}
          <button
            onClick={onReset}
            title="Reset fields"
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-900 rounded-lg transition-all"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
