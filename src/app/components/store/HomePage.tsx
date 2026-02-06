import { Category, Product, Gender } from '@/app/types';
import { Card, CardContent } from '@/app/components/ui/card';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { HeroSlider } from './HeroSlider';
import { ContactSection } from './ContactSection';
import { useSite } from '@/app/context/SiteContext';
import { ProductCard } from './ProductCard';

interface HomePageProps {
  onCategoryClick: (category: Category, gender?: Gender) => void;
  onProductClick: (product: Product) => void;
}

type CombinedCategory = {
  name: string;
  image: string;
  onClick: () => void;
};

export function HomePage({ onCategoryClick, onProductClick }: HomePageProps) {
  const { products } = useSite();
  const featuredProducts = products.filter(p => p.isFeatured);

  const combinedCategories: CombinedCategory[] = [
    {
      name: 'Men Tops',
      image: 'https://images.unsplash.com/photo-1768696082783-4313d98341ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBmb3JtYWwlMjBzaGlydHMlMjBidXNpbmVzc3xlbnwxfHx8fDE3NzAwNzA1MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      onClick: () => onCategoryClick('Tops', 'Men'),
    },
    {
      name: 'Men Bottoms',
      image: 'https://images.unsplash.com/photo-1567456464046-d8af5473e9b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBqZWFucyUyMGRlbmltJTIwcGFudHN8ZW58MXx8fHwxNzcwMDcwNTA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      onClick: () => onCategoryClick('Bottoms', 'Men'),
    },
    {
      name: 'Women Tops',
      image: 'https://images.unsplash.com/photo-1730714311842-02cbac4e957f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHRvcHMlMjBibG91c2UlMjBmYXNoaW9ufGVufDF8fHx8MTc3MDA3MDUwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      onClick: () => onCategoryClick('Tops', 'Women'),
    },
    {
      name: 'Women Bottoms',
      image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHBhbnRzJTIwdHJvdXNlcnMlMjBmYXNoaW9ufGVufDF8fHx8MTc3MDAzOTU1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      onClick: () => onCategoryClick('Bottoms', 'Women'),
    },
    {
      name: 'Girl Ethnic Wear',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21lbiUyMGV0aG5pYyUyMHNhcmVlJTIwZHJlc3N8ZW58MXx8fHwxNzcwMDcwNTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      onClick: () => onCategoryClick('Girl Ethnic Wear', 'Women'),
    },
    {
      name: 'Kids Tops',
      image: 'https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwYm95cyUyMHRvcHMlMjB0c2hpcnR8ZW58MXx8fHwxNzcwMDcwNTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      onClick: () => onCategoryClick('Tops', 'Kids'),
    },
  ];

  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider />

      <div className="container mx-auto px-4 py-12">
        {/* Categories Grid */}
        <div className="mb-16">
          <h3 className="text-3xl md:text-4xl font-bold mb-6 text-center">Shop by Category</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {combinedCategories.map((category) => (
              <Card
                key={category.name}
                className="cursor-pointer hover:shadow-xl transition-shadow group border-none shadow-md"
                onClick={category.onClick}
              >
                <CardContent className="p-0">
                  <div className="aspect-[4/5] overflow-hidden rounded-t-lg">
                    <ImageWithFallback
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3 text-center bg-white rounded-b-lg space-y-2">
                    <h4 className="font-semibold text-sm md:text-base">{category.name}</h4>
                    <button className="px-4 py-1.5 bg-black text-white text-xs md:text-sm font-medium rounded-md group-hover:bg-gray-800 transition-colors">
                      Shop Now
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        {featuredProducts.length > 0 && (
          <div className="mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-center">Featured Products</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => onProductClick(product)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <div className="mt-12 bg-gray-50 p-8 rounded-xl">
          <div className="text-center max-w-2xl mx-auto">
            <h4 className="font-semibold mb-2 text-lg">Quality Guarantee</h4>
            <p className="text-sm text-gray-600">We use only premium fabrics and materials for all our clothing lines. Every piece is quality checked before it reaches you.</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}