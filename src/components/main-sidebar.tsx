'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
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
} from 'lucide-react';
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
  { href: '/support', label: 'Help & Support', icon: HelpCircle },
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
  const { state } = useSidebar();


  const languageOptions = Object.keys(translations) as (keyof typeof translations)[];


  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={t(item.label)}
                >
                  <div>
                    <item.icon />
                    <span>{t(item.label)}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter className="items-center gap-4 p-4">
        <div className="flex w-full items-center justify-center gap-2 group-data-[collapsible=icon]:hidden">
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Languages />
                <span className="sr-only">{t('Language')}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {languageOptions.map((lang) => (
                 <DropdownMenuItem key={lang} onSelect={() => setLanguage(lang)}>
                  {t(languageNames[lang])}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Bell />
                <span className="sr-only">{t('Notifications')}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Your route is ready!</DropdownMenuItem>
              <DropdownMenuItem>Package delivered successfully.</DropdownMenuItem>
              <DropdownMenuItem>New message from support.</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex w-full items-center gap-3">
          <Avatar className="size-8">
            <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="User" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold">{t('User')}</span>
            <span className="text-xs text-muted-foreground">user@email.com</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}