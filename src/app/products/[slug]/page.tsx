
"use client"; 

import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Rating from '@/components/ui/rating';
import ProductCard from '@/components/product-card';
import { useState, useEffect, use } from 'react';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart } from 'lucide-react';

// This is a client component but it receives server-side props
export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const resolvedParams = use(params);
  const product = products.find((p) => p.slug === resolvedParams.slug);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);


  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
    
  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    toast({
      title: 'Added to cart',
      description: `${quantity} x ${product.name} has been added to your cart.`,
    });
  };

  if (!isMounted) {
    return null; // Or a loading spinner
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-lg shadow-lg">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={`${product.category.toLowerCase()} product detail`}
            />
          </div>
          {/* Gallery could be implemented here */}
        </div>
        <div>
          <h1 className="text-4xl font-bold font-headline">{product.name}</h1>
          <div className="mt-4 flex items-center gap-4">
            <Rating rating={product.rating} />
            <span className="text-muted-foreground">({product.reviewsCount} reviews)</span>
          </div>
          <p className="mt-4 text-3xl font-bold text-primary">₹{product.price.toFixed(2)}</p>
          <p className="mt-4 text-muted-foreground">{product.description}</p>
          
          <div className="mt-8 flex items-center gap-4">
            <Input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="w-20 h-10"
              min="1"
            />
            <Button size="lg" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
      
      <div className="mt-16">
        <Tabs defaultValue="description">
          <TabsList>
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="prose max-w-none dark:prose-invert mt-4">
            <p>{product.longDescription}</p>
          </TabsContent>
          <TabsContent value="ingredients" className="prose max-w-none dark:prose-invert mt-4">
            <ul>
              {product.ingredients.map((ingredient, i) => <li key={i}>{ingredient}</li>)}
            </ul>
          </TabsContent>
          <TabsContent value="reviews" className="mt-4">
            <p>Customer reviews will be shown here.</p>
          </TabsContent>
        </Tabs>
      </div>

      <div className="mt-16">
        <h2 className="text-3xl font-bold text-center font-headline">You Might Also Like</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
