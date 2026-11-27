import React, { useState, useEffect } from 'react';
import { History, Trash2, ExternalLink, X, Plus, Calendar, Award } from 'lucide-react';

export default function JobTracker({ 
  isOpen, 
  onClose, 
  currentScore = 0,
  currentCompany = '',
  currentRole = '',
  onLoadSavedJob
}) {
  if (!isOpen) return null;

  const [savedJobs, setSavedJobs] = useState([]);
  const [newCompany, setNewCompany] = useState(currentCompany || '');
  const [newRole, setNewRole] = useState(currentRole || '');
  const [newStatus, setNewStatus] = useState('Drafting');

  // Load from LocalStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('rm_saved_applications');
      if (stored) {
        setSavedJobs(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const saveToStorage = (jobs) => {
    setSavedJobs(jobs);
    localStorage.setItem('rm_saved_applications', JSON.stringify(jobs));
  };

  const handleSaveCurrent = () => {
    if (!newCompany.trim() || !newRole.trim()) return;

    const newJob = {
      id: Date.now().toString(),
      company: newCompany.trim(),
      role: newRole.trim(),
      score: currentScore,
      status: newStatus,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    const updated = [newJob, ...savedJobs];
    saveToStorage(updated);
    setNewCompany('');
    setNewRole('');
  };

  const handleDelete = (id) => {
    const updated = savedJobs.filter(j => j.id !== id);
    saveToStorage(updated);
  };

  const handleUpdateStatus = (id, nextStatus) => {
    const updated = savedJobs.map(j => j.id === id ? { ...j, status: nextStatus } : j);
    saveToStorage(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="glass-panel w-full max-w-2xl rounded-2xl border border-slate-700 p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[85vh]">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              Application & ATS Score Tracker
            </h3>
            <p className="text-xs text-slate-400">
              Track tailored resume variations and application stages locally on your desktop.
            </p>
          </div>
        </div>

        {/* Save Current Session Form */}
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 mb-5">
          <span className="text-[11px] font-semibold text-slate-300 block mb-2">
            Save Current Job & Match Score ({currentScore}%):
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2">
            <input
              type="text"
              placeholder="Company name..."
              value={newCompany}
              onChange={(e) => setNewCompany(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <input
              type="text"
              placeholder="Job title..."
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="px-2 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="Drafting">Drafting</option>
              <option value="Applied">Applied</option>
              <option value="Interviewing">Interviewing</option>
              <option value="Offer Received">Offer Received</option>
            </select>
          </div>
          <button
            onClick={handleSaveCurrent}
            className="w-full py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-900/20"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Save to Local Tracker</span>
          </button>
        </div>

        {/* List of Saved Applications */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {savedJobs.length === 0 ? (
            <div className="text-center py-10 text-slate-500 text-xs">
              No saved applications yet. Save your tailored jobs above to track them!
            </div>
          ) : (
            savedJobs.map(job => (
              <div
                key={job.id}
                className="p-3 rounded-xl border border-slate-800 bg-slate-900/60 flex items-center justify-between gap-3 hover:border-slate-700 transition-all"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{job.company}</span>
                    <span className="text-xs text-slate-400">• {job.role}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {job.date}
                    </span>
                    <span className="font-mono text-emerald-400 font-semibold">
                      Match: {job.score}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={job.status}
                    onChange={(e) => handleUpdateStatus(job.id, e.target.value)}
                    className="text-[11px] px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300 focus:outline-none"
                  >
                    <option value="Drafting">Drafting</option>
                    <option value="Applied">Applied</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Offer Received">Offer</option>
                    <option value="Archived">Archived</option>
                  </select>

                  <button
                    onClick={() => handleDelete(job.id)}
                    className="p-1 text-slate-500 hover:text-rose-400 hover:bg-slate-800 rounded transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
