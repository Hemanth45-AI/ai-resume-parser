'use client';

import Link from 'next/link';
import { Users, Search, Filter } from 'lucide-react';

export default function CandidatesList() {
  const candidates = [
    { id: 1, name: 'Alex Sterling', role: 'Senior Full Stack Engineer', score: 92, stage: 'Interviewed' },
    { id: 2, name: 'Sarah Chen', role: 'Product Manager', score: 88, stage: 'Screened' },
    { id: 3, name: 'Marcus Johnson', role: 'Frontend Developer', score: 75, stage: 'Applied' },
    { id: 4, name: 'Elena Rodriguez', role: 'Backend Engineer', score: 95, stage: 'Hired' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2">Talent Pool</h1>
          <p className="text-muted">Manage and review your parsed candidates.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search candidates..." 
              className="bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-violet-500/50"
            />
          </div>
          <button className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white flex items-center gap-2 hover:bg-white/10 transition-colors">
            <Filter className="w-5 h-5" /> Filter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {candidates.map(candidate => (
          <Link key={candidate.id} href={`/candidates/${candidate.id}`}>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-xl hover:border-violet-500/50 transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-500/30 flex items-center justify-center border border-white/10 group-hover:shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all">
                  <Users className="w-6 h-6 text-violet-400" />
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-2xl font-bold text-white">{candidate.score}</span>
                  <span className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">Score</span>
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-violet-400 transition-colors">{candidate.name}</h3>
              <p className="text-sm text-gray-400 mb-4">{candidate.role}</p>
              
              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wider ${
                  candidate.stage === 'Hired' ? 'bg-emerald-500/20 text-emerald-400' :
                  candidate.stage === 'Interviewed' ? 'bg-violet-500/20 text-violet-400' :
                  candidate.stage === 'Screened' ? 'bg-cyan-500/20 text-cyan-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {candidate.stage}
                </span>
                <span className="text-xs text-gray-500 group-hover:text-white transition-colors">View Profile &rarr;</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
