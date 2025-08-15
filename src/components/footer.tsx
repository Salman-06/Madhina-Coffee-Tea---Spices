
import { Facebook, Instagram, Twitter } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';


function CompanyLogo() {
    return (
      <Image 
        src="/logo.jpeg"
        alt="Company Logo"
        width={150}
        height={150}
        className="h-20 w-auto"
        data-ai-hint="company logo"
      />
    )
}


export default function Footer() {
  return (
    <footer className="relative bg-muted/40 text-white">
        <Image
            src="https://images.unsplash.com/photo-1511920183359-b1a91523a635?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxjb2ZmZWUlMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc1NTI4MDI4N3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Coffee beans background"
            layout="fill"
            objectFit="cover"
            className="z-0"
            data-ai-hint="coffee background"
        />
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <div className="relative z-20 container mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div>
                <Link href="/" className="flex items-center space-x-2">
                    <CompanyLogo />
                </Link>
                <p className="mt-4 max-w-xs text-sm text-gray-300">
                    Your source for the finest coffee, tea, and spices.
                </p>
                <div className="mt-6 flex space-x-6 text-gray-300">
                    <Link href="#" className="hover:text-primary"><Facebook /></Link>
                    <Link href="#" className="hover:text-primary"><Instagram /></Link>
                    <Link href="#" className="hover:text-primary"><Twitter /></Link>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-3">
                <div>
                <p className="font-semibold font-headline text-white">Shop</p>
                <ul className="mt-4 space-y-2 text-sm">
                    <li><Link href="/coffee" className="text-gray-300 hover:text-primary">Coffee</Link></li>
                    <li><Link href="/tea" className="text-gray-300 hover:text-primary">Tea</Link></li>
                    <li><Link href="/spices" className="text-gray-300 hover:text-primary">Spices</Link></li>
                </ul>
                </div>
                <div>
                <p className="font-semibold font-headline text-white">About</p>
                <ul className="mt-4 space-y-2 text-sm">
                    <li><Link href="/about" className="text-gray-300 hover:text-primary">About Us</Link></li>
                    <li><Link href="#" className="text-gray-300 hover:text-primary">Our Story</Link></li>
                    <li><Link href="/contact" className="text-gray-300 hover:text-primary">Contact</Link></li>
                </ul>
                </div>
                <div>
                <p className="font-semibold font-headline text-white">Support</p>
                <ul className="mt-4 space-y-2 text-sm">
                    <li><Link href="#" className="text-gray-300 hover:text-primary">FAQ</Link></li>
                    <li><Link href="#" className="text-gray-300 hover:text-primary">Shipping & Returns</Link></li>
                    <li><Link href="#" className="text-gray-300 hover:text-primary">Privacy Policy</Link></li>
                </ul>
                </div>
            </div>
            </div>
            <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Madhina Marketplace. All rights reserved.</p>
            </div>
        </div>
    </footer>
  );
}
