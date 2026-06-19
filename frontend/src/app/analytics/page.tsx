'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Target, Users, Map, Clock } from 'lucide-react';

const talentQualityData = [
  { month: 'Jan', score: 72 },
  { month: 'Feb', score: 75 },
  { month: 'Mar', score: 78 },
  { month: 'Apr', score: 82 },
  { month: 'May', score: 85 },
  { month: 'Jun', score: 88 },
];

const sourceEffectivenessData = [
  { source: 'LinkedIn', hires: 45, retention: 90 },
  { source: 'Referral', hires: 30, retention: 95 },
  { source: 'Indeed', hires: 25, retention: 70 },
  { source: 'Direct', hires: 15, retention: 85 },
];

const diversityData = [
  { name: 'Junior', value: 40 },
  { name: 'Mid', value: 35 },
  { name: 'Senior', value: 20 },
  { name: 'Lead', value: 5 },
];

const COLORS = ['#7c3aed', '#06b6d4', '#f59e0b', '#10b981'];

export default function AnalyticsDashboard() {
  return (
    <div className="flex flex-col gap-6 pb-12">
      <div>
        <h1 className="text-3xl font-bold mb-2">Platform Analytics</h1>
        <p className="text-muted">Data-driven insights into your talent pipeline and AI parsing performance.</p>
      </div>

      {/* Top Prediction Widget */}
      <div className="bg-gradient-to-r from-violet-900/40 to-cyan-900/40 border border-violet-500/30 rounded-xl p-6 backdrop-blur-md shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center border border-violet-500/30">
            <Target className="w-6 h-6 text-violet-400" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">AI Hiring Prediction</h3>
            <p className="text-violet-200">Based on current company growth trends and pipeline velocity, you will need <span className="font-bold text-cyan-400">3 Backend Engineers</span> and <span className="font-bold text-cyan-400">1 Product Manager</span> in the next 60 days.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Talent Quality Trend */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md">
          <h3 className="text-lg font-bold text-white mb-6">Talent Quality Score Trend (6 Months)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={talentQualityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="month" stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} domain={[60, 100]} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#111118', borderColor: '#ffffff20', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#7c3aed" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#111118', stroke: '#7c3aed', strokeWidth: 2 }} 
                  activeDot={{ r: 6, fill: '#7c3aed' }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Source Effectiveness */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md">
          <h3 className="text-lg font-bold text-white mb-6">Source Effectiveness</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceEffectivenessData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="source" stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                <RechartsTooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ backgroundColor: '#111118', borderColor: '#ffffff20', borderRadius: '8px' }}
                />
                <Bar dataKey="hires" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Experience Level Distribution */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md">
          <h3 className="text-lg font-bold text-white mb-6">Candidate Experience Distribution</h3>
          <div className="h-[300px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={diversityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {diversityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#111118', borderColor: '#ffffff20', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-3 mr-8 shrink-0">
              {diversityData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-300">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  {entry.name} ({entry.value}%)
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hiring Funnel Stats */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md">
          <h3 className="text-lg font-bold text-white mb-6">Hiring Funnel Velocity</h3>
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-black/20 p-4 rounded-lg border border-white/5">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300 font-medium">Avg. Time to Parse</span>
              </div>
              <span className="text-xl font-bold text-cyan-400">1.2s</span>
            </div>
            
            <div className="flex justify-between items-center bg-black/20 p-4 rounded-lg border border-white/5">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300 font-medium">Interview Completion Rate</span>
              </div>
              <span className="text-xl font-bold text-emerald-400">84%</span>
            </div>

            <div className="flex justify-between items-center bg-black/20 p-4 rounded-lg border border-white/5">
              <div className="flex items-center gap-3">
                <Map className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300 font-medium">Avg. Time to Hire</span>
              </div>
              <span className="text-xl font-bold text-violet-400">18 days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
