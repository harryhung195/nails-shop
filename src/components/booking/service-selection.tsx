import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Service, ServiceCategory } from '@/lib/booking-data';

interface ServiceSelectionProps {
  services: ServiceCategory[];
  selectedServices: Service[];
  onServiceToggle: (service: Service) => void;
}

export default function ServiceSelection({
  services,
  selectedServices,
  onServiceToggle,
}: ServiceSelectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Select Services</CardTitle>
        <CardDescription>Choose one or more services for your appointment.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72 w-full">
          <div className="space-y-4">
            {services.map((category) => (
              <div key={category.categoryName}>
                <h3 className="text-lg font-semibold mb-2">{category.categoryName}</h3>
                <div className="space-y-3">
                  {category.items.map((service) => (
                    <div
                      key={service.id}
                      className="flex items-start justify-between p-3 rounded-md border"
                    >
                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id={service.id}
                          checked={selectedServices.some((s) => s.id === service.id)}
                          onCheckedChange={() => onServiceToggle(service)}
                          className="mt-1"
                        />
                        <div>
                          <Label htmlFor={service.id} className="font-medium text-base">
                            {service.name}
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            {service.duration} min
                          </p>
                        </div>
                      </div>
                      <p className="font-semibold text-base">${service.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
