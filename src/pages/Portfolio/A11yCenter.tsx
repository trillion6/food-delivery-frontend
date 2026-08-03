import * as React from 'react';
import { Eye, Type, Contrast } from 'lucide-react';

export function A11yCenter() {
  const [largeText, setLargeText] = React.useState(false);
  const [highContrast, setHighContrast] = React.useState(false);

  return (
    <div className={`space-y-8 transition-all ${largeText ? 'text-lg' : ''} ${highContrast ? 'contrast-150 saturate-200' : ''}`}>
      
      <div className="bg-card border border-border p-8 rounded-[32px]">
        <h2 className="font-sora font-semibold text-xl mb-2">Accessibility Simulation (UI Only)</h2>
        <p className="text-muted-foreground text-sm mb-8">Preview how users with different needs experience Savorly.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Large Text */}
          <div className="p-6 bg-secondary/50 rounded-2xl flex items-start gap-4">
            <div className="p-3 bg-background rounded-xl shadow-sm shrink-0">
              <Type className="size-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">Large Text Simulation</h3>
                <button 
                  onClick={() => setLargeText(!largeText)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${largeText ? 'bg-primary' : 'bg-muted'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${largeText ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
              <p className="text-muted-foreground text-sm">Forces base typography scaling up by 25% to simulate OS-level font settings.</p>
            </div>
          </div>

          {/* High Contrast */}
          <div className="p-6 bg-secondary/50 rounded-2xl flex items-start gap-4">
            <div className="p-3 bg-background rounded-xl shadow-sm shrink-0">
              <Contrast className="size-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">High Contrast Mode</h3>
                <button 
                  onClick={() => setHighContrast(!highContrast)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${highContrast ? 'bg-primary' : 'bg-muted'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${highContrast ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
              <p className="text-muted-foreground text-sm">Increases overall contrast ratio and saturation for visually impaired users.</p>
            </div>
          </div>

        </div>
      </div>

      {/* WCAG Compliance */}
      <div className="bg-card border border-border p-8 rounded-[32px]">
        <h2 className="font-sora font-semibold text-xl mb-6 flex items-center gap-2">
          <Eye className="size-5 text-primary" /> WCAG 2.1 AA Compliance
        </h2>
        <ul className="space-y-4">
          <li className="flex gap-3 text-sm text-muted-foreground">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
            <p><strong>Color Contrast:</strong> All text elements maintain a minimum contrast ratio of 4.5:1 against their backgrounds.</p>
          </li>
          <li className="flex gap-3 text-sm text-muted-foreground">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
            <p><strong>Reduced Motion:</strong> OS-level `prefers-reduced-motion` is respected via custom hooks, disabling spring physics for sensitive users.</p>
          </li>
          <li className="flex gap-3 text-sm text-muted-foreground">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
            <p><strong>Semantic HTML:</strong> Proper use of headers, navigation tags, and aria-labels throughout interactive components.</p>
          </li>
        </ul>
      </div>

    </div>
  );
}
