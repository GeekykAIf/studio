
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { getPlaceSuggestions } from '@/lib/actions/place-suggestions';
import type { PlaceSuggestionsOutput } from '@/ai/schemas/place-suggestions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Search, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

export default function ExplorePage() {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<PlaceSuggestionsOutput | null>(null);
  const { toast } = useToast();

  const handleFindPlaces = () => {
    setLoading(true);
    setSuggestions(null);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const result = await getPlaceSuggestions({ latitude, longitude });
            setSuggestions(result);
            toast({
              title: 'Suggestions Loaded',
              description: 'Here are some places near you.',
            });
          } catch (error) {
            console.error('Failed to get suggestions:', error);
            toast({
              variant: 'destructive',
              title: 'Error',
              description: 'Could not fetch suggestions. Please try again.',
            });
          } finally {
            setLoading(false);
          }
        },
        (error) => {
          console.error("Error getting location: ", error);
          toast({
            variant: 'destructive',
            title: 'Location Error',
            description: 'Could not access your location. Please grant permission and try again.',
          });
          setLoading(false);
        }
      );
    } else {
      toast({
        variant: 'destructive',
        title: 'Unsupported',
        description: 'Geolocation is not supported by your browser.',
      });
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Explore Places</CardTitle>
          <CardDescription>Discover popular destinations or find new places near you.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleFindPlaces} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Find Places Near Me
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {loading && (
         <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p>Looking for places near you...</p>
            </div>
        </div>
      )}

      {suggestions && (
        <div>
          <h2 className="text-2xl font-bold mb-4">Suggestions Near You</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {suggestions.map((place, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative h-48 w-full">
                    <Image
                      src={`https://picsum.photos/seed/${110 + index}/600/400`}
                      alt={place.name}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold">{place.name}</h3>
                    <p className="text-sm font-semibold text-primary">{place.category}</p>
                    <p className="text-sm text-muted-foreground mt-2 mb-4">
                      {place.description}
                    </p>
                    <Link href={`/?destination=${encodeURIComponent(place.name)}`} className="w-full">
                      <Button variant="outline" size="sm" className="w-full">
                        <MapPin className="mr-2 h-4 w-4" />
                        Find Routes
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Separator className="my-8" />
        </div>
      )}
      
      <div>
        <h2 className="text-2xl font-bold mb-4">Popular Destinations</h2>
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
                  <Link href={`/?destination=${encodeURIComponent(place.description)}`} className="w-full">
                    <Button variant="outline" size="sm" className="w-full">
                      <MapPin className="mr-2 h-4 w-4" />
                      Find Routes
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
