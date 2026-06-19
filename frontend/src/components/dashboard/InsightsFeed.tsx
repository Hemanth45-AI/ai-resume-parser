import { Sparkles, TrendingUp, AlertCircle, Zap } from 'lucide-react';

const insights = [
  { id: 1, icon: TrendingUp, title: "React skills in high demand", desc: "45% of recent job descriptions require React. Consider prioritizing these candidates.", color: "text-cyan-400", bg: "bg-cyan-400/10" },
  { id: 2, icon: AlertCircle, title: "Low interview completion", desc: "Candidates for Data Engineer are dropping off at the technical assessment stage.", color: "text-red-400", bg: "bg-red-400/10" },
  { id: 3, icon: Zap, title: "Top Match Found", desc: "Alice Chen has a 95% skill match for Senior Frontend Engineer.", color: "text-yellow-400", bg: "bg-yellow-400/10" },
];

export function InsightsFeed() {
  return (
    <div className="glass-card p-6 flex flex-col h-[400px]">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-bold text-foreground">AI Insights</h2>
      </div>
      <div className="flex flex-col gap-4 overflow-y-auto pr-2">
        {insights.map((insight) => (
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
