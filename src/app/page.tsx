
"use client";

import { useState } from 'react';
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
import { salons, hairSalons, beautySalons, massageSalons, barbershops, spas } from '@/lib/data';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import FilterSidebar from '@/components/filter-sidebar';
import SalonCard from '@/components/salon-card';
import AiSuggestion from '@/components/ai-suggestion';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import MapView from '@/components/map-view';
import type { BusinessType, Salon } from '@/lib/types';


export default function Home() {
  const [isMapOpen, setMapOpen] = useState(false);
  const [businessType, setBusinessType] = useState<BusinessType>('Nail Salons');
  const [sortBy, setSortBy] = useState('popular');

  const onBusinessTypeChange = (type: BusinessType) => {
    setBusinessType(type);
  };

  const getCurrentSalons = () => {
    switch (businessType) {
      case 'Nail Salons':
        return salons;
      case 'Hair Salons':
        return hairSalons;
      case 'Beauty Salons':
        return beautySalons;
      case 'Massage':
        return massageSalons;
      case 'Barbershops':
        return barbershops;
       case 'Spas':
        return spas;
      default:
        return salons;
    }
  }

  const sortSalons = (salons: Salon[]) => {
    switch (sortBy) {
      case 'rating':
        return [...salons].sort((a, b) => b.rating - a.rating);
      case 'distance':
        return [...salons].sort((a, b) => {
            const distA = parseFloat(a.distance.split(' ')[0]);
            const distB = parseFloat(b.distance.split(' ')[0]);
            return distA - distB;
        });
      case 'popular':
      default:
         return [...salons].sort((a, b) => b.reviewCount - a.reviewCount);
    }
  };

  const currentSalons = sortSalons(getCurrentSalons());
  const pageTitle = `${businessType} in Sunshine North`;
  const exploreCount = currentSalons.length;


  return (
    <div className="flex min-h-screen flex-col">
      <Header onBusinessTypeChange={onBusinessTypeChange} />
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
              {pageTitle}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Explore {exploreCount} {businessType.toLowerCase()} in Sunshine North, Melbourne with prices, reviews and availability.
            </p>
          </section>

          {/* AI Suggestion */}
          <AiSuggestion />

          {/* Top Filters & Mobile Filter Trigger */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="hidden items-center gap-2 sm:flex">
                <Select defaultValue={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px] bg-white">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Popular</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="distance">Distance</SelectItem>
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
                  <FilterSidebar isMobile businessType={businessType} />
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            <aside className="hidden lg:col-span-1 lg:block">
              <FilterSidebar businessType={businessType} />
            </aside>

            <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-3">
              {currentSalons.map((salon) => (
                <SalonCard key={salon.id} salon={salon} />
              ))}
            </section>
          </div>
        </div>
      </main>
      <Footer />
      <MapView open={isMapOpen} onOpenChange={setMapOpen} salons={currentSalons}/>
    </div>
  );
}
