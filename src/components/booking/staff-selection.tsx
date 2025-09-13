import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { StarRating } from '@/components/star-rating';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import type { Staff } from '@/lib/booking-data';

interface StaffSelectionProps {
  staff: Staff[];
  selectedStaff: Staff | null;
  onStaffSelect: (staff: Staff) => void;
}

export default function StaffSelection({
  staff,
  selectedStaff,
  onStaffSelect,
}: StaffSelectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Select a Specialist</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedStaff?.id}
          onValueChange={(id) => {
            const selected = staff.find((s) => s.id === id);
            if (selected) {
              onStaffSelect(selected);
            }
          }}
        >
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex space-x-4 pb-4">
              {staff.map((member) => (
                <Label
                  key={member.id}
                  htmlFor={member.id}
                  className="flex-shrink-0 w-48"
                >
                  <Card className="cursor-pointer hover:border-primary transition-colors">
                    <CardContent className="p-4 flex flex-col items-center text-center">
                      <div className="relative h-20 w-20 mb-3">
                        <Image
                          src={member.imageUrl}
                          alt={member.name}
                          fill
                          className="rounded-full object-cover"
                        />
                      </div>
                      <h4 className="font-semibold">{member.name}</h4>
                      <p className="text-xs text-muted-foreground">{member.expertise}</p>
                      <StarRating rating={member.rating} className="mt-1" />
                      <p className="text-xs text-muted-foreground mt-1">{member.experience} years</p>
                      <RadioGroupItem value={member.id} id={member.id} className="mt-3" />
                    </CardContent>
                  </Card>
                </Label>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
