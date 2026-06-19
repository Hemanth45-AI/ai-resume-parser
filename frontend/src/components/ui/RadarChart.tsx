'use client';

import { Radar, RadarChart as RechartsRadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface SkillsRadarChartProps {
  data: {
    subject: string;
    A: number;
    fullMark: number;
  }[];
}

export function SkillsRadarChart({ data }: SkillsRadarChartProps) {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#ffffff20" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#111118', borderColor: '#ffffff20', borderRadius: '8px' }}
            itemStyle={{ color: '#7c3aed' }}
          />
          <Radar
            name="Skill Level"
            dataKey="A"
            stroke="#7c3aed"
            fill="#7c3aed"
            fillOpacity={0.4}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
}
