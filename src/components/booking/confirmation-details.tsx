
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Receipt } from 'lucide-react';

interface ConfirmationDetailsProps {
    referenceNumber: string;
}

export default function ConfirmationDetails({ referenceNumber }: ConfirmationDetailsProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger>View Booking Details</AccordionTrigger>
        <AccordionContent className="space-y-3 pt-2">
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Booking Reference</span>
                <span className="font-mono text-sm">{referenceNumber}</span>
            </div>
             <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Payment Status</span>
                <Badge variant="secondary">Pay at venue</Badge>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Digital Receipt</span>
                <button className="text-primary hover:underline text-sm flex items-center"><Receipt className="w-4 h-4 mr-1"/> View Receipt</button>
            </div>
             <div className="text-xs text-muted-foreground pt-2">
                By booking, you agree to the salon's terms and cancellation policy.
            </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
