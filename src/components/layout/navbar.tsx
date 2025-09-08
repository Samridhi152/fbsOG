'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { BrainCircuit, Swords, Trophy, PenSquare, Lock, Menu, Code, LogOut } from 'lucide-react';
import type { ComponentProps } from 'react';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/auth-context';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const navItems = [
  { href: '/arena', label: 'Arena', icon: BrainCircuit },
  { href: '/battles', label: 'Battles', icon: Swords },
  { href: '/leaderboard', label: 'Contests', icon: Trophy },
];

const authItems = [
  { href: '/join', label: 'Join Arena', icon: PenSquare },
  { href: '/signin', label: 'Sign In', icon: Lock },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  useEffect(() => {
    setIsClient(true);
  }, []);


  const NavLink = ({ href, children, ...props }: ComponentProps<typeof Link>) => {
    const isActive = isClient && pathname === href;
    return (
      <Link
        href={href}
        className={cn(
          'flex items-center gap-2 transition-colors hover:text-primary',
          isActive ? 'text-primary font-semibold' : 'text-muted-foreground'
        )}
        {...props}
      >
        {children}
      </Link>
    );
  };

  const MobileNavLink = ({ href, children, ...props }: ComponentProps<typeof Link>) => {
    return (
      <Link href={href} className="flex items-center gap-4 py-2 text-lg font-medium" {...props}>
        {children}
      </Link>
    );
  };
  
  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <Code className="h-6 w-6 text-primary" />
          <span className="text-foreground">CodeClash Arena</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map(({ href, label, icon: Icon }) => (
            <NavLink key={href} href={href}>
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="hidden md:flex items-center gap-4">
        {isClient && !isAuthenticated ? (
          authItems.map(({ href, label, icon: Icon }) => (
            <Button key={href} variant={pathname === href ? 'default' : (href === '/join' ? 'default' : 'outline')} size="sm" asChild>
              <Link href={href}>
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            </Button>
          ))
        ) : isClient && user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={`https://i.pravatar.cc/150?u=${user?.name}`} alt={user?.name || 'User'} />
                  <AvatarFallback>{user?.name?.substring(0, 2).toUpperCase() || 'U'}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    Level {user.level}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : null}
      </div>

      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="grid gap-6 text-lg font-medium">
              <Link href="/" className="flex items-center gap-2 text-lg font-bold">
                <Code className="h-6 w-6 text-primary" />
                <span className="text-foreground">CodeClash Arena</span>
              </Link>
              {navItems.map(({ href, label, icon: Icon }) => (
                <MobileNavLink key={href} href={href}>
                  <Icon className="h-5 w-5" />
                  {label}
                </MobileNavLink>
              ))}
              <hr className="my-2 border-border/50" />
              {isClient && !isAuthenticated ? (
                 authItems.map(({ href, label, icon: Icon }) => (
                  <MobileNavLink key={href} href={href}>
                    <Icon className="h-5 w-5" />
                    {label}
                  </MobileNavLink>
                ))
              ) : isClient ? (
                <button onClick={logout} className="flex items-center gap-4 py-2 text-lg font-medium text-left">
                  <LogOut className="h-5 w-5" />
                  Sign Out
                </button>
              ) : null}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
