import { useState } from 'react';
import { Product } from '@/app/types';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { ArrowLeft, Phone, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { ContactSection } from './ContactSection';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

export function ProductDetail({ product, onBack }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  const whatsappMessage = `Hi, I'm interested in ${product.name} - Size: ${selectedSize}, Color: ${selectedColor}. Price: ₹${product.price}`;
  const whatsappLink = `https://wa.me/919568871087?text=${encodeURIComponent(whatsappMessage)}`;

  // Prepare images array
  const images = product.images && product.images.length > 0 ? product.images : [product.image];

  const sliderSettings = {
    dots: true,
    infinite: images.length > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
    adaptiveHeight: true,
  };

  return (
    <div className="bg-white pb-10">
      <div className="container mx-auto px-4 py-4 lg:py-6">
        <Button
          variant="ghost"
          onClick={onBack}
          className="hover:text-black pl-0 lg:pl-4 text-base md:text-lg font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Products
        </Button>
      </div>

      <div className="lg:container lg:mx-auto lg:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-12 items-stretch">
          {/* Product Image / Slider */}
          <div className="w-full relative bg-white lg:bg-white lg:rounded-2xl lg:overflow-hidden lg:border border-gray-100 lg:sticky lg:top-6 lg:self-start">
            {images.length > 1 ? (
                <div className="product-slider-container -mx-1 lg:mx-0 lg:h-full">
                  <Slider {...sliderSettings}>
                    {images.map((img, idx) => (
                      <div key={idx} className="aspect-[4/5] lg:aspect-auto w-full relative outline-none lg:h-[680px] flex items-center justify-center">
                        <ImageWithFallback
                          src={img}
                          alt={`${product.name} - ${idx + 1}`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ))}
                  </Slider>
                </div>
            ) : (
                <div className="aspect-[4/5] lg:aspect-auto w-full relative lg:h-[680px] flex items-center justify-center">
                    <ImageWithFallback
                    src={images[0]}
                    alt={product.name}
                    className="w-full h-full object-contain"
                    />
                </div>
            )}
          </div>

          {/* Product Info */}
          <div className="px-4 py-6 lg:py-0 lg:px-0 lg:min-h-[600px] flex flex-col">
            <div className="mb-6">
              <Badge variant="secondary" className="mb-3 text-sm px-3 py-1">{product.category}</Badge>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-3 text-gray-900 leading-tight">{product.name}</h1>
              <p className="text-3xl font-bold text-gray-900">₹{product.price.toFixed(2)}</p>
            </div>

            {!product.inStock && (
              <Badge variant="destructive" className="mb-6 text-sm py-1 px-3">Out of Stock</Badge>
            )}

            {/* Size Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">
                Size: <span className="font-bold">{selectedSize}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[3rem] ${selectedSize === size ? 'bg-black text-white hover:bg-black/90' : 'hover:border-black hover:text-black'}`}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">
                Color: <span className="font-bold">{selectedColor}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <Button
                    key={color}
                    variant={selectedColor === color ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedColor(color)}
                    className={selectedColor === color ? 'bg-black text-white hover:bg-black/90' : 'hover:border-black hover:text-black'}
                  >
                    {color}
                  </Button>
                ))}
              </div>
            </div>

            {/* Contact Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white hover:text-white px-2"
                size="lg"
                disabled={!product.inStock}
                asChild
              >
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1">
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate text-sm sm:text-base">Order on WhatsApp</span>
                </a>
              </Button>
              <Button
                variant="outline"
                className="w-full hover:border-black hover:text-black px-2"
                size="lg"
                asChild
              >
                <a href="tel:+919568871087" className="flex items-center justify-center gap-1">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Call Us</span>
                </a>
              </Button>
            </div>

            {/* Additional Info */}
            <div className="mt-8 space-y-4 border-t pt-6">
              <div>
                <h3 className="text-lg md:text-xl font-semibold mb-3">Product Details</h3>
                <div className="text-base md:text-lg text-gray-600 space-y-2 whitespace-pre-line">
                  {product.description}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}