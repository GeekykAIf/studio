
import { cn } from '@/lib/utils';
import { CustomLogo } from './custom-logo';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2 text-lg font-bold', className)}>
      <CustomLogo className="h-8 w-auto" />
      <span>
        Transit<span className="text-destructive">Link</span>
      </span>
    </div>
  );
}
