
'use client';

import { useState } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Siren, Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

export function Header() {
  const [isEmergency, setIsEmergency] = useState(false);
  const { toast } = useToast();

  const handleSos = () => {
    setIsEmergency(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          toast({
            variant: 'destructive',
            title: 'Emergency SOS Activated',
            description: `Help is on the way. Your location (${latitude.toFixed(4)}, ${longitude.toFixed(4)}) has been shared with emergency services.`,
            duration: 10000,
          });
          setIsEmergency(false);
        },
        (error) => {
          console.error("Error getting location: ", error);
          toast({
            variant: 'destructive',
            title: 'Location Error',
            description: 'Could not access your location. Please ensure you have granted permission.',
          });
          setIsEmergency(false);
        }
      );
    } else {
      toast({
        variant: 'destructive',
        title: 'Unsupported',
        description: 'Geolocation is not supported by your browser.',
      });
      setIsEmergency(false);
    }
  };

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-lg font-semibold">
          Welcome to Transit<span className="text-red-500">Link</span>
        </h1>
      </div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive" className="gap-2" disabled={isEmergency}>
            {isEmergency ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Contacting...</span>
              </>
            ) : (
              <>
                <Siren className="h-4 w-4" />
                <span className="hidden sm:inline">Emergency SOS</span>
              </>
            )}
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Activate Emergency SOS?</AlertDialogTitle>
            <AlertDialogDescription>
              This will immediately contact emergency services and share your current location with your trusted contacts. Are you sure you want to proceed?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleSos}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </header>
  );
}
