
import { Facebook, Instagram, Twitter } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';


function CompanyLogo() {
    return (
      <Image 
        src="https://placehold.co/100x100.png"
        alt="Company Logo"
        width={40}
        height={40}
        className="h-8 w-auto"
        data-ai-hint="company logo"
      />
    )
}


export default function Footer() {
  return (
    <footer className="bg-muted/40">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center space-x-2">
                <CompanyLogo />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
                Your source for the finest coffee, tea, and spices.
            </p>
            <div className="mt-6 flex space-x-6 text-muted-foreground">
                <Link href="#" className="hover:text-primary"><Facebook /></Link>
                <Link href="#" className="hover:text-primary"><Instagram /></Link>
                <Link href="#" className="hover:text-primary"><Twitter /></Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-3">
            <div>
              <p className="font-semibold font-headline">Shop</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link href="/coffee" className="text-muted-foreground hover:text-primary">Coffee</Link></li>
                <li><Link href="/tea" className="text-muted-foreground hover:text-primary">Tea</Link></li>
                <li><Link href="/spices" className="text-muted-foreground hover:text-primary">Spices</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold font-headline">About</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Our Story</Link></li>
                <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold font-headline">Support</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-primary">FAQ</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Shipping & Returns</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Madhina Marketplace. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
