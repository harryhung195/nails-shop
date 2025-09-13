
"use client";

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

import { salons } from '@/lib/data';
import { services, staff, timeSlots } from '@/lib/booking-data';
import type { Service, Staff, TimeSlot } from '@/lib/booking-data';

import BookingHeader from '@/components/booking/booking-header';
import ServiceSelection from '@/components/booking/service-selection';
import DateTimePicker from '@/components/booking/date-time-picker';
import StaffSelection from '@/components/booking/staff-selection';
import CustomerForm from '@/components/booking/customer-form';
import PaymentForm from '@/components/booking/payment-form';
import BookingSummary from '@/components/booking/booking-summary';

export default function BookingPage() {
  const params = useParams();
  const router = useRouter();
  const salon = salons.find((s) => s.id === params.id);

  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<TimeSlot | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(staff[0]);

  const handleServiceToggle = (service: Service) => {
    setSelectedServices((prev) =>
      prev.some((s) => s.id === service.id)
        ? prev.filter((s) => s.id !== service.id)
        : [...prev, service]
    );
  };
  
  const handleConfirmBooking = () => {
    // In a real app, you would handle form validation and submission here.
    // For this prototype, we'll navigate directly to the confirmation page.
    const bookingDetails = {
        salonName: salon?.name,
        services: selectedServices.map(s => ({name: s.name, duration: s.duration, price: s.price})),
        date: selectedDate?.toISOString(),
        time: selectedTime?.time,
        staff: { name: selectedStaff?.name, imageUrl: selectedStaff?.imageUrl },
        totalPrice: totalPrice,
        totalDuration: totalDuration,
    };

    const query = new URLSearchParams({
        booking: JSON.stringify(bookingDetails)
    }).toString();
    
    router.push(`/booking/confirmed?${query}`);
  };


  const totalDuration = selectedServices.reduce((acc, s) => acc + s.duration, 0);
  const totalPrice = selectedServices.reduce((acc, s) => acc + s.price, 0);

  if (!salon) {
    return <div>Salon not found</div>;
  }

  return (
    <div className="bg-background min-h-screen">
      <BookingHeader salonName={salon.name} />
      <main className="container mx-auto px-4 py-8 pb-48">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <ServiceSelection
              services={services}
              selectedServices={selectedServices}
              onServiceToggle={handleServiceToggle}
            />
            <DateTimePicker
              timeSlots={timeSlots}
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
              selectedTime={selectedTime}
              onTimeChange={setSelectedTime}
            />
            <StaffSelection
              staff={staff}
              selectedStaff={selectedStaff}
              onStaffSelect={setSelectedStaff}
            />
            <CustomerForm />
            <PaymentForm />
          </div>
          <div className="hidden lg:block">
            {/* This column can be used for a summary component on larger screens if needed */}
          </div>
        </div>
      </main>
      <BookingSummary
        selectedServices={selectedServices}
        selectedDate={selectedDate}
        selectedTime={selectedTime}
        selectedStaff={selectedStaff}
        totalPrice={totalPrice}
        onConfirm={handleConfirmBooking}
      />
    </div>
  );
}
