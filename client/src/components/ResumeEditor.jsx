import React, { useRef, useState } from 'react';
import { 
  UploadCloud, 
  FileText, 
  FileUp, 
  Sparkles, 
  CheckCircle, 
  AlertCircle,
  Copy,
  Trash2,
  FileCheck
} from 'lucide-react';

export default function ResumeEditor({
  resumeText,
  onChangeResumeText,
  onFileUpload,
  contactInfo = {},
  isUploading = false,
  uploadFileName = ''
}) {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  const wordCount = resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0;
  const lineCount = resumeText ? resumeText.split('\n').length : 0;

  return (
    <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-emerald-400" />
          <h2 className="text-sm font-bold text-white tracking-wide">
            Your Resume (Editable)
          </h2>
        </div>

        {/* Word and line count */}
        <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
          <span>{wordCount} words</span>
          <span>•</span>
          <span>{lineCount} lines</span>
        </div>
      </div>

      {/* Drag & Drop Upload Strip */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`mb-3 p-3 rounded-xl border border-dashed cursor-pointer transition-all flex items-center justify-between gap-3 ${
          isDragOver
            ? 'border-emerald-400 bg-emerald-500/10'
            : uploadFileName
            ? 'border-emerald-500/40 bg-slate-900/80 hover:border-emerald-500/60'
            : 'border-slate-700/80 bg-slate-900/40 hover:border-slate-600 hover:bg-slate-900/80'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.docx,.txt"
          className="hidden"
        />

        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0">
            <UploadCloud className="w-4 h-4" />
          </div>
          <div className="truncate">
            <p className="text-xs font-semibold text-slate-200 truncate">
              {isUploading
                ? 'Parsing document...'
                : uploadFileName
                ? `Loaded: ${uploadFileName}`
                : 'Drop PDF, DOCX, or click to upload'}
            </p>
            <p className="text-[10px] text-slate-400">
              Extracts text, contact info, and formatting metrics locally
            </p>
          </div>
        </div>

        <button
          type="button"
          className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors flex-shrink-0"
        >
          Browse
        </button>
      </div>

      {/* Contact Quick Check Strip */}
      {(contactInfo?.email || contactInfo?.phone || contactInfo?.linkedin) && (
        <div className="mb-2 flex items-center gap-2 flex-wrap text-[11px]">
          {contactInfo.email && (
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 truncate max-w-[170px]">
              {contactInfo.email}
            </span>
          )}
          {contactInfo.phone && (
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {contactInfo.phone}
            </span>
          )}
          {contactInfo.linkedin && (
            <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              LinkedIn Found
            </span>
          )}
        </div>
      )}

      {/* Live Textarea Editor */}
      <div className="flex-1 relative min-h-[360px] flex flex-col">
        <textarea
          value={resumeText}
          onChange={(e) => onChangeResumeText(e.target.value)}
          placeholder="Paste or edit your resume text here... ATS match updates in real-time as you tweak keywords and bullets!"
          className="flex-1 w-full p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-200 font-mono leading-relaxed focus:outline-none focus:border-emerald-500/80 resize-none transition-all placeholder:text-slate-600"
          spellCheck={false}
        />
      </div>

      {/* Helper Footer */}
      <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1">
          <FileCheck className="w-3.5 h-3.5 text-emerald-500" />
          Real-time debounced ATS recalculation active
        </span>
        <button
          onClick={() => onChangeResumeText('')}
          className="hover:text-rose-400 transition-colors"
          title="Clear text"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
