
'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { useLanguage } from '@/context/language-context';
import Link from 'next/link';
import { UserNav } from '@/components/user-nav';
import { Suspense } from 'react';


export function Header() {
  const { t } = useLanguage();
  
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-lg font-semibold">
          Welcome to Transit<span className="text-destructive">Link</span>
        </h1>
      </div>
      <Suspense fallback={null}>
        <UserNav />
      </Suspense>
    </header>
  );
}
