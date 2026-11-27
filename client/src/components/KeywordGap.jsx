import React, { useState } from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  PlusCircle, 
  Sparkles, 
  Search, 
  Filter, 
  HelpCircle,
  Copy,
  Check
} from 'lucide-react';

export default function KeywordGap({ 
  matchedKeywords = [], 
  missingCritical = [], 
  missingBonus = [],
  onSelectSkillForBullet,
  onInsertKeywordToResume
}) {
  const [filterTab, setFilterTab] = useState('all'); // 'all', 'missingCritical', 'missingBonus', 'matched'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copiedSkill, setCopiedSkill] = useState(null);

  // Combine and process list
  const allKeywords = [
    ...missingCritical.map(k => ({ ...k, status: 'missingCritical', statusLabel: 'Missing Critical' })),
    ...missingBonus.map(k => ({ ...k, status: 'missingBonus', statusLabel: 'Missing Bonus' })),
    ...matchedKeywords.map(k => ({ ...k, status: 'matched', statusLabel: 'Matched' }))
  ];

  // Categories list
  const categories = ['all', ...new Set(allKeywords.map(k => k.category))].filter(Boolean);

  // Filtered keywords
  const filteredKeywords = allKeywords.filter(k => {
    // Tab filter
    if (filterTab === 'missingCritical' && k.status !== 'missingCritical') return false;
    if (filterTab === 'missingBonus' && k.status !== 'missingBonus') return false;
    if (filterTab === 'matched' && k.status !== 'matched') return false;
    if (filterTab === 'missing' && k.status === 'matched') return false;

    // Category filter
    if (selectedCategory !== 'all' && k.category !== selectedCategory) return false;

    // Search query
    if (searchQuery.trim()) {
      return k.skill.toLowerCase().includes(searchQuery.toLowerCase().trim());
    }

    return true;
  });

  const handleCopy = (skillName) => {
    navigator.clipboard.writeText(skillName);
    setCopiedSkill(skillName);
    setTimeout(() => setCopiedSkill(null), 1500);
  };

  const formatCategory = (cat) => {
    if (!cat) return 'General';
    return cat.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col h-full">
      {/* Header and Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <span>ATS Keyword Gap Analysis</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono">
              {allKeywords.length} terms in JD
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Applicant Tracking Systems match exact terms from the Job Description. Add missing critical skills to raise your score.
          </p>
        </div>

        {/* Tab Pills */}
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 self-start md:self-auto overflow-x-auto max-w-full">
          <button
            onClick={() => setFilterTab('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              filterTab === 'all'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All ({allKeywords.length})
          </button>
          <button
            onClick={() => setFilterTab('missingCritical')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
              filterTab === 'missingCritical'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                : 'text-rose-400/80 hover:text-rose-300'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
            <span>Missing Critical ({missingCritical.length})</span>
          </button>
          <button
            onClick={() => setFilterTab('missingBonus')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
              filterTab === 'missingBonus'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-amber-400/80 hover:text-amber-300'
            }`}
          >
            <span>Missing Bonus ({missingBonus.length})</span>
          </button>
          <button
            onClick={() => setFilterTab('matched')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
              filterTab === 'matched'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'text-emerald-400/80 hover:text-emerald-300'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Matched ({matchedKeywords.length})</span>
          </button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search keyword..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {categories.length > 2 && (
          <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 sm:pb-0">
            <span className="text-[11px] text-slate-400 font-medium">Category:</span>
            {categories.slice(0, 6).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2 py-1 text-[11px] rounded-md transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-300'
                }`}
              >
                {formatCategory(cat)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Keywords Grid / Chips */}
      <div className="flex-1 overflow-y-auto max-h-[380px] pr-1">
        {filteredKeywords.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            No keywords found matching this filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {filteredKeywords.map((item, idx) => {
              const isMatched = item.status === 'matched';
              const isCritical = item.status === 'missingCritical';

              return (
                <div
                  key={`${item.skill}-${idx}`}
                  className={`p-3 rounded-xl border transition-all flex flex-col justify-between ${
                    isMatched
                      ? 'bg-emerald-950/20 border-emerald-500/20 hover:border-emerald-500/40'
                      : isCritical
                      ? 'bg-rose-950/20 border-rose-500/25 hover:border-rose-500/50'
                      : 'bg-amber-950/20 border-amber-500/20 hover:border-amber-500/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        {isMatched ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                        ) : isCritical ? (
                          <AlertCircle className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                        ) : (
                          <HelpCircle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                        )}
                        <span className="text-xs font-bold text-white tracking-wide">
                          {item.skill}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-0.5 ml-5">
                        {formatCategory(item.category)}
                      </span>
                    </div>

                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      isMatched
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : isCritical
                        ? 'bg-rose-500/10 text-rose-400'
                        : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      JD: {item.jdMentions}x
                    </span>
                  </div>

                  {/* Actions for Missing Keywords */}
                  {!isMatched && (
                    <div className="mt-3 pt-2.5 border-t border-slate-800/60 flex items-center justify-between gap-2">
                      <button
                        onClick={() => onSelectSkillForBullet(item.skill)}
                        className="flex items-center gap-1 text-[11px] text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                        title="Generate STAR / XYZ formula bullet point for this skill"
                      >
                        <Sparkles className="w-3 h-3 text-emerald-400" />
                        <span>Tailor Bullet</span>
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onInsertKeywordToResume(item.skill)}
                          className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
                          title="Insert directly into resume skills section"
                        >
                          <PlusCircle className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleCopy(item.skill)}
                          className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
                          title="Copy keyword"
                        >
                          {copiedSkill === item.skill ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {isMatched && (
                    <div className="mt-2 text-[10px] text-emerald-400/80 font-mono ml-5">
                      Matched in resume ({item.resumeMentions}x)
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
