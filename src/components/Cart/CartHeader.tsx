import { ArrowLeft, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface CartHeaderProps {
  totalItems: number;
  onClear: () => void;
}

export function CartHeader({ totalItems, onClear }: CartHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-border/50 bg-background/80 px-4 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => navigate(-1)} 
          className="rounded-full hover:bg-secondary"
        >
          <ArrowLeft className="size-5" />
        </Button>
        <div className="flex flex-col">
          <h1 className="font-display text-lg font-bold leading-tight">Your Cart</h1>
          <span className="text-xs font-medium text-muted-foreground">{totalItems} items</span>
        </div>
      </div>

      {totalItems > 0 && (
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onClear}
          className="rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          <Trash2 className="size-5" />
        </Button>
      )}
    </header>
  );
}
