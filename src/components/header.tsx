import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Siren } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-lg font-semibold">
          Welcome to Transit<span className="text-red-500">Link</span>
        </h1>
      </div>
      <Button variant="destructive" className="gap-2">
        <Siren className="h-4 w-4" />
        <span className="hidden sm:inline">Emergency SOS</span>
      </Button>
    </header>
  );
}
