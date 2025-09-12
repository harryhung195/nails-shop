import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, Twitter, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div className="col-span-2 lg:col-span-2">
             <Link href="/" className="flex items-center space-x-2 mb-4">
                <Sparkles className="h-6 w-6 text-primary" />
                <span className="font-bold sm:inline-block font-headline text-lg">
                GlistenFind
                </span>
            </Link>
            <p className="text-muted-foreground mb-4 max-w-xs">Your guide to the best nail salons. Discover, book, and shine.</p>
            <div className="flex space-x-4">
                <Link href="#" aria-label="Twitter"><Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" /></Link>
                <Link href="#" aria-label="Instagram"><Instagram className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" /></Link>
                <Link href="#" aria-label="Facebook"><Facebook className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" /></Link>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Popular Locations</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Melbourne</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Sydney</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Brisbane</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Perth</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Nail Salons</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Hair Salons</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Spas</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Barbershops</Link></li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-2">
            <h3 className="font-semibold mb-4">Subscribe to our newsletter</h3>
            <p className="text-muted-foreground mb-4">Get the latest deals and news straight to your inbox.</p>
            <form className="flex space-x-2">
              <Input type="email" placeholder="Your email address" className="bg-white" />
              <Button type="submit">Subscribe</Button>
            </form>
            <div className="flex space-x-4 mt-6">
                <Button variant="outline" className="bg-white">App Store</Button>
                <Button variant="outline" className="bg-white">Google Play</Button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">&copy; {new Date().getFullYear()} GlistenFind. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0 text-sm">
                <Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link>
                <Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
