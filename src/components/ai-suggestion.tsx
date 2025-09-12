import { Wand2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AiSuggestion() {
  return (
    <Card className="mb-8 bg-gradient-to-r from-purple-100 via-pink-100 to-rose-100 border-accent">
      <CardContent className="p-6 flex items-center">
        <div className="mr-4 rounded-full bg-white p-3">
          <Wand2 className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h3 className="font-headline text-lg font-semibold">AI Style Suggestions</h3>
          <p className="text-sm text-muted-foreground">
            Discover trending nail art and treatments curated just for you by our AI.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
