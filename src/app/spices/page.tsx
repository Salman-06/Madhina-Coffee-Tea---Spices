
import ProductCard from '@/components/product-card';
import { products } from '@/lib/products';

export default function SpicesPage() {
  const spiceProducts = products.filter(
    (product) => product.category === 'Spices'
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center font-headline mb-8">
        Our Spice Rack
      </h1>
       <p className="text-center max-w-3xl mx-auto text-muted-foreground mb-12">
        Elevate your cooking with our selection of aromatic and flavorful spices. From everyday essentials to exotic finds, our spices are sourced for their potency and freshness.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {spiceProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
