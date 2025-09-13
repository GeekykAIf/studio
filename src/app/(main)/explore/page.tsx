import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

export default function ExplorePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Explore Places</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PlaceHolderImages.map((place) => (
          <Card key={place.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-48 w-full">
                <Image
                  src={place.imageUrl}
                  alt={place.description}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={place.imageHint}
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold">{place.description}</h3>
                <p className="text-sm text-muted-foreground mt-1 mb-3">
                  A popular destination to visit.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  <MapPin className="mr-2 h-4 w-4" />
                  Find Routes
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
