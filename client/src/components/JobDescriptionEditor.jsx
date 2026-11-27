import React from 'react';
import { Briefcase, Building, Clipboard, Trash2, Search } from 'lucide-react';

export default function JobDescriptionEditor({
  jobDescriptionText,
  onChangeJdText,
  targetCompany,
  onChangeCompany,
  targetRole,
  onChangeRole,
  onPasteFromClipboard
}) {
  const wordCount = jobDescriptionText.trim() ? jobDescriptionText.trim().split(/\s+/).length : 0;

  return (
    <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-teal-400" />
          <h2 className="text-sm font-bold text-white tracking-wide">
            Target Job Description
          </h2>
        </div>

        <div className="text-xs text-slate-400 font-mono">
          <span>{wordCount} words</span>
        </div>
      </div>

      {/* Company & Role inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
        <div className="relative">
          <Building className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={targetCompany}
            onChange={(e) => onChangeCompany(e.target.value)}
            placeholder="Target Company (e.g. Google, Stripe)"
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 font-sans"
          />
        </div>
        <div className="relative">
          <Briefcase className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={targetRole}
            onChange={(e) => onChangeRole(e.target.value)}
            placeholder="Target Job Title (e.g. Senior Software Engineer)"
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 font-sans"
          />
        </div>
      </div>

      {/* Job Description Textarea */}
      <div className="flex-1 relative min-h-[360px] flex flex-col">
        <textarea
          value={jobDescriptionText}
          onChange={(e) => onChangeJdText(e.target.value)}
          placeholder="Paste the target Job Description here (Requirements, Responsibilities, Tech Stack)..."
          className="flex-1 w-full p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-200 font-sans leading-relaxed focus:outline-none focus:border-teal-500/80 resize-none transition-all placeholder:text-slate-600"
          spellCheck={false}
        />
      </div>

      {/* Helper Footer */}
      <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
        <button
          onClick={onPasteFromClipboard}
          className="flex items-center gap-1 hover:text-teal-400 transition-colors"
        >
          <Clipboard className="w-3 h-3" />
          <span>Paste from Clipboard</span>
        </button>

        <button
          onClick={() => onChangeJdText('')}
          className="hover:text-rose-400 transition-colors"
          title="Clear text"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
