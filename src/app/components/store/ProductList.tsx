import { Product } from '@/app/types';
import { ProductCard } from './ProductCard';
import { ContactSection } from './ContactSection';
import { Button } from '@/app/components/ui/button';
import { Home } from 'lucide-react';

interface ProductListProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onHomeClick: () => void;
}

export function ProductList({ 
  products, 
  onProductClick,
  onHomeClick,
}: ProductListProps) {
  
  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={onHomeClick}
          className="mb-6 text-base md:text-lg font-medium"
        >
          <Home className="w-5 h-5 mr-2" />
          Back to Home
        </Button>

        <div className="mb-6">
          <p className="text-gray-600">{products.length} products found</p>
        </div>
        
        {products.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-lg text-gray-600">No products match your search.</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => onProductClick(product)}
                />
              ))}
            </div>
        )}
      </div>
      
      {/* Contact Section */}
      <ContactSection />
    </>
  );
}