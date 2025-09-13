'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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
import { Loader2, ArrowRight } from 'lucide-react';
import { TransportIcon } from './transport-icon';
import { Badge } from './ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Separator } from './ui/separator';
import { CardDescription } from './ui/card';

const formSchema = z.object({
  source: z.string().min(3, { message: 'Source must be at least 3 characters.' }),
  destination: z.string().min(3, { message: 'Destination must be at least 3 characters.' }),
  preferences: z.enum(['fastest', 'cheapest', 'balanced']),
});

type FormValues = z.infer<typeof formSchema>;

export function RoutePlannerForm() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<RoutePlanningOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      source: '',
      destination: '',
      preferences: 'balanced',
    },
  });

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
            Welcome to Transit<span className="text-red-500">Link</span>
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
                      <FormControl>
                        <Input placeholder="Enter starting location" {...field} />
                      </FormControl>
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
                <CardContent className="p-6 pb-0">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <TransportIcon transportType={route.transportType} className="h-8 w-8 text-primary" />
                      <div>
                        <p className="text-lg font-semibold capitalize">
                          {route.transportType}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {route.userSentimentSummary}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <p className="font-semibold">{route.estimatedTime}</p>
                        <p className="text-muted-foreground">ETA</p>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold">₹{route.cost.toFixed(2)}</p>
                        <p className="text-muted-foreground">Cost</p>
                      </div>
                    </div>
                  </div>
                   <Separator className="my-4" />
                   <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">Overall Score</p>
                        <Badge variant={route.overallScore > 7 ? 'default' : route.overallScore > 4 ? 'secondary' : 'destructive'}
                          className="bg-accent text-accent-foreground"
                          style={{
                              backgroundColor: `hsl(var(--accent) / ${route.overallScore / 10})`
                          }}>
                          {route.overallScore}/10
                        </Badge>
                   </div>
                </CardContent>
                <CardFooter className="p-6">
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
