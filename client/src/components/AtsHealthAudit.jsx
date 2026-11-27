import React from 'react';
import { 
  FileCheck2, 
  Mail, 
  Phone, 
  Globe, 
  Code2,
  AlertTriangle, 
  CheckCircle2, 
  Zap, 
  BarChart3,
  HelpCircle
} from 'lucide-react';

export default function AtsHealthAudit({ formattingAudit }) {
  if (!formattingAudit) return null;

  const {
    healthScore,
    wordCount,
    bulletCount,
    contact = {},
    foundStrongVerbs = [],
    foundWeakWords = [],
    issues = [],
    praises = []
  } = formattingAudit;

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-sky-400" />
            <span>ATS Layout & Formatting Health Check</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Automated compliance check for machine readability, contact completeness, and impact strength.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Readability Score:</span>
          <span className={`text-base font-extrabold font-mono ${
            healthScore >= 80 ? 'text-emerald-400' : healthScore >= 60 ? 'text-amber-400' : 'text-rose-400'
          }`}>
            {healthScore}/100
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Contact Info Detection */}
        <div className="glass-card rounded-xl p-4 border border-slate-800">
          <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
            Contact Details
          </h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Mail className="w-3.5 h-3.5" /> Email
              </span>
              {contact.email ? (
                <span className="text-emerald-400 flex items-center gap-1 font-mono text-[11px] truncate max-w-[130px]" title={contact.email}>
                  <CheckCircle2 className="w-3 h-3 flex-shrink-0" /> {contact.email}
                </span>
              ) : (
                <span className="text-rose-400 flex items-center gap-1 text-[11px]">
                  <AlertTriangle className="w-3 h-3" /> Missing
                </span>
              )}
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Phone className="w-3.5 h-3.5" /> Phone
              </span>
              {contact.phone ? (
                <span className="text-emerald-400 flex items-center gap-1 font-mono text-[11px]">
                  <CheckCircle2 className="w-3 h-3" /> {contact.phone}
                </span>
              ) : (
                <span className="text-rose-400 flex items-center gap-1 text-[11px]">
                  <AlertTriangle className="w-3 h-3" /> Missing
                </span>
              )}
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Globe className="w-3.5 h-3.5" /> LinkedIn
              </span>
              {contact.linkedin ? (
                <span className="text-emerald-400 flex items-center gap-1 text-[11px]">
                  <CheckCircle2 className="w-3 h-3" /> Detected
                </span>
              ) : (
                <span className="text-amber-400 flex items-center gap-1 text-[11px]">
                  <HelpCircle className="w-3 h-3" /> Optional
                </span>
              )}
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Code2 className="w-3.5 h-3.5" /> GitHub
              </span>
              {contact.github ? (
                <span className="text-emerald-400 flex items-center gap-1 text-[11px]">
                  <CheckCircle2 className="w-3 h-3" /> Detected
                </span>
              ) : (
                <span className="text-slate-500 text-[11px]">
                  Not Found
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Word Count & Bullet Density */}
        <div className="glass-card rounded-xl p-4 border border-slate-800">
          <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
            Structure & Density
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-400">Total Word Count</span>
                <span className="font-mono text-white font-semibold">{wordCount} words</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${
                    wordCount >= 400 && wordCount <= 950 ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${Math.min((wordCount / 1000) * 100, 100)}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-400 mt-0.5 block">
                Target: 450 - 900 words (1 - 2 pages)
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-400">Bulleted Achievements</span>
                <span className="font-mono text-white font-semibold">{bulletCount} bullets</span>
              </div>
              <span className="text-[10px] text-slate-400 block">
                Target: 8 - 18 strong quantifiable bullet points
              </span>
            </div>
          </div>
        </div>

        {/* Action Verbs & Clichés */}
        <div className="glass-card rounded-xl p-4 border border-slate-800">
          <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
            Impact Verbs & Buzzwords
          </h3>
          <div className="space-y-2">
            <div>
              <span className="text-xs text-slate-400 block mb-1">
                Strong Action Verbs ({foundStrongVerbs.length}):
              </span>
              <div className="flex flex-wrap gap-1">
                {foundStrongVerbs.slice(0, 5).map(verb => (
                  <span key={verb} className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 text-[10px] font-mono border border-emerald-500/20">
                    {verb}
                  </span>
                ))}
                {foundStrongVerbs.length === 0 && (
                  <span className="text-[11px] text-rose-400">None detected</span>
                )}
              </div>
            </div>

            {foundWeakWords.length > 0 && (
              <div className="pt-2 border-t border-slate-800">
                <span className="text-[11px] text-amber-400 block mb-1">
                  Passive clichés detected:
                </span>
                <div className="flex flex-wrap gap-1">
                  {foundWeakWords.map(w => (
                    <span key={w} className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 text-[10px] font-mono border border-amber-500/20">
                      "{w}"
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Actionable Recommendations List */}
      <div className="flex-1 overflow-y-auto max-h-[220px]">
        <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
          Diagnostic Insights & Warnings
        </h3>
        <div className="space-y-2">
          {issues.map((issue, idx) => (
            <div 
              key={idx}
              className={`p-2.5 rounded-lg border text-xs flex items-start gap-2.5 ${
                issue.type === 'danger'
                  ? 'bg-rose-950/20 border-rose-500/30 text-rose-200'
                  : issue.type === 'warning'
                  ? 'bg-amber-950/20 border-amber-500/30 text-amber-200'
                  : 'bg-sky-950/20 border-sky-500/30 text-sky-200'
              }`}
            >
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold uppercase text-[10px] tracking-wider block opacity-80">
                  {issue.category}
                </span>
                <span>{issue.message}</span>
              </div>
            </div>
          ))}

          {praises.map((praise, idx) => (
            <div 
              key={`praise-${idx}`}
              className="p-2.5 rounded-lg border border-emerald-500/20 bg-emerald-950/10 text-emerald-200 text-xs flex items-center gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{praise}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
