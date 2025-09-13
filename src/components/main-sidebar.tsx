

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  Map,
  Ticket,
  Package,
  Wallet,
  Compass,
  HelpCircle,
  Bell,
  Languages,
  Siren,
  Loader2,
  Waypoints,
  User,
  Settings,
} from 'lucide-react';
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
import { Logo } from './logo';
import { ThemeToggle } from './theme-toggle';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from './ui/dropdown-menu';
import { useLanguage } from '@/context/language-context';
import translations from '@/lib/translations';


const menuItems = [
  { href: '/', label: 'Route Planner', icon: Map },
  { href: '/bookings', label: 'My Bookings', icon: Ticket },
  { href: '/tickets', label: 'Ticket Wallet', icon: Wallet },
  { href: '/logistics', label: 'Logistics', icon: Package },
  { href: '/explore', label: 'Explore Places', icon: Compass },
  { href: '/tracking', label: 'Live Tracking', icon: Waypoints },
];

const languageNames: { [key: string]: string } = {
  en: "English",
  es: "Spanish",
  bn: "Bengali",
  hi: "Hindi",
  zh: "Chinese",
  ar: "Arabic",
};

export function MainSidebar() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [isEmergency, setIsEmergency] = useState(false);
  const { toast } = useToast();
  const { isMobile, setOpenMobile } = useSidebar();

  const handleLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };


  const languageOptions = Object.keys(translations) as (keyof typeof translations)[];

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
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} onClick={handleLinkClick}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={t(item.label)}
                >
                  <item.icon />
                  <span>{t(item.label)}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarSeparator />
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/profile" onClick={handleLinkClick}>
              <SidebarMenuButton
                isActive={pathname === '/profile'}
                tooltip={t('Profile')}
              >
                <User />
                <span>{t('Profile')}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/settings" onClick={handleLinkClick}>
              <SidebarMenuButton
                isActive={pathname === '/settings'}
                tooltip={t('Settings')}
              >
                <Settings />
                <span>{t('Settings')}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
            <SidebarMenuItem>
                <Link href="/notifications" onClick={handleLinkClick}>
                    <SidebarMenuButton
                    isActive={pathname === '/notifications'}
                    tooltip={t('Notifications')}
                    >
                    <Bell />
                    <span>{t('Notifications')}</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/support" onClick={handleLinkClick}>
              <SidebarMenuButton
                isActive={pathname === '/support'}
                tooltip={t('Help & Support')}
              >
                <HelpCircle />
                <span>{t('Help & Support')}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter className="flex flex-col gap-2 p-2">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" className="w-full gap-2 group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:aspect-square" disabled={isEmergency}>
              {isEmergency ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="group-data-[collapsible=icon]:hidden">Contacting...</span>
                </>
              ) : (
                <>
                  <Siren className="h-4 w-4" />
                  <span className="group-data-[collapsible=icon]:hidden">Emergency SOS</span>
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

        <div className="flex w-full items-center justify-center gap-1 group-data-[collapsible=icon]:flex-col">
            <Link href="/notifications" className="w-full group-data-[collapsible=icon]:w-auto">
                <Button variant="ghost" size="icon" aria-label={t('Notifications')} className="w-full group-data-[collapsible=icon]:w-auto">
                    <Bell />
                </Button>
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                 <Button variant="ghost" size="icon" aria-label={t('Language')} className="w-full group-data-[collapsible=icon]:w-auto">
                    <Languages />
                  </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{t('Language')}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {languageOptions.map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onSelect={() => setLanguage(lang)}
                    className={language === lang ? 'bg-accent' : ''}
                  >
                    {languageNames[lang]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="w-full group-data-[collapsible=icon]:w-auto">
              <ThemeToggle />
            </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
