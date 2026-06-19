import { Sparkles, TrendingUp, AlertCircle, Zap } from 'lucide-react';
import { useCandidates } from '@/context/CandidateContext';

export function InsightsFeed() {
  const { candidates } = useCandidates();

  const dynamicInsights = [];
  
  if (candidates.length > 0) {
    const topCandidate = [...candidates].sort((a, b) => (b.score || 0) - (a.score || 0))[0];
    if (topCandidate && topCandidate.score > 85) {
      dynamicInsights.push({
        id: 1, 
        icon: Zap, 
        title: "Top Match Found", 
        desc: `${topCandidate.name} has an exceptional score of ${topCandidate.score} for ${topCandidate.role}.`, 
        color: "text-yellow-400", 
        bg: "bg-yellow-400/10"
      });
    }

    const appliedCount = candidates.filter(c => c.stage === 'Applied').length;
    if (appliedCount > 5) {
      dynamicInsights.push({
        id: 2, 
        icon: AlertCircle, 
        title: "Bottleneck in Pipeline", 
        desc: `You have ${appliedCount} candidates stuck in the Applied stage. Review them soon!`, 
        color: "text-red-400", 
        bg: "bg-red-400/10"
      });
    }

    dynamicInsights.push({
      id: 3, 
      icon: TrendingUp, 
      title: "Active Sourcing", 
      desc: `You have successfully parsed ${candidates.length} resumes into your talent pool.`, 
      color: "text-cyan-400", 
      bg: "bg-cyan-400/10"
    });
  } else {
    dynamicInsights.push({
      id: 0,
      icon: Sparkles,
      title: "Welcome to TalentAI",
      desc: "Upload and parse resumes to start generating AI insights.",
      color: "text-violet-400",
      bg: "bg-violet-400/10"
    });
  }

  return (
    <div className="glass-card p-6 flex flex-col h-[400px]">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-bold text-foreground">AI Insights</h2>
      </div>
      <div className="flex flex-col gap-4 overflow-y-auto pr-2">
        {dynamicInsights.map((insight) => (
          <div key={insight.id} className="flex gap-4 items-start border-b border-card-border pb-4 last:border-0">
            <div className={`p-2 rounded-lg ${insight.bg} ${insight.color} shrink-0`}>
              <insight.icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-1">{insight.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{insight.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
