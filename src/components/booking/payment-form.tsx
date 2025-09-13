import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock } from 'lucide-react';

export default function PaymentForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Details</CardTitle>
        <CardDescription>Enter your card information to secure your booking.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="card-name">Cardholder Name</Label>
          <Input id="card-name" placeholder="Jane Doe" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="card-number">Card Number</Label>
          <Input id="card-number" placeholder="•••• •••• •••• ••••" required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="expiry-date">Expiration Date</Label>
            <Input id="expiry-date" placeholder="MM/YY" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cvc">CVC</Label>
            <Input id="cvc" placeholder="123" required />
          </div>
        </div>
        <div className="flex items-center text-xs text-muted-foreground pt-2">
            <Lock className="w-3 h-3 mr-1.5" />
            Your payment information is encrypted and secure.
        </div>
      </CardContent>
    </Card>
  );
}
