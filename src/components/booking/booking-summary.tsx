
import { Button } from '@/components/ui/button';
import type { Service, Staff, TimeSlot } from '@/lib/booking-data';
import { formatDate, formatTime } from '@/lib/utils';
import { Calendar, Clock, User, Tag, DollarSign } from 'lucide-react';

interface BookingSummaryProps {
  selectedServices: Service[];
  selectedDate?: Date;
  selectedTime: TimeSlot | null;
  selectedStaff: Staff | null;
  totalPrice: number;
  onConfirm: () => void;
}

export default function BookingSummary({
  selectedServices,
  selectedDate,
  selectedTime,
  selectedStaff,
  totalPrice,
  onConfirm,
}: BookingSummaryProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-white shadow-t-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="mb-4 md:mb-0 md:flex md:items-center md:gap-6">
            <div className="flex items-center gap-4 overflow-x-auto pb-2 md:pb-0">
               {selectedServices.length > 0 ? (
                selectedServices.map(s => (
                  <div key={s.id} className="flex items-center gap-2 text-sm whitespace-nowrap">
                    <Tag className="h-4 w-4 text-primary" />
                    <span>{s.name}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No services selected</p>
              )}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
              {selectedDate && (
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(selectedDate)}</span>
                </div>
              )}
              {selectedTime && (
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{formatTime(selectedTime.time)}</span>
                </div>
              )}
              {selectedStaff && (
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{selectedStaff.name}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-xl font-bold">${totalPrice.toFixed(2)}</p>
            </div>
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 w-full md:w-auto" onClick={onConfirm}>
              Confirm Booking
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
