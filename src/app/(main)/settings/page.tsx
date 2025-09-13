
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Settings, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const router = useRouter();
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Button>
          <div className="flex items-center gap-3">
            <Settings className="h-6 w-6" />
            <CardTitle>Settings</CardTitle>
          </div>
        </div>
        <CardDescription className="pl-14">Manage your account and application settings.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 text-center text-muted-foreground p-12 border-dashed border-2 rounded-lg">
           <Settings className="h-16 w-16 text-muted-foreground/50" />
          <h2 className="text-xl font-semibold text-foreground">Settings Panel</h2>
          <p className="max-w-xs">All your application and account settings will be available for you to manage here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
