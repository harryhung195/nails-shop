
'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Calendar, Clock, Home, Receipt, User, Tag, Info } from 'lucide-react';
import Image from 'next/image';
import { formatDate, formatTime } from '@/lib/utils';
import SuccessAnimation from '@/components/booking/success-animation';
import ConfirmationDetails from '@/components/booking/confirmation-details';

function BookingConfirmationContent() {
  const searchParams = useSearchParams();
  const bookingParam = searchParams.get('booking');
  
  if (!bookingParam) {
    // Handle case where booking data is not available
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold text-destructive">Booking details not found.</h2>
        <p className="text-muted-foreground">There was an error retrieving your booking information.</p>
        <Button asChild className="mt-4">
            <Link href="/">Return to Home</Link>
        </Button>
      </div>
    );
  }

  const booking = JSON.parse(bookingParam);

  const totalDuration = booking.totalDuration;
  
  const QrCode = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-qr-code"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16h.01"/><path d="M16 12h.01"/><path d="M21 12h.01"/></svg>
  );


  return (
    <div className="bg-background min-h-screen">
       <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
         <div className="container mx-auto flex h-16 items-center px-4">
            <h1 className="font-headline text-xl font-bold">Booking Confirmed!</h1>
         </div>
       </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="overflow-hidden shadow-lg">
            <CardContent className="p-6 text-center">
              <SuccessAnimation />
              <h2 className="text-2xl font-bold text-primary mb-2">Thank you for your booking!</h2>
              <p className="text-muted-foreground">Your appointment at <span className="font-semibold">{booking.salonName}</span> is confirmed.</p>
              <p className="text-sm text-muted-foreground mt-2">Booking Reference: <span className="font-mono bg-muted px-2 py-1 rounded-md">BKN-1A2B3C4D</span></p>
            </CardContent>

            <Separator />

            <CardContent className="p-6">
              <h3 className="font-headline text-lg font-semibold mb-4">Appointment Details</h3>
              <div className="space-y-4">
                 <div className="flex justify-between items-start">
                    <span className="font-semibold text-muted-foreground flex items-center"><Tag className="w-4 h-4 mr-2"/> Services</span>
                    <div className="text-right">
                    {booking.services.map((s: any, index: number) => (
                        <div key={index}>
                            <p>{s.name} ({s.duration} min)</p>
                            <p className="text-sm text-muted-foreground">${s.price.toFixed(2)}</p>
                        </div>
                    ))}
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <span className="font-semibold text-muted-foreground flex items-center"><Calendar className="w-4 h-4 mr-2"/> Date</span>
                    <span className="font-medium">{formatDate(new Date(booking.date))}</span>
                </div>

                <div className="flex justify-between items-center">
                    <span className="font-semibold text-muted-foreground flex items-center"><Clock className="w-4 h-4 mr-2"/> Time</span>
                    <span className="font-medium">{formatTime(booking.time)}</span>
                </div>

                <div className="flex justify-between items-center">
                    <span className="font-semibold text-muted-foreground flex items-center"><User className="w-4 h-4 mr-2"/> Specialist</span>
                    <div className="flex items-center gap-2">
                        <Image src={booking.staff.imageUrl} alt={booking.staff.name} width={24} height={24} className="rounded-full" />
                        <span className="font-medium">{booking.staff.name}</span>
                    </div>
                </div>

                <Separator />
                
                <div className="flex justify-between items-center text-lg">
                    <span className="font-bold">Total</span>
                    <div className="text-right">
                        <p className="font-bold">${booking.totalPrice.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">{totalDuration} min</p>
                    </div>
                </div>
              </div>
            </CardContent>
            
            <Separator />

            <CardContent className="p-6 space-y-4">
                <Button className="w-full" size="lg"><Calendar className="mr-2"/> Add to Calendar</Button>
                <ConfirmationDetails referenceNumber="BKN-1A2B3C4D" />
                <Button asChild variant="outline" className="w-full" size="lg"><Link href="/"><Home className="mr-2"/> Return to Home</Link></Button>
            </CardContent>

             <Separator />

            <CardContent className="p-6 text-sm text-muted-foreground space-y-4">
                <div className="flex items-start">
                    <Info className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                    <p>A confirmation email with all the details has been sent to your email address. You can contact <span className="font-semibold">{booking.salonName}</span> directly for any questions.</p>
                </div>
                 <div className="flex items-start">
                    <Info className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                    <p>Cancellations or modifications must be made at least 24 hours in advance. Please refer to the salon's policy for more details.</p>
                </div>
            </CardContent>
            
            <div className="flex justify-center pb-6">
                <QrCode/>
            </div>

          </Card>
        </div>
      </main>
    </div>
  );
}

export default function BookingConfirmationPage() {
    return (
        <Suspense fallback={<div>Loading booking details...</div>}>
            <BookingConfirmationContent />
        </Suspense>
    )
}
