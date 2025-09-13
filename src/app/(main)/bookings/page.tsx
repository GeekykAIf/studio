import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Ticket } from 'lucide-react';

export default function BookingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Bookings</CardTitle>
      </CardHeader>
      <CardContent>
         <div className="flex flex-col items-center justify-center gap-4 text-center text-muted-foreground p-8 border-dashed border rounded-lg">
          <Ticket className="h-12 w-12" />
          <h2 className="text-xl font-semibold text-foreground">No Bookings Yet</h2>
          <p>Your upcoming and past bookings will appear here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
