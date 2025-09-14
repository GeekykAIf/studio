
'use client';

import { useState, useEffect } from 'react';
import * as React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSearchParams } from 'next/navigation';
import { getRouteSuggestions } from '@/lib/actions/route-planning';
import type { RoutePlanningOutput } from '@/ai/flows/route-planning-assistance';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Loader2, ArrowRight, LocateFixed, MoreHorizontal } from 'lucide-react';
import { TransportIcon } from './transport-icon';
import { Badge } from './ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Separator } from './ui/separator';
import { CardDescription } from './ui/card';
import { Textarea } from './ui/textarea';

const formSchema = z.object({
  source: z.string().min(3, { message: 'Source must be at least 3 characters.' }),
  destination: z.string().min(3, { message: 'Destination must be at least 3 characters.' }),
  preferences: z.enum(['fastest', 'cheapest', 'balanced']),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

function RoutePlannerFormComponent() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<RoutePlanningOutput | null>(null);
  const { toast } = useToast();
  const searchParams = useSearchParams();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      source: '',
      destination: '',
      preferences: 'balanced',
      notes: '',
    },
  });

  useEffect(() => {
    const destination = searchParams.get('destination');
    if (destination) {
      form.setValue('destination', destination);
    }
  }, [searchParams, form]);


  const handleUseMyLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          form.setValue('source', `My current location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`);
          toast({
            title: 'Location Set',
            description: 'Your current location has been set as the source.',
          });
        },
        (error) => {
          console.error("Error getting location: ", error);
          toast({
            variant: 'destructive',
            title: 'Location Error',
            description: 'Could not access your location. Please ensure you have granted permission.',
          });
        }
      );
    } else {
      toast({
        variant: 'destructive',
        title: 'Unsupported',
        description: 'Geolocation is not supported by your browser.',
      });
    }
  };


  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setLoading(true);
    setResults(null);
    try {
      const suggestions = await getRouteSuggestions(data);
      setResults(suggestions);
    } catch (error) {
      console.error('Failed to get route suggestions:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not fetch route suggestions. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Plan Your Journey</CardTitle>
          <CardDescription>
            Find the best routes for your travel.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-end">
                <FormField
                  control={form.control}
                  name="source"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>From</FormLabel>
                       <div className="flex gap-2">
                        <FormControl>
                          <Input placeholder="Enter starting location" {...field} />
                        </FormControl>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={handleUseMyLocation}
                          aria-label="Use my location"
                        >
                          <LocateFixed className="h-4 w-4" />
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="destination"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>To</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter destination" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

               <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Notes (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I need a route with wheelchair access' or 'I want a scenic route'"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                     <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-end">
                <FormField
                  control={form.control}
                  name="preferences"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preference</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a preference" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="balanced">Balanced</SelectItem>
                          <SelectItem value="fastest">Fastest</SelectItem>
                          <SelectItem value="cheapest">Cheapest</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loading} className="w-full md:w-auto">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                    Find Routes
                    <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      {loading && (
        <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p>Finding the best routes for you...</p>
            </div>
        </div>
      )}
      {results && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Suggested Routes</h2>
          {results.length > 0 ? (
            results.map((route, index) => (
              <Card key={index}>
                <CardHeader>
                    <CardTitle>{route.routeName}</CardTitle>
                    <CardDescription>{route.userSentimentSummary}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        {route.segments.map((segment, i) => (
                            <React.Fragment key={i}>
                                <div className="flex flex-col items-center gap-1 text-center">
                                    <TransportIcon transportType={segment.transportType} className="h-6 w-6" />
                                    <span className="text-xs font-semibold uppercase">{segment.transportType}</span>
                                </div>
                                {i < route.segments.length - 1 && <MoreHorizontal className="h-5 w-5" />}
                            </React.Fragment>
                        ))}
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                        {route.segments.map((segment, i) => (
                           <div key={i} className="flex flex-col gap-1">
                                <p className="font-semibold">{segment.details}</p>
                                <p className="text-muted-foreground">
                                    {segment.duration} &bull; {segment.cost.toFixed(2)} Rupees
                                </p>
                            </div>
                        ))}
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between font-semibold">
                        <div className="text-center">
                            <p className="text-muted-foreground text-xs">Total Time</p>
                            <p>{route.totalTime}</p>
                        </div>
                         <div className="text-center">
                            <p className="text-muted-foreground text-xs">Total Cost</p>
                            <p>{route.totalCost.toFixed(2)} Rupees</p>
                        </div>
                        <div className="text-center">
                           <p className="text-muted-foreground text-xs">Score</p>
                           <Badge variant={route.overallScore > 7 ? 'default' : route.overallScore > 4 ? 'secondary' : 'destructive'}>
                            {route.overallScore}/10
                           </Badge>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">Book Now</Button>
                </CardFooter>
              </Card>
            ))
          ) : (
            <p>No routes found. Please try different locations.</p>
          )}
        </div>
      )}
    </div>
  );
}

export function RoutePlannerForm() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <RoutePlannerFormComponent />
    </React.Suspense>
  );
}
