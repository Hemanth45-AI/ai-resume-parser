'use client';

import dynamic from 'next/dynamic';
import { StatCard } from '@/components/dashboard/StatCard';
import { PipelineKanban } from '@/components/dashboard/PipelineKanban';
import { InsightsFeed } from '@/components/dashboard/InsightsFeed';

import { Users, FileText, MonitorPlay, TrendingUp } from 'lucide-react';

import { useCandidates } from '@/context/CandidateContext';

const TimeToHireChart = dynamic(() => import('@/components/dashboard/Charts').then((mod) => mod.TimeToHireChart), { ssr: false });
const SkillsDemandChart = dynamic(() => import('@/components/dashboard/Charts').then((mod) => mod.SkillsDemandChart), { ssr: false });

export default function Dashboard() {
  const { candidates } = useCandidates();

  const totalCandidates = candidates.length;
  const avgScore = totalCandidates > 0 
    ? Math.round(candidates.reduce((sum, c) => sum + (c.score || 0), 0) / totalCandidates) 
    : 0;
  
  const interviewed = candidates.filter(c => c.stage === 'Interviewed' || c.stage === 'Hired').length;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Command Center</h1>
        <p className="text-muted">Welcome back. Here is your talent pipeline overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Candidates" 
          value={totalCandidates.toString()} 
          trend="Dynamic based on real data" 
          isPositive={true} 
          Icon={Users} 
        />
        <StatCard 
          title="Resumes Parsed" 
          value={totalCandidates.toString()} 
          trend="Dynamic based on real data" 
          isPositive={true} 
          Icon={FileText} 
        />
        <StatCard 
          title="Interviews Done" 
          value={interviewed.toString()} 
          trend="Dynamic based on real data" 
          isPositive={true} 
          Icon={MonitorPlay} 
        />
        <StatCard 
          title="Avg Talent Score" 
          value={`${avgScore}/100`} 
          trend="Dynamic based on real data" 
          isPositive={true} 
          Icon={TrendingUp} 
        />
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PipelineKanban />
        </div>
        <div>
          <InsightsFeed />
        </div>
      </div>
      
      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
        <SkillsDemandChart />
        <TimeToHireChart />
      </div>
    </div>
  );
}
