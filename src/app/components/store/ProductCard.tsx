import { Product } from '@/app/types';
import { Card, CardContent } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-shadow"
      onClick={onClick}
    >
      <CardContent className="p-0">
        <div className="aspect-square overflow-hidden bg-white flex items-center justify-center">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain hover:scale-105 transition-transform"
          />
        </div>
        
        <div className="p-1.5">
          <div className="flex items-start justify-between gap-2 mb-0.5">
            <h3 className="font-medium line-clamp-2">{product.name}</h3>
            {!product.inStock && (
              <Badge variant="secondary" className="shrink-0">Out of Stock</Badge>
            )}
          </div>
          
          <p className="text-sm text-gray-600 mb-0.5">{product.gender}'s {product.category}</p>
          
          <div className="flex items-center justify-between">
            <p className="text-lg font-bold">₹{product.price.toFixed(2)}</p>
            <div className="flex gap-1">
              {product.colors.slice(0, 3).map((color) => (
                <div
                  key={color}
                  className="w-4 h-4 rounded-full border border-gray-300"
                  style={{
                    backgroundColor: color.toLowerCase().replace(' ', ''),
                  }}
                  title={color}
                />
              ))}
              {product.colors.length > 3 && (
                <span className="text-xs text-gray-500">+{product.colors.length - 3}</span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}