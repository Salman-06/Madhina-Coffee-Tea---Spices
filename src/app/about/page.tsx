
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="bg-card">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">About Madhina Marketplace</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Founded on a passion for authentic flavors, Madhina Marketplace is a family-owned business dedicated to bringing you the highest quality coffee, tea, and spices from around the world.
            </p>
            <p className="mt-4 text-muted-foreground">
              Our journey began with a simple mission: to share the rich, traditional tastes that we grew up with. We believe that a great meal or a perfect cup of coffee starts with the finest ingredients. That's why we meticulously source our products from trusted farmers and producers who share our commitment to quality and sustainability.
            </p>
            <p className="mt-4 text-muted-foreground">
              From the misty mountains where our coffee beans are grown, to the sun-drenched fields of our spice farms, every product tells a story. We invite you to explore our collections and discover the taste of tradition.
            </p>
          </div>
          <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-xl">
            <Image 
              src="https://images.unsplash.com/photo-1593490755898-b6f1d8e637cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxUZWElMjBGYWN0b3J5fGVufDB8fHx8MTc1NTI3NDkxMXww&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="A collage of spices, tea leaves, and coffee beans" 
              fill
              className="object-cover"
              data-ai-hint="tea factory"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
