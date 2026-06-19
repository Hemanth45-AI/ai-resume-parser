import { MoreHorizontal } from 'lucide-react';

const stages = [
  { name: 'Applied', count: 24 },
  { name: 'Screened', count: 12 },
  { name: 'Interviewed', count: 5 },
  { name: 'Hired', count: 2 }
];

import { useCandidates } from '@/context/CandidateContext';

export function PipelineKanban() {
  const { candidates } = useCandidates();

  return (
    <div className="glass-card p-6 flex flex-col h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-foreground">Talent Pipeline</h2>
        <button className="text-muted hover:text-foreground"><MoreHorizontal className="w-5 h-5" /></button>
      </div>
      <div className="flex gap-4 flex-1 overflow-x-auto pb-2">
        {stages.map((stage) => {
          const stageCandidates = candidates.filter(c => c.stage === stage.name);
          return (
            <div key={stage.name} className="flex-1 min-w-[200px] bg-black/20 rounded-lg p-4 flex flex-col border border-card-border">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-muted">{stage.name}</span>
                <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full">{stageCandidates.length}</span>
              </div>
              <div className="flex flex-col gap-3">
                {stageCandidates.map(candidate => (
                  <div key={candidate.id} className="bg-card-bg border border-card-border p-3 rounded-lg hover:border-primary/50 cursor-pointer transition-colors shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-foreground text-sm">{candidate.name}</span>
                      <span className="text-xs font-bold text-green-400">{candidate.score}</span>
                    </div>
                    <span className="text-xs text-muted">{candidate.role}</span>
                  </div>
                ))}
                {stageCandidates.length === 0 && (
                  <div className="text-center text-xs text-muted/50 py-4 border border-dashed border-card-border rounded-lg">
                    Drop candidate here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
