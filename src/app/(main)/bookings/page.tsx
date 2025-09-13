import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Ticket } from 'lucide-react';

export default function BookingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Bookings</CardTitle>
      </CardHeader>
      <CardContent>
         <div className="flex flex-col items-center justify-center gap-4 text-center text-muted-foreground p-12 border-dashed border-2 rounded-lg">
          <Ticket className="h-16 w-16 text-muted-foreground/50" />
          <h2 className="text-xl font-semibold text-foreground">No Bookings Yet</h2>
          <p className="max-w-xs">Your upcoming and past bookings will appear here once you've made a reservation.</p>
        </div>
      </CardContent>
    </Card>
  );
}
