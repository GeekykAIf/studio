import { cn } from '@/lib/utils';
import { Shuffle } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2 text-lg font-bold', className)}>
      <Shuffle className="h-6 w-6 text-primary" />
      <h1 className="font-headline">
        Transit<span className="text-red-500">Link</span>
      </h1>
    </div>
  );
}
