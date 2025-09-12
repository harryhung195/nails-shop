"use client";

import { useState } from 'react';
import Image from 'next/image';
import {
  ChevronRight,
  Map,
  SlidersHorizontal,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { salons } from '@/lib/data';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import FilterSidebar from '@/components/filter-sidebar';
import SalonCard from '@/components/salon-card';
import AiSuggestion from '@/components/ai-suggestion';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import MapView from '@/components/map-view';

export default function Home() {
  const [isMapOpen, setMapOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Hero Section */}
          <section className="mb-8">
            <div className="text-sm text-muted-foreground">
              <span className="hover:underline">Australia</span>
              <ChevronRight className="mx-1 inline-block h-4 w-4" />
              <span className="hover:underline">Melbourne</span>
              <ChevronRight className="mx-1 inline-block h-4 w-4" />
              <span>Sunshine North</span>
            </div>
            <h1 className="mt-2 font-headline text-4xl font-bold tracking-tight md:text-5xl">
              Nail Salons in Sunshine North
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Explore 15 nail salons in Sunshine North, Melbourne with prices, reviews and availability.
            </p>
          </section>

          {/* AI Suggestion */}
          <AiSuggestion />

          {/* Top Filters & Mobile Filter Trigger */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="hidden items-center gap-2 sm:flex">
                <Select defaultValue="popular">
                  <SelectTrigger className="w-[180px] bg-white">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Popular</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline" className="hidden sm:inline-flex bg-white" onClick={() => setMapOpen(true)}>
                <Map className="mr-2 h-4 w-4" />
                View on map
              </Button>
            </div>
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="bg-white">
                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] p-0">
                  <FilterSidebar isMobile />
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            <aside className="hidden lg:col-span-1 lg:block">
              <FilterSidebar />
            </aside>

            <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-3">
              {salons.map((salon) => (
                <SalonCard key={salon.id} salon={salon} />
              ))}
            </section>
          </div>
        </div>
      </main>
      <Footer />
      <MapView open={isMapOpen} onOpenChange={setMapOpen} />
    </div>
  );
}
