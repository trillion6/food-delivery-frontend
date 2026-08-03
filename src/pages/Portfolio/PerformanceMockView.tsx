import { Activity, Zap, HardDrive, Smartphone} from 'lucide-react';

export function PerformanceMockView() {
  const metrics = [
    { title: 'Performance', score: 98, color: 'text-green-500' },
    { title: 'Accessibility', score: 100, color: 'text-green-500' },
    { title: 'Best Practices', score: 100, color: 'text-green-500' },
    { title: 'SEO', score: 100, color: 'text-green-500' },
  ];

  return (
    <div className="space-y-8">
      {/* Lighthouse Scores */}
      <div className="bg-card border border-border p-8 rounded-[32px]">
        <h2 className="font-sora font-semibold text-xl mb-8 flex items-center gap-2">
          <Zap className="size-5 text-primary" /> Lighthouse Mock Scores
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map((metric) => (
            <div key={metric.title} className="flex flex-col items-center justify-center p-6 bg-secondary/30 rounded-2xl border border-border/50">
              <svg viewBox="0 0 36 36" className="w-24 h-24 mb-4">
                <path
                  className="text-secondary stroke-current"
                  strokeWidth="3"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={`${metric.color} stroke-current`}
                  strokeDasharray={`${metric.score}, 100`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <text x="18" y="20.5" className={`text-[10px] font-bold fill-current ${metric.color}`} textAnchor="middle">
                  {metric.score}
                </text>
              </svg>
              <span className="text-sm font-medium">{metric.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Specs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border p-6 rounded-[24px]">
          <HardDrive className="size-6 text-muted-foreground mb-4" />
          <h3 className="font-medium mb-1">Code Splitting</h3>
          <p className="text-sm text-muted-foreground">React.lazy() implements route-level chunking. Initial JS payload &lt; 150kb.</p>
        </div>
        <div className="bg-card border border-border p-6 rounded-[24px]">
          <Activity className="size-6 text-muted-foreground mb-4" />
          <h3 className="font-medium mb-1">60fps Animations</h3>
          <p className="text-sm text-muted-foreground">Hardware-accelerated CSS transforms and Framer Motion layout projections.</p>
        </div>
        <div className="bg-card border border-border p-6 rounded-[24px]">
          <Smartphone className="size-6 text-muted-foreground mb-4" />
          <h3 className="font-medium mb-1">PWA Ready</h3>
          <p className="text-sm text-muted-foreground">Manifest.json included. App is installable to home screen on iOS and Android.</p>
        </div>
      </div>
    </div>
  );
}
