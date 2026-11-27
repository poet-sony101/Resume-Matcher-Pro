import React, { useState, useEffect } from 'react';
import { Sparkles, Copy, Check, Plus, X, ArrowRight, Wand2 } from 'lucide-react';

export default function BulletEnhancer({ 
  skill, 
  onClose, 
  onInsertBullet 
}) {
  const [bullets, setBullets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [activeSkill, setActiveSkill] = useState(skill || 'Docker');

  const fetchBullets = async (targetSkill) => {
    if (!targetSkill) return;
    setLoading(true);
    try {
      const res = await fetch('/api/generate-bullets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skill: targetSkill, role: 'Software Engineer' })
      });
      const data = await res.json();
      setBullets(data.bullets || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (skill) {
      setActiveSkill(skill);
      fetchBullets(skill);
    }
  }, [skill]);

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="glass-panel w-full max-w-2xl rounded-2xl border border-slate-700 p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Wand2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span>Google XYZ Bullet Point Generator</span>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Formula: Accomplished [X] by [Y] with [Z]
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Transform missing skill <span className="text-emerald-400 font-semibold font-mono">"{activeSkill}"</span> into high-impact, quantifiable resume achievements.
            </p>
          </div>
        </div>

        {/* Skill switcher input */}
        <div className="flex items-center gap-2 mb-5">
          <input
            type="text"
            value={activeSkill}
            onChange={(e) => setActiveSkill(e.target.value)}
            placeholder="Enter target skill or tool..."
            className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
          <button
            onClick={() => fetchBullets(activeSkill)}
            disabled={loading}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 transition-all disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{loading ? 'Generating...' : 'Regenerate'}</span>
          </button>
        </div>

        {/* Bullets List */}
        <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
          {bullets.map((b, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-emerald-400 font-mono">
                  {b.style}
                </span>
                <span className="text-[10px] text-slate-500">Bullet Option {idx + 1}</span>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed font-sans mb-3">
                • {b.bullet}
              </p>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800/60">
                <button
                  onClick={() => handleCopy(`• ${b.bullet}`, idx)}
                  className="flex items-center gap-1 text-xs text-slate-300 hover:text-white px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 transition-all"
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    onInsertBullet(`• ${b.bullet}`);
                    onClose();
                  }}
                  className="flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-emerald-200 px-3 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Insert into Resume</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
