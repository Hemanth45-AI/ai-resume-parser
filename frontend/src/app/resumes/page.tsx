'use client';

import { useState } from 'react';
import { FileUploadDropzone } from '@/components/ui/FileUploadDropzone';
import { CheckCircle, AlertCircle, TrendingUp, Briefcase, GraduationCap, Code } from 'lucide-react';
import { useCandidates } from '@/context/CandidateContext';

export default function ResumesPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [parsedData, setParsedData] = useState<any>(null);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const { addCandidate } = useCandidates();

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setErrorMsg(null);
  };

  const handleParse = async () => {
    if (!file) return;
    setIsUploading(true);
    setErrorMsg(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/parse-resume', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        const parsed = data.parsed_data;
        setParsedData(parsed);

        // Calculate a score average from confidence scores or default to 85
        let score = 85;
        if (parsed.confidence_scores) {
          const scores = Object.values(parsed.confidence_scores) as number[];
          if (scores.length > 0) {
            score = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
          }
        }

        addCandidate({
          name: parsed.full_name || 'Unknown Candidate',
          role: parsed.career_stage ? `${parsed.career_stage} Engineer` : 'Software Engineer',
          score,
          stage: 'Applied',
          skills: parsed.skills || [],
          email: parsed.email || '',
          phone: parsed.phone || '',
          work_experience: parsed.work_experience || [],
          education: parsed.education || [],
          certifications: parsed.certifications || [],
          confidence_scores: parsed.confidence_scores || {},
          career_stage: parsed.career_stage || ''
        });
      } else {
        const errData = await response.json();
        setErrorMsg(errData.error || 'Failed to parse resume');
        console.error('Failed to parse resume:', errData);
      }
    } catch (error) {
      setErrorMsg('Network error occurred.');
      console.error('Error uploading file:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Resume Parsing Engine</h1>
        <p className="text-muted">Upload a resume to automatically extract structured data using AI.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Upload & Original Preview */}
        <div className="flex flex-col gap-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-xl">
            <h2 className="text-xl font-semibold mb-4 text-white">Upload Document</h2>
            <FileUploadDropzone onFileSelect={handleFileSelect} isUploading={isUploading} />
            
            <div className="flex justify-end mt-4 gap-4 items-center">
            {errorMsg && (
              <div className="text-red-500 text-sm bg-red-500/10 px-4 py-2 rounded-md">
                {errorMsg}
              </div>
            )}
            <button
              onClick={handleParse}
              disabled={!file || isUploading}
              className="bg-violet-600 hover:bg-violet-500 text-white font-medium py-2 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(124,58,237,0.5)]"
            >
              {isUploading ? 'Parsing...' : 'Parse Resume'}
            </button>
          </div>
          </div>
          
          {file && !parsedData && !isUploading && (
             <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md h-96 flex items-center justify-center text-gray-500">
               Document preview will appear here
             </div>
          )}
        </div>

        {/* Right Column: Parsed Data View */}
        <div className="flex flex-col h-full min-h-[600px]">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-xl flex-1 relative overflow-hidden">
            {!parsedData ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                {isUploading ? (
                  <div className="animate-pulse flex flex-col items-center gap-4">
                    <div className="w-16 h-16 border-4 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-violet-400 font-medium text-lg">AI is analyzing the document structure...</p>
                    
                    {/* Skeleton UI */}
                    <div className="w-full max-w-md mt-8 space-y-4">
                      <div className="h-6 bg-white/10 rounded w-3/4"></div>
                      <div className="h-4 bg-white/10 rounded w-1/2"></div>
                      <div className="h-4 bg-white/10 rounded w-5/6"></div>
                      <div className="h-20 bg-white/10 rounded w-full mt-6"></div>
                    </div>
                  </div>
                ) : (
                  <>
                    <Code className="w-16 h-16 text-gray-600 mb-4" />
                    <h3 className="text-xl font-medium text-gray-400">Structured Data</h3>
                    <p className="text-gray-500 max-w-sm mt-2">Parsed fields will appear here once the AI extraction is complete.</p>
                  </>
                )}
              </div>
            ) : (
              <div className="h-full overflow-y-auto pr-2 custom-scrollbar fade-in-up">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-bold text-white">Extracted Profile</h2>
                  <div className="flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium border border-green-500/30">
                    <CheckCircle className="w-4 h-4" />
                    Extraction Complete
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Basic Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <FieldView label="Full Name" value={parsedData.full_name} confidence={parsedData.confidence_scores?.full_name} />
                    <FieldView label="Email" value={parsedData.email} confidence={parsedData.confidence_scores?.email} />
                    <FieldView label="Phone" value={parsedData.phone} confidence={parsedData.confidence_scores?.phone} />
                    <FieldView label="Career Stage" value={parsedData.career_stage} confidence={95} />
                  </div>

                  {/* Skills */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-cyan-400" /> 
                      Verified Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {parsedData.skills?.map((skill: string, i: number) => (
                        <span key={i} className="bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-3 py-1 rounded-md text-sm font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-violet-400" /> 
                      Work Experience
                    </h3>
                    <div className="space-y-4">
                      {parsedData.work_experience?.map((exp: any, i: number) => (
                        <div key={i} className="pl-4 border-l-2 border-violet-500/30 relative">
                          <div className="absolute w-3 h-3 bg-violet-500 rounded-full -left-[7px] top-1.5 shadow-[0_0_8px_rgba(124,58,237,0.8)]"></div>
                          <h4 className="text-white font-medium">{exp.title} at {exp.company}</h4>
                          <p className="text-sm text-gray-400 mb-2">{exp.start_date} - {exp.end_date}</p>
                          <p className="text-sm text-gray-300 bg-white/5 p-3 rounded-md border border-white/10">{exp.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-emerald-400" /> 
                      Education
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                      {parsedData.education?.map((edu: any, i: number) => (
                        <div key={i} className="bg-white/5 p-4 rounded-lg border border-white/10 flex justify-between items-center">
                          <div>
                            <h4 className="text-white font-medium">{edu.degree}</h4>
                            <p className="text-sm text-gray-400">{edu.institution}</p>
                          </div>
                          <span className="text-sm text-gray-500">{edu.year}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper component for displaying a parsed field with confidence score
function FieldView({ label, value, confidence }: { label: string, value: string, confidence?: number }) {
  // Determine color based on confidence
  const getColorClass = (score: number = 0) => {
    if (score >= 90) return 'text-green-400 bg-green-400/10 border-green-400/20';
    if (score >= 70) return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    return 'text-red-400 bg-red-400/10 border-red-400/20';
  };

  return (
    <div className="bg-black/20 p-3 rounded-lg border border-white/5 group hover:border-white/20 transition-colors">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-400 font-medium">{label}</span>
        {confidence && (
          <span className={`text-[10px] px-1.5 py-0.5 rounded border ${getColorClass(confidence)} flex items-center gap-1`}>
            {confidence}% <AlertCircle className="w-3 h-3" />
          </span>
        )}
      </div>
      <p className="text-white text-sm">{value || 'Not found'}</p>
    </div>
  );
}
