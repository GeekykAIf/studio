import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Wallet } from 'lucide-react';

export default function TicketsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ticket Wallet</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 text-center text-muted-foreground p-8 border-dashed border rounded-lg">
          <Wallet className="h-12 w-12" />
          <h2 className="text-xl font-semibold text-foreground">Wallet is Empty</h2>
          <p>Your purchased tickets will be stored here for easy access.</p>
        </div>
      </CardContent>
    </Card>
  );
}
