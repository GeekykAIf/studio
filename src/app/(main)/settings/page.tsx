
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
            <Settings className="h-6 w-6" />
            <CardTitle>Settings</CardTitle>
        </div>
        <CardDescription>Manage your account and application settings.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 text-center text-muted-foreground p-8 border-dashed border rounded-lg">
          <h2 className="text-xl font-semibold text-foreground">Settings Panel</h2>
          <p>Application settings will be available here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
