import { MagneticButton } from '@/components/ui/MagneticButton';
export function DesignSystemView() {
  return (
    <div className="space-y-16">
      {/* Typography */}
      <section>
        <h2 className="text-2xl font-sora font-bold mb-6">Typography</h2>
        <div className="space-y-8 bg-card border border-border p-8 rounded-[32px]">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Display (Sora)</p>
            <h1 className="text-5xl font-sora font-bold">The quick brown fox</h1>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Heading (Sora)</p>
            <h2 className="text-3xl font-sora font-semibold">The quick brown fox</h2>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Body (Plus Jakarta Sans)</p>
            <p className="text-base text-foreground">
              Jumps over the lazy dog. This is standard body text used for descriptions, paragraphs, and general content across the application.
            </p>
          </div>
        </div>
      </section>

      {/* Spacing & Radii */}
      <section>
        <h2 className="text-2xl font-sora font-bold mb-6">Design Tokens</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card border border-border p-8 rounded-[32px]">
            <h3 className="font-medium mb-6">Border Radius (Radius.xl)</h3>
            <div className="flex gap-4">
              <div className="w-16 h-16 bg-primary rounded-none" title="None" />
              <div className="w-16 h-16 bg-primary rounded-md" title="MD" />
              <div className="w-16 h-16 bg-primary rounded-2xl" title="2XL" />
              <div className="w-16 h-16 bg-primary rounded-[32px]" title="32px (Brand)" />
              <div className="w-16 h-16 bg-primary rounded-full" title="Full" />
            </div>
          </div>
          
          <div className="bg-card border border-border p-8 rounded-[32px]">
            <h3 className="font-medium mb-6">Shadows</h3>
            <div className="flex gap-6">
              <div className="w-24 h-24 bg-card border border-border rounded-2xl shadow-sm flex items-center justify-center text-xs text-muted-foreground">SM</div>
              <div className="w-24 h-24 bg-card border border-border rounded-2xl shadow-md flex items-center justify-center text-xs text-muted-foreground">MD</div>
              <div className="w-24 h-24 bg-card border border-border rounded-2xl shadow-xl flex items-center justify-center text-xs text-muted-foreground">XL</div>
            </div>
          </div>
        </div>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-2xl font-sora font-bold mb-6">Components</h2>
        <div className="space-y-8 bg-card border border-border p-8 rounded-[32px]">
          <div>
            <h3 className="text-sm text-muted-foreground mb-4">Magnetic Buttons</h3>
            <div className="flex flex-wrap gap-4">
              <MagneticButton strength={0.2}>
                <button className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium">
                  Primary Action
                </button>
              </MagneticButton>
              <MagneticButton strength={0.4}>
                <button className="px-6 py-3 bg-secondary text-foreground rounded-full font-medium">
                  Secondary Action
                </button>
              </MagneticButton>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm text-muted-foreground mb-4">Inputs</h3>
            <div className="max-w-sm">
              <input 
                type="text" 
                placeholder="Standard input field" 
                className="w-full px-4 py-3 bg-secondary rounded-xl border border-transparent focus:border-primary focus:bg-background outline-none transition-all"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
