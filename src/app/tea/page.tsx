
import ProductCard from '@/components/product-card';
import { products } from '@/lib/products';

export default function TeaPage() {
  const teaProducts = products.filter((product) => product.category === 'Tea');

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center font-headline mb-8">
        Our Tea Selection
      </h1>
       <p className="text-center max-w-3xl mx-auto text-muted-foreground mb-12">
        Explore our world of teas, from classic black and green teas to soothing herbal infusions. Each leaf is selected for its quality and flavor, promising a perfect cup every time.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {teaProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
