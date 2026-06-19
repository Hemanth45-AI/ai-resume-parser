'use client';

import dynamic from 'next/dynamic';
import { ExperienceTimeline } from '@/components/ui/Timeline';
import { User, MapPin, Mail, Phone, Calendar, Download, MonitorPlay, Zap, BookOpen } from 'lucide-react';
import { useParams } from 'next/navigation';

const SkillsRadarChart = dynamic(() => import('@/components/ui/RadarChart').then(mod => mod.SkillsRadarChart), { ssr: false });

export default function CandidateProfile() {
  const params = useParams();
  const id = params.id;

  // Mock data for the candidate profile based on requirements
  const candidate = {
    name: "Alex Sterling",
    title: "Senior Full Stack Engineer",
    location: "San Francisco, CA",
    email: "alex.sterling@example.com",
    phone: "+1 (555) 019-2834",
    talentScore: 92,
    skillsData: [
      { subject: 'Frontend', A: 95, fullMark: 100 },
      { subject: 'Backend', A: 85, fullMark: 100 },
      { subject: 'DevOps', A: 70, fullMark: 100 },
      { subject: 'System Design', A: 88, fullMark: 100 },
      { subject: 'Leadership', A: 75, fullMark: 100 },
      { subject: 'Communication', A: 90, fullMark: 100 },
    ],
    experience: [
      {
        company: "TechNova Inc.",
        title: "Lead Frontend Engineer",
        startDate: "2021",
        endDate: "Present",
        description: "Led a team of 5 engineers to migrate the core platform to Next.js, improving performance by 40%.",
        aiInsights: ["Strong leadership indicators", "Experience with modern React stack"]
      },
      {
        company: "Global Systems",
        title: "Full Stack Developer",
        startDate: "2018",
        endDate: "2021",
        description: "Developed and maintained RESTful APIs using Node.js and PostgreSQL.",
        aiInsights: ["Solid backend foundation", "Database optimization experience"]
      }
    ]
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header Profile Card */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-xl flex flex-col md:flex-row items-center md:items-start gap-8 relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>

        {/* Profile Photo Placeholder */}
        <div className="w-32 h-32 rounded-full border-4 border-white/10 bg-gradient-to-br from-violet-500/30 to-cyan-500/30 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(124,58,237,0.3)]">
          <User className="w-16 h-16 text-white/50" />
        </div>

        {/* Profile Details */}
        <div className="flex-1 text-center md:text-left z-10">
          <h1 className="text-4xl font-bold text-white mb-2">{candidate.name}</h1>
          <p className="text-xl text-violet-400 font-medium mb-4">{candidate.title}</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {candidate.location}</span>
            <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> {candidate.email}</span>
            <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> {candidate.phone}</span>
          </div>
        </div>

        {/* Talent Score Gauge */}
        <div className="flex flex-col items-center shrink-0 z-10 bg-black/20 p-4 rounded-xl border border-white/5">
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-white/10"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="text-violet-500 drop-shadow-[0_0_8px_rgba(124,58,237,0.8)]"
                strokeDasharray={`${candidate.talentScore}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
            </svg>
            <div className="absolute text-2xl font-bold text-white">{candidate.talentScore}</div>
          </div>
          <span className="text-xs font-medium text-violet-300 mt-2 tracking-wider uppercase">Talent Score</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 shrink-0 z-10">
          <button className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(124,58,237,0.4)]">
            <MonitorPlay className="w-4 h-4" /> Start Interview
          </button>
          <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 border border-white/10">
            <Download className="w-4 h-4" /> Download Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Skills & Predictions */}
        <div className="space-y-6">
          {/* Skills Radar */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-xl">
            <h2 className="text-xl font-bold text-white mb-4">Skills Proficiency</h2>
            <SkillsRadarChart data={candidate.skillsData} />
          </div>

          {/* AI Career Prediction */}
          <div className="bg-gradient-to-br from-violet-500/10 to-cyan-500/10 border border-violet-500/20 rounded-xl p-6 backdrop-blur-md shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <Zap className="w-6 h-6 text-yellow-400 opacity-50" />
            </div>
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
               Career Trajectory
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-400">Current Level</p>
                <p className="font-medium text-white">Senior Engineer</p>
              </div>
              <div className="bg-black/30 p-4 rounded-lg border border-white/5">
                <p className="text-sm text-violet-300 mb-1">Most likely next role in 2 years:</p>
                <p className="font-bold text-lg text-white">Engineering Manager</p>
                <div className="mt-2 w-full bg-white/10 rounded-full h-1.5">
                  <div className="bg-cyan-400 h-1.5 rounded-full w-[78%]"></div>
                </div>
                <p className="text-xs text-cyan-400 mt-1 text-right">78% Confidence</p>
              </div>
            </div>
          </div>

          {/* Learning Recommendations */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-xl">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-400" /> Learning Path
            </h2>
            <p className="text-sm text-gray-400 mb-4">Top courses to improve match score for Lead roles:</p>
            <ul className="space-y-3 text-sm">
              <li className="bg-black/20 p-3 rounded-lg border border-emerald-500/20 text-gray-300 flex items-center justify-between">
                <span>System Design for Cloud</span>
                <span className="text-emerald-400 text-xs font-medium">+15 pts</span>
              </li>
              <li className="bg-black/20 p-3 rounded-lg border border-emerald-500/20 text-gray-300 flex items-center justify-between">
                <span>Engineering Leadership</span>
                <span className="text-emerald-400 text-xs font-medium">+10 pts</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Experience Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-8">Professional Journey</h2>
            <ExperienceTimeline items={candidate.experience} />
          </div>

          {/* Interview History */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-xl">
            <h2 className="text-xl font-bold text-white mb-4">Interview History</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-3 px-4 text-sm font-medium text-gray-400">Date</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-400">Type</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-400">Difficulty</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-400 text-right">Score</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 text-sm text-gray-300">Oct 12, 2023</td>
                    <td className="py-3 px-4 text-sm text-gray-300">Technical Screen</td>
                    <td className="py-3 px-4"><span className="bg-yellow-500/10 text-yellow-400 text-xs px-2 py-1 rounded border border-yellow-500/20">Medium</span></td>
                    <td className="py-3 px-4 text-right font-medium text-green-400">88/100</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 text-sm text-gray-300">Oct 15, 2023</td>
                    <td className="py-3 px-4 text-sm text-gray-300">System Design</td>
                    <td className="py-3 px-4"><span className="bg-red-500/10 text-red-400 text-xs px-2 py-1 rounded border border-red-500/20">Hard</span></td>
                    <td className="py-3 px-4 text-right font-medium text-green-400">92/100</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
