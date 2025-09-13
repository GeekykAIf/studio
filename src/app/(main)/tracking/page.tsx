
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Map as MapIcon, MapPin } from 'lucide-react';
import { TransportIcon } from '@/components/transport-icon';
import { Badge } from '@/components/ui/badge';

const trackedVehicles = [
  {
    id: 'BUS-101',
    type: 'Bus',
    status: 'On Time',
    location: 'Near Metropolis Grand Central',
    eta: '5 min',
  },
  {
    id: 'METRO-BLUE',
    type: 'Metro',
    status: 'Delayed',
    location: 'Approaching Riverside Park Station',
    eta: '8 min',
  },
  {
    id: 'SHUTTLE-A',
    type: 'Shuttle',
    status: 'On Time',
    location: 'Downtown Art Museum Stop',
    eta: '2 min',
  },
  {
    id: 'BUS-74A',
    type: 'Bus',
    status: 'On Time',
    location: 'Crossing Tech Sphere Bridge',
    eta: '12 min',
  },
    {
    id: 'TRAIN-EXP',
    type: 'Train',
    status: 'Boarding',
    location: 'Platform 3, Metropolis Grand Central',
    eta: '0 min',
  },
];

export default function TrackingPage() {
  return (
    <div className="space-y-6">
       <Card>
            <CardHeader>
                <CardTitle>Live Public Transport Tracking</CardTitle>
                <CardDescription>View real-time locations and ETAs for public transport.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="relative h-[400px] w-full bg-muted rounded-lg flex items-center justify-center border">
                     <div className="flex flex-col items-center text-center text-muted-foreground gap-2">
                        <MapIcon className="h-10 w-10" />
                        <p className="text-sm">Live map would be displayed here</p>
                    </div>
                </div>
            </CardContent>
        </Card>
      <Card>
        <CardHeader>
          <CardTitle>Tracked Vehicles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {trackedVehicles.map((vehicle) => (
            <div key={vehicle.id} className="flex items-center gap-4 p-3 border rounded-lg">
                <TransportIcon transportType={vehicle.type} className="h-6 w-6 text-primary" />
                <div className="flex-1">
                    <div className="flex items-center justify-between">
                        <p className="font-semibold">{vehicle.id} ({vehicle.type})</p>
                         <Badge variant={vehicle.status === 'On Time' ? 'secondary' : 'destructive'}>
                            {vehicle.status}
                        </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <MapPin className="h-4 w-4" />
                        <span>{vehicle.location}</span>
                    </div>
                </div>
                 <div className="text-right">
                    <p className="text-sm text-muted-foreground">ETA</p>
                    <p className="font-semibold">{vehicle.eta}</p>
                </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
