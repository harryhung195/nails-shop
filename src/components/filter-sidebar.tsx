
"use client";

import { useState } from 'react';
import { Star, X } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from './ui/scroll-area';
import type { BusinessType } from '@/lib/types';


const serviceTypes = {
  'Nail Salons': [
    'Manicure',
    'Pedicure',
    'Gel Nails',
    'Acrylics',
    'Nail Art',
    'Dip Powder',
  ],
  'Hair Salons': [
    'Cut & Blow Dry',
    'Hair Coloring',
    'Highlights',
    'Perms',
    'Hair Treatments',
  ],
  'Beauty Salons': [
    'Facials',
    'Waxing',
    'Lash Lifts',
    'Eyebrow Tinting',
    'Makeup',
  ],
  'Barbershops': [
    'Haircuts',
    'Beard Trimming',
    'Shaving',
    'Styling',
  ],
  'Massage': [
    'Deep Tissue',
    'Swedish Massage',
    'Hot Stone',
    'Remedial Massage',
    'Relaxation Massage',
  ],
  'Spas': [
    'Sauna',
    'Steam Room',
    'Hydrotherapy',
    'Body Wraps',
  ],
};

interface FilterSidebarProps {
  isMobile?: boolean;
  businessType: BusinessType;
}

export default function FilterSidebar({ isMobile = false, businessType }: FilterSidebarProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const currentServiceTypes = serviceTypes[businessType];

  const content = (
    <>
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-lg font-headline font-semibold">Filters</h2>
        <Button variant="ghost" size="sm">
          Clear all
          <X className="ml-2 h-4 w-4" />
        </Button>
      </div>

      <Accordion type="multiple" defaultValue={['sort', 'price', 'services']} className="w-full px-4">
        <AccordionItem value="sort">
          <AccordionTrigger>Sort by</AccordionTrigger>
          <AccordionContent>
            <Select defaultValue="popular">
              <SelectTrigger className="w-full bg-white">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Popular</SelectItem>
                <SelectItem value="rating">Top Rated</SelectItem>
                <SelectItem value="distance">Distance</SelectItem>
              </SelectContent>
            </Select>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="price">
          <AccordionTrigger>Price range</AccordionTrigger>
          <AccordionContent className="pt-4">
            <Slider defaultValue={[50]} max={100} step={1} />
            <div className="mt-2 flex justify-between text-sm text-muted-foreground">
              <span>$0</span>
              <span>$100+</span>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="services">
          <AccordionTrigger>Service types</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2 pt-2">
              {currentServiceTypes.map((service) => (
                <div key={service} className="flex items-center space-x-2">
                  <Checkbox id={service} />
                  <Label htmlFor={service} className="font-normal">
                    {service}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="date">
          <AccordionTrigger>Available dates</AccordionTrigger>
          <AccordionContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md"
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="offers">
          <AccordionTrigger>Special offers</AccordionTrigger>
          <AccordionContent>
            <div className="flex items-center space-x-2 pt-2">
              <Switch id="special-offers" />
              <Label htmlFor="special-offers">Show only businesses with offers</Label>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="rating">
          <AccordionTrigger>Rating</AccordionTrigger>
          <AccordionContent>
             <div className="flex space-x-1 pt-2">
                {[5, 4, 3, 2, 1].map(rating => (
                    <Button key={rating} variant="outline" size="sm" className="flex-1 bg-white">
                        {rating} <Star className="ml-1 h-3 w-3 fill-yellow-400 text-yellow-400"/>
                    </Button>
                ))}
            </div>
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </>
  );

  if (isMobile) {
    return <ScrollArea className="h-full w-full">{content}</ScrollArea>
  }

  return (
    <Card className="sticky top-24">
      <CardContent className="p-0">{content}</CardContent>
    </Card>
  );
}
