import { useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

import { useSite } from '@/app/context/SiteContext';

export function HeroSlider() {
  const { slides } = useSite();
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    fade: true,
    arrows: false,
  };

  if (slides.length === 0) {
    return null;
  }

  return (
    <div className="w-full overflow-hidden hero-slider">
      <Slider {...settings}>
        {slides.map((image) => (
          <div key={image.id} className="outline-none">
            <div className="relative h-[300px] md:h-[400px] lg:h-[500px]">
              <ImageWithFallback
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h2 className="text-4xl md:text-6xl font-bold mb-4">New Jeans Wala Collection</h2>
                  <p className="text-lg md:text-2xl">Premium Fashion for Everyone</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}