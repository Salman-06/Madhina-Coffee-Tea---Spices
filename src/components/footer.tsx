
import { Facebook, Instagram, Twitter } from 'lucide-react';
import Link from 'next/link';


function CompanyLogo() {
    return (
        <svg
            className="h-8 w-8 text-primary"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
        >
            <path d="M50,10 C70,10 90,30 90,50 C90,70 70,90 50,90 C30,90 10,70 10,50 C10,30 30,10 50,10 Z M50,20 C35,20 20,35 20,50 C20,65 35,80 50,80 C65,80 80,65 80,50 C80,35 65,20 50,20 Z" />
            <path d="M50,30 C55,30 60,35 60,40 C60,45 55,50 50,50 C45,50 40,45 40,40 C40,35 45,30 50,30 Z" />
            <path d="M30,60 C35,60 40,65 40,70 C40,75 35,80 30,80 C25,80 20,75 20,70 C20,65 25,60 30,60 Z" />
            <path d="M70,60 C75,60 80,65 80,70 C80,75 75,80 70,80 C65,80 60,75 60,70 C60,65 65,60 70,60 Z" />
        </svg>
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
                <span className="text-xl font-bold font-headline">Madhina Marketplace</span>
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
