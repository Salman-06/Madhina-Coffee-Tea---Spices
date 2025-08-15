
import ProductCard from '@/components/product-card';
import { products } from '@/lib/products';

export default function CoffeePage() {
  const coffeeProducts = products.filter(
    (product) => product.category === 'Coffee'
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center font-headline mb-8">
        Our Coffee Collection
      </h1>
      <p className="text-center max-w-3xl mx-auto text-muted-foreground mb-12">
        From rich, dark roasts to smooth, aromatic blends, our coffee collection is curated for connoisseurs and casual drinkers alike. Discover your new favorite brew.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {coffeeProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
