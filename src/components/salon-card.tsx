
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Sparkles } from 'lucide-react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Salon } from '@/lib/types';
import { StarRating } from './star-rating';

interface SalonCardProps {
  salon: Salon;
}

export default function SalonCard({ salon }: SalonCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={salon.imageUrl}
            alt={`Photo of ${salon.name}`}
            fill
            className="object-cover"
            data-ai-hint={salon.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="mb-2 text-xl font-headline">
          <Link href={`/booking/${salon.id}`} className="hover:text-primary transition-colors">{salon.name}</Link>
        </CardTitle>
        <div className="mb-2 flex items-center gap-2">
          <StarRating rating={salon.rating} />
          <span className="text-sm text-muted-foreground">({salon.reviewCount} reviews)</span>
        </div>
        <div className="mb-4 flex items-center text-sm text-muted-foreground">
          <MapPin className="mr-1.5 h-4 w-4 flex-shrink-0" />
          <span>{salon.location}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {salon.services.map((service) => (
            <Badge key={service} variant="secondary" className="font-normal">
              {service}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
         <div className="flex w-full items-center justify-between">
            <span className="text-sm text-muted-foreground">{salon.distance}</span>
            <Button asChild>
                <Link href={`/booking/${salon.id}`}>Book Now</Link>
            </Button>
         </div>
      </CardFooter>
    </Card>
  );
}
