
import { Button } from '@/components/ui/button';
import { products } from '@/lib/products';
import ProductCard from '@/components/product-card';
import Image from 'next/image';
import Link from 'next/link';
import { Coffee, Sprout, Leaf } from 'lucide-react';
import type { Icon } from 'lucide-react';

const categoryItems: { name: string; href: string; icon: Icon }[] = [
  { name: 'Coffee', href: '/coffee', icon: Coffee },
  { name: 'Tea', href: '/tea', icon: Leaf },
  { name: 'Spices', href: '/spices', icon: Sprout },
];

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        <Image
          src="https://images.unsplash.com/photo-1651608154985-dcc87b27a63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHx0ZWElMjBmYWN0b3J5fGVufDB8fHx8MTc1NTI3NjE5N3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Lush tea plantation factory"
          layout="fill"
          objectFit="cover"
          className="brightness-50"
          data-ai-hint="tea factory"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-7xl font-bold font-headline text-primary-foreground drop-shadow-lg">
            Savor the Authenticity of Tradition
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90 drop-shadow-md">
            Discover the finest selection of coffee, tea, and spices, sourced with care and delivered with passion.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/coffee">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center font-headline">
          Explore Our Collections
        </h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {categoryItems.map((category) => (
            <Link href={category.href} key={category.name} className="group">
              <Card className="flex flex-col items-center p-8 transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-2 bg-card">
                <category.icon className="w-16 h-16 text-primary" />
                <h3 className="mt-4 text-xl font-semibold font-headline">{category.name}</h3>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center font-headline">
          Featured Products
        </h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

// Dummy Card component for structure
const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className}`}>
    {children}
  </div>
);
