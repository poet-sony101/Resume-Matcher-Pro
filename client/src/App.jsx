import React, { useState, useEffect, useRef, useCallback } from 'react';
import Header from './components/Header.jsx';
import ScoreOverview from './components/ScoreOverview.jsx';
import ResumeEditor from './components/ResumeEditor.jsx';
import JobDescriptionEditor from './components/JobDescriptionEditor.jsx';
import KeywordGap from './components/KeywordGap.jsx';
import AtsHealthAudit from './components/AtsHealthAudit.jsx';
import BulletEnhancer from './components/BulletEnhancer.jsx';
import CoverLetterModal from './components/CoverLetterModal.jsx';
import JobTracker from './components/JobTracker.jsx';
import { Sparkles, FileText, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

export default function App() {
  const [resumeText, setResumeText] = useState('');
  const [jobDescriptionText, setJobDescriptionText] = useState('');
  const [targetCompany, setTargetCompany] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [uploadFileName, setUploadFileName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [contactInfo, setContactInfo] = useState({});
  const [activeSample, setActiveSample] = useState(null);

  // Match Calculation Results
  const [matchData, setMatchData] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Modals & Panels
  const [activeTab, setActiveTab] = useState('keywords'); // 'keywords' | 'health'
  const [bulletSkill, setBulletSkill] = useState(null);
  const [isCoverLetterOpen, setIsCoverLetterOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(0);

  // Update saved count on load
  useEffect(() => {
    try {
      const stored = localStorage.getItem('rm_saved_applications');
      if (stored) {
        const parsed = JSON.parse(stored);
        setSavedCount(parsed.length);
      }
    } catch (e) {
      console.error(e);
    }
  }, [isTrackerOpen]);

  // Load Initial Sample Data on First Run so the user sees immediate value!
  useEffect(() => {
    loadSample('softwareEngineer');
  }, []);

  const loadSample = async (presetKey) => {
    try {
      const res = await fetch('/api/sample-data');
      const data = await res.json();
      if (data && data[presetKey]) {
        const item = data[presetKey];
        setResumeText(item.sampleResume);
        setJobDescriptionText(item.jobDescription);
        setUploadFileName(`demo-${presetKey}.txt`);
        setActiveSample(presetKey);

        if (presetKey === 'softwareEngineer') {
          setTargetCompany('Apex Technologies');
          setTargetRole('Senior Full Stack Engineer');
        } else {
          setTargetCompany('CloudGrid Infrastructure');
          setTargetRole('Lead DevOps Engineer');
        }
      }
    } catch (err) {
      console.error('Failed to load sample data:', err);
    }
  };

  // Debounced ATS match recalculation
  useEffect(() => {
    if (!resumeText.trim() || !jobDescriptionText.trim()) {
      setMatchData(null);
      return;
    }

    const timer = setTimeout(async () => {
      setIsCalculating(true);
      try {
        const res = await fetch('/api/match', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            resumeText,
            jobDescriptionText
          })
        });
        const result = await res.json();
        setMatchData(result);
        if (result.formattingAudit?.contact) {
          setContactInfo(result.formattingAudit.contact);
        }
      } catch (err) {
        console.error('Match calculation error:', err);
      } finally {
        setIsCalculating(false);
      }
    }, 350); // 350ms smooth debounce

    return () => clearTimeout(timer);
  }, [resumeText, jobDescriptionText]);

  // Handle File Upload (PDF, DOCX, TXT)
  const handleFileUpload = async (file) => {
    if (!file) return;
    setIsUploading(true);
    setUploadFileName(file.name);

    const formData = new FormData();
    formData.append('resumeFile', file);

    try {
      const res = await fetch('/api/parse-resume', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();

      if (data.text) {
        setResumeText(data.text);
        if (data.contactInfo) setContactInfo(data.contactInfo);
        setActiveSample(null);
      }
    } catch (err) {
      console.error('File parsing failed:', err);
      alert('Failed to parse file: ' + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  // Insert a missing keyword into the resume's skills section
  const handleInsertKeyword = (skill) => {
    if (!skill) return;

    // Check if there is a SKILLS section
    const skillsRegex = /(skills|technical skills|core competencies)[:\n]/i;
    if (skillsRegex.test(resumeText)) {
      const updated = resumeText.replace(skillsRegex, (match) => `${match} ${skill}, `);
      setResumeText(updated);
    } else {
      // Append to top or bottom
      setResumeText(prev => `${prev}\n\nCORE SKILLS: ${skill}`);
    }
  };

  // Insert an XYZ bullet point into the resume
  const handleInsertBullet = (bulletLine) => {
    if (!bulletLine) return;

    // Find experience section or append
    const expRegex = /(work experience|professional experience|experience)[\s\S]*?(?=\n\s*[A-Z\s]{4,}|\Z)/i;
    const match = resumeText.match(expRegex);

    if (match) {
      // Insert right after the first job bullet
      const lines = resumeText.split('\n');
      const insertIdx = lines.findIndex(l => l.trim().startsWith('-') || l.trim().startsWith('•'));
      if (insertIdx !== -1) {
        lines.splice(insertIdx + 1, 0, bulletLine);
        setResumeText(lines.join('\n'));
        return;
      }
    }

    setResumeText(prev => `${prev}\n${bulletLine}`);
  };

  // Paste from clipboard helper
  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setJobDescriptionText(text);
    } catch (e) {
      console.error('Clipboard access denied:', e);
    }
  };

  // Export Resume File
  const handleExport = (format) => {
    if (!resumeText) return;

    if (format === 'txt' || format === 'md') {
      const mime = format === 'txt' ? 'text/plain;charset=utf-8' : 'text/markdown;charset=utf-8';
      const ext = format === 'txt' ? 'txt' : 'md';
      const blob = new Blob([resumeText], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Tailored_Resume_${(targetRole || 'ATS').replace(/\s+/g, '_')}.${ext}`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleReset = () => {
    if (confirm('Clear both resume and job description?')) {
      setResumeText('');
      setJobDescriptionText('');
      setTargetCompany('');
      setTargetRole('');
      setUploadFileName('');
      setMatchData(null);
      setActiveSample(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Navbar Header */}
      <Header
        onLoadSample={loadSample}
        onReset={handleReset}
        onExport={handleExport}
        onOpenCoverLetter={() => setIsCoverLetterOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        activeSample={activeSample}
        overallScore={matchData?.overallScore || 0}
        savedCount={savedCount}
      />

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 space-y-6">
        {/* Top Score & Metrics Dashboard */}
        {matchData && (
          <ScoreOverview matchData={matchData} />
        )}

        {/* Dual Split Editors: Left (Resume) | Right (Job Description) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[500px]">
          {/* Left: Resume */}
          <ResumeEditor
            resumeText={resumeText}
            onChangeResumeText={setResumeText}
            onFileUpload={handleFileUpload}
            contactInfo={contactInfo}
            isUploading={isUploading}
            uploadFileName={uploadFileName}
          />

          {/* Right: Job Description */}
          <JobDescriptionEditor
            jobDescriptionText={jobDescriptionText}
            onChangeJdText={setJobDescriptionText}
            targetCompany={targetCompany}
            onChangeCompany={setTargetCompany}
            targetRole={targetRole}
            onChangeRole={setTargetRole}
            onPasteFromClipboard={handlePasteClipboard}
          />
        </div>

        {/* Analytics Tabs: Keywords vs Health */}
        {matchData && (
          <div className="space-y-4 pt-2">
            {/* Tab switch header */}
            <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
              <button
                onClick={() => setActiveTab('keywords')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'keywords'
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Keyword Gap & Taxonomy ({matchData.matchedKeywords.length + matchData.missingCritical.length + matchData.missingBonus.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('health')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'health'
                    ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                <span>ATS Formatting & Health Audit</span>
              </button>
            </div>

            {/* Active Tab Component */}
            {activeTab === 'keywords' ? (
              <KeywordGap
                matchedKeywords={matchData.matchedKeywords}
                missingCritical={matchData.missingCritical}
                missingBonus={matchData.missingBonus}
                onSelectSkillForBullet={(skill) => setBulletSkill(skill)}
                onInsertKeywordToResume={handleInsertKeyword}
              />
            ) : (
              <AtsHealthAudit
                formattingAudit={matchData.formattingAudit}
              />
            )}
          </div>
        )}
      </main>

      {/* Bullet Enhancer Modal */}
      {bulletSkill && (
        <BulletEnhancer
          skill={bulletSkill}
          onClose={() => setBulletSkill(null)}
          onInsertBullet={handleInsertBullet}
        />
      )}

      {/* Cover Letter Modal */}
      <CoverLetterModal
        isOpen={isCoverLetterOpen}
        onClose={() => setIsCoverLetterOpen(false)}
        resumeText={resumeText}
        jobDescriptionText={jobDescriptionText}
        targetCompany={targetCompany}
        targetRole={targetRole}
      />

      {/* Job Tracker Modal */}
      <JobTracker
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
        currentScore={matchData?.overallScore || 0}
        currentCompany={targetCompany}
        currentRole={targetRole}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Local Offline ATS Engine Online</span>
          </div>
          <p>
            Resume Matcher Pro Desktop • 100% Client & Local Processing • No data leaves your machine
          </p>
        </div>
      </footer>
    </div>
  );
}
