
"use client";

import { Button } from '@/components/ui/button';
import { products } from '@/lib/products';
import ProductCard from '@/components/product-card';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Globe, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import WhatsAppFab from '@/components/whatsapp-fab';
import Autoplay from "embla-carousel-autoplay"
import React from 'react';


const categoryItems = [
  {
    name: 'Coffee',
    href: '/coffee',
    image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxjb2ZmZWUlMjBiZWFuc3xlbnwwfHx8fDE3NTUyODMyMDF8MA&ixlib=rb-4.0.3&q=80&w=1080',
    hint: 'coffee beans',
  },
  {
    name: 'Tea',
    href: '/tea',
    image: 'https://images.unsplash.com/photo-1597318181409-cf1d8a894b59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHx0ZWEgJTIwbGVhdmVzfGVufDB8fHx8fDE3NTUyODMyMjZ8MA&ixlib=rb-4.0.3&q=80&w=1080',
    hint: 'tea leaves',
  },
  {
    name: 'Spices',
    href: '/spices',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxTcGljZXMlMjBBc3NvcnRtZW50fGVufDB8fHx8fDE3NTUyNzQxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    hint: 'spices assortment',
  },
];

const whyChooseUsItems = [
    {
        icon: Globe,
        title: 'Premium Quality Sourcing',
        description: 'We travel the globe to bring you the finest ingredients, sourced directly from trusted farmers who share our passion for excellence.'
    },
    {
        icon: Award,
        title: 'Authentic & Rich Flavors',
        description: 'Our products are carefully selected for their authentic taste and rich aromas, ensuring a genuine experience with every sip and bite.'
    },
    {
        icon: Users,
        title: 'Rooted in Family Tradition',
        description: 'As a family-owned business, we are dedicated to sharing the traditional flavors and recipes that have been cherished for generations.'
    }
]

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  )

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        <Image
          src="https://images.unsplash.com/photo-1651608154985-dcc87b27a63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHx0ZWElMjBmYWN0b3J5fGVufDB8fHx8fDE3NTUyNzYxOTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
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
        <h2 className="text-3xl font-bold text-center font-headline mb-12">
          Explore Our Collections
        </h2>
        <Carousel
          plugins={[plugin.current]}
          className="w-full max-w-6xl mx-auto"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          opts={{
            align: 'start',
            loop: true,
          }}
        >
          <CarouselContent>
            {categoryItems.map((category) => (
              <CarouselItem key={category.name} className="md:basis-1/2 lg:basis-1/3">
                <Link href={category.href} className="group">
                  <Card className="relative aspect-video w-full overflow-hidden rounded-lg transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={category.image}
                      alt={`A collection of ${category.name}`}
                      fill
                      className="object-cover brightness-75 transition-all duration-300 group-hover:brightness-90"
                      data-ai-hint={category.hint}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <h3 className="text-3xl font-bold font-headline text-white drop-shadow-lg">
                        {category.name}
                      </h3>
                    </div>
                  </Card>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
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

      <section className="bg-muted/40 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {whyChooseUsItems.map((item) => (
              <div key={item.title} className="flex flex-col items-center">
                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary/10 mb-6">
                    <item.icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-headline mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <WhatsAppFab />
    </div>
  );
}
