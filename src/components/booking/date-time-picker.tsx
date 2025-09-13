import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { cn, formatTime } from '@/lib/utils';
import type { TimeSlot } from '@/lib/booking-data';

interface DateTimePickerProps {
  timeSlots: TimeSlot[];
  selectedDate?: Date;
  onDateChange: (date?: Date) => void;
  selectedTime: TimeSlot | null;
  onTimeChange: (time: TimeSlot) => void;
}

export default function DateTimePicker({
  timeSlots,
  selectedDate,
  onDateChange,
  selectedTime,
  onTimeChange,
}: DateTimePickerProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Select Date & Time</CardTitle>
        <CardDescription>Choose an available slot that works for you.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={onDateChange}
            className="rounded-md border"
            disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
          />
        </div>
        <div className="flex flex-col">
            <h3 className="text-sm font-medium mb-2">Available Times</h3>
            <ScrollArea className="flex-grow">
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {timeSlots.map((slot) => (
                <Button
                    key={slot.id}
                    variant={selectedTime?.id === slot.id ? 'default' : 'outline'}
                    onClick={() => onTimeChange(slot)}
                    disabled={!slot.available}
                    className={cn(
                        "bg-white",
                        selectedTime?.id === slot.id && "bg-purple-600 text-white hover:bg-purple-700",
                        !slot.available && "bg-gray-100 text-gray-400 cursor-not-allowed"
                    )}
                >
                    {formatTime(slot.time)}
                </Button>
                ))}
            </div>
            <ScrollBar orientation="vertical" />
            </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
