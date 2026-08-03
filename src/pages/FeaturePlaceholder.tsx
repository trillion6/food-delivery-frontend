import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import * as React from 'react';

interface FeaturePlaceholderProps {
  title: string;
}

export function FeaturePlaceholder({ title }: FeaturePlaceholderProps) {
  const navigate = useNavigate();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 flex h-16 items-center border-b border-border/50 bg-background/80 px-4 backdrop-blur-md">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="mr-4 rounded-full">
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="font-display text-lg font-bold">{title}</h1>
      </header>
      
      <main className="flex flex-1 items-center justify-center p-4">
        <EmptyState
          icon={Construction}
          title={`${title} Coming Soon`}
          description={`This feature is currently under development. Stay tuned for future updates.`}
          actionLabel="Go Back"
          onAction={() => navigate(-1)}
        />
      </main>
    </div>
  );
}
