
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Bell } from 'lucide-react';

export default function NotificationsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 text-center text-muted-foreground p-8 border-dashed border rounded-lg">
          <Bell className="h-12 w-12" />
          <h2 className="text-xl font-semibold text-foreground">No New Notifications</h2>
          <p>You're all caught up! We'll let you know when there's something new.</p>
        </div>
      </CardContent>
    </Card>
  );
}
