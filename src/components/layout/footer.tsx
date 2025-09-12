import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, Twitter, Instagram, Facebook, Apple } from 'lucide-react';

const GooglePlayIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" {...props}>
        <path fill="#4CAF50" d="M316.5 261.3l-105.3 105.3 194.3 112.2c2.4-1.3 4.8-2.7 7-4.3l-96-213.2z" />
        <path fill="#F44336" d="M412.3 36.3L96.8 249.5l219.7 11.8 95.8-225z" />
        <path fill="#FFC107" d="M96.8 249.5l-95 54.3c2.4 4.3 5.4 8.4 8.9 12.2l86.1-66.5z" />
        <path fill="#2196F3" d="M316.5 261.3L96.8 249.5l-86.1 66.5c-21.7-44.5-21.7-95.3 0-139.8L96.8 249.5z" />
    </svg>
);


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
                <Button variant="outline" className="bg-white flex items-center gap-2">
                    <Apple className="h-5 w-5"/> 
                    <div>
                        <p className="text-xs -mb-1">Download on the</p>
                        <p className="font-semibold">App Store</p>
                    </div>
                </Button>
                <Button variant="outline" className="bg-white flex items-center gap-2">
                    <GooglePlayIcon className="h-5 w-5" />
                    <div>
                        <p className="text-xs -mb-1">GET IT ON</p>
                        <p className="font-semibold">Google Play</p>
                    </div>
                </Button>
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