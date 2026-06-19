'use client';

import { Briefcase } from 'lucide-react';

interface TimelineItem {
  company: string;
  title: string;
  startDate: string;
  endDate: string;
  description: string;
  aiInsights?: string[];
}

interface ExperienceTimelineProps {
  items: TimelineItem[];
}

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
      {items.map((item, index) => (
        <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-black/50 text-violet-400 shadow-[0_0_15px_rgba(124,58,237,0.3)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 backdrop-blur-md">
            <Briefcase className="w-4 h-4" />
          </div>
          
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md shadow-xl transition-colors group-hover:border-violet-500/50">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-white text-lg">{item.title}</h3>
              <time className="text-xs font-medium text-violet-400 bg-violet-500/10 px-2 py-1 rounded-md border border-violet-500/20">{item.startDate} - {item.endDate}</time>
            </div>
            <p className="text-sm text-gray-400 font-medium mb-3">{item.company}</p>
            <p className="text-sm text-gray-300 mb-4">{item.description}</p>
            
            {item.aiInsights && item.aiInsights.length > 0 && (
              <div className="bg-cyan-500/10 p-3 rounded-lg border border-cyan-500/20">
                <p className="text-xs font-semibold text-cyan-400 mb-2">AI Insights</p>
                <ul className="list-disc list-inside text-xs text-cyan-100 space-y-1">
                  {item.aiInsights.map((insight, idx) => (
                    <li key={idx}>{insight}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
