
"use client";

import Link from 'next/link';
import {
  Menu,
  Search,
  Sparkles,
  ChevronDown,
  Scissors,
  Droplet,
  Heart,
  MapPin,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block font-headline text-lg">
              GlistenFind
            </span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-between gap-4">
          <div className="hidden md:flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  <Sparkles className="h-4 w-4 mr-2 text-primary" />
                  Nail Salons
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Nail Salons
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Scissors className="h-4 w-4 mr-2" />
                  Hair Salons
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Heart className="h-4 w-4 mr-2" />
                  Spas
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Droplet className="h-4 w-4 mr-2" />
                  Barbershops
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  <MapPin className="h-4 w-4 mr-2 text-primary" />
                  Sunshine North
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <MapPin className="h-4 w-4 mr-2" />
                  Sunshine North
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <MapPin className="h-4 w-4 mr-2" />
                  Melbourne
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <MapPin className="h-4 w-4 mr-2" />
                  Sydney
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <MapPin className="h-4 w-4 mr-2" />
                  Brisbane
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search for services or businesses"
                className="pl-9 bg-white"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4 ml-auto">
            <nav className="hidden items-center space-x-2 md:flex">
              <Button asChild variant="ghost">
                <Link href="/sign-in">Sign in</Link>
              </Button>
              <Button asChild>
                <Link href="/sign-up">Register</Link>
              </Button>
            </nav>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col h-full">
                  <div className="border-b pb-4">
                      <Link href="/" className="flex items-center space-x-2">
                          <Sparkles className="h-6 w-6 text-primary" />
                          <span className="font-bold font-headline text-lg">GlistenFind</span>
                      </Link>
                  </div>
                  <div className="mt-auto flex flex-col space-y-2 pt-4">
                       <Button asChild variant="ghost">
                        <Link href="/sign-in">Sign in</Link>
                       </Button>
                      <Button asChild><Link href="/sign-up">Register</Link></Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
