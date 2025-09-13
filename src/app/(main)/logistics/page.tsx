import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Package } from 'lucide-react';

export default function LogisticsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Logistics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 text-center text-muted-foreground p-12 border-dashed border-2 rounded-lg">
          <Package className="h-16 w-16 text-muted-foreground/50" />
          <h2 className="text-xl font-semibold text-foreground">Send a Package</h2>
          <p className="max-w-xs">Book package pickups and deliveries with ease. Real-time tracking included.</p>
        </div>
      </CardContent>
    </Card>
  );
}
