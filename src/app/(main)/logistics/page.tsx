import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Package } from 'lucide-react';

export default function LogisticsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Logistics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 text-center text-muted-foreground p-8 border-dashed border rounded-lg">
          <Package className="h-12 w-12" />
          <h2 className="text-xl font-semibold text-foreground">Send a Package</h2>
          <p>Book package pickups and deliveries here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
