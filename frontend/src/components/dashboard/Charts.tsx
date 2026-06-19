"use client";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

import { useCandidates } from '@/context/CandidateContext';

export function TimeToHireChart() {
  const timeToHireData = [
    { name: 'Week 1', days: 24 },
    { name: 'Week 2', days: 22 },
    { name: 'Week 3', days: 18 },
    { name: 'Week 4', days: 15 },
  ];

  return (
    <div className="glass-card p-6 flex flex-col h-[300px]">
      <h2 className="text-lg font-bold text-foreground mb-4">Time to Hire (Days)</h2>
      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={timeToHireData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', borderColor: 'rgba(255,255,255,0.1)' }} />
            <Line type="monotone" dataKey="days" stroke="#06b6d4" strokeWidth={3} dot={{ fill: '#06b6d4', strokeWidth: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function SkillsDemandChart() {
  const { candidates } = useCandidates();

  // Compute skills
  const skillsMap: Record<string, number> = {};
  candidates.forEach(c => {
    (c.skills || []).forEach(skill => {
      skillsMap[skill] = (skillsMap[skill] || 0) + 1;
    });
  });

  const skillsDemandData = Object.entries(skillsMap)
    .map(([name, count]) => ({ name, demand: Math.min(100, count * 15 + 30) })) // Mocking demand score based on occurrences
    .sort((a, b) => b.demand - a.demand)
    .slice(0, 5);

  // Fallback if no skills
  const displayData = skillsDemandData.length > 0 ? skillsDemandData : [
    { name: 'React', demand: 10 },
    { name: 'Python', demand: 5 },
  ];

  return (
    <div className="glass-card p-6 flex flex-col h-[300px]">
      <h2 className="text-lg font-bold text-foreground mb-4">Top Skills Demand</h2>
      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={displayData} layout="vertical" margin={{ left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={false} />
            <XAxis type="number" stroke="#9ca3af" fontSize={12} hide />
            <YAxis dataKey="name" type="category" width={60} stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
            <Bar dataKey="demand" fill="#7c3aed" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
