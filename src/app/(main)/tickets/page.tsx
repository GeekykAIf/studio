import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Wallet } from 'lucide-react';

export default function TicketsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ticket Wallet</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 text-center text-muted-foreground p-12 border-dashed border-2 rounded-lg">
          <Wallet className="h-16 w-16 text-muted-foreground/50" />
          <h2 className="text-xl font-semibold text-foreground">Your Wallet is Empty</h2>
          <p className="max-w-xs">Your purchased tickets will be securely stored here for easy access anytime.</p>
        </div>
      </CardContent>
    </Card>
  );
}
