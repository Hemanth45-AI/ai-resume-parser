'use client';

import Link from 'next/link';
import { MonitorPlay, Clock, CheckCircle } from 'lucide-react';

export default function InterviewsList() {
  const sessions = [
    { id: 1, candidate: 'Alex Sterling', role: 'Senior Full Stack Engineer', date: 'Today, 2:00 PM', status: 'Scheduled' },
    { id: 2, candidate: 'Sarah Chen', role: 'Product Manager', date: 'Yesterday', status: 'Completed', score: 88 },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2">Interviews</h1>
          <p className="text-muted">Manage upcoming sessions and review past recordings.</p>
        </div>
        <Link href="/interviews/simulator">
          <button className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-[0_0_15px_rgba(124,58,237,0.4)] flex items-center gap-2">
            <MonitorPlay className="w-5 h-5" /> Launch Simulator Room
          </button>
        </Link>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-md shadow-xl">
        <table className="w-full text-left">
          <thead className="bg-black/20">
            <tr>
              <th className="py-4 px-6 text-sm font-medium text-gray-400 uppercase tracking-wider">Candidate</th>
              <th className="py-4 px-6 text-sm font-medium text-gray-400 uppercase tracking-wider">Role</th>
              <th className="py-4 px-6 text-sm font-medium text-gray-400 uppercase tracking-wider">Date</th>
              <th className="py-4 px-6 text-sm font-medium text-gray-400 uppercase tracking-wider">Status</th>
              <th className="py-4 px-6 text-sm font-medium text-gray-400 uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {sessions.map(session => (
              <tr key={session.id} className="hover:bg-white/5 transition-colors">
                <td className="py-4 px-6">
                  <div className="font-medium text-white">{session.candidate}</div>
                </td>
                <td className="py-4 px-6 text-gray-300">{session.role}</td>
                <td className="py-4 px-6 text-gray-300">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" /> {session.date}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={`flex items-center gap-1.5 w-fit px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                    session.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {session.status === 'Completed' ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                    {session.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-right">
                  {session.status === 'Scheduled' ? (
                    <Link href="/interviews/simulator">
                      <button className="text-violet-400 hover:text-violet-300 font-medium text-sm transition-colors">
                        Start Session
                      </button>
                    </Link>
                  ) : (
                    <span className="font-bold text-emerald-400">{session.score}/100</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
