import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, Slide } from '@/app/types';
import { initialProducts } from '@/app/data/mockProducts';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface SiteContextType {
  products: Product[];
  slides: Slide[];
  loading: boolean;
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (id: string, product: Omit<Product, 'id'>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addSlide: (url: string, alt: string) => void;
  removeSlide: (id: string) => void;
  updateSlide: (id: string, url: string, alt: string) => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

const defaultSlides: Slide[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1672191265955-148f2058c389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBmYXNoaW9uJTIwY2xvdGhpbmclMjBzdG9yZSUyMGJhbm5lcnxlbnwxfHx8fDE3Njk5ODg1NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'New Arrivals',
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1564322955387-0d2def79fb5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBqZWFucyUyMGRlbmltJTIwZmFzaGlvbiUyMGJhbm5lcnxlbnwxfHx8fDE3Njk5ODg1NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Denim Collection',
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1618354691714-7d92150909db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBjYXN1YWwlMjB0LXNoaXJ0JTIwZmFzaGlvbiUyMGJhbm5lcnxlbnwxfHx8fDE3Njk5ODg1NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Casual Wear',
  },
];

// Helper function to convert Supabase product to app Product
function convertSupabaseProduct(dbProduct: any): Product {
  return {
    id: dbProduct.id,
    name: dbProduct.name,
    category: dbProduct.category,
    gender: dbProduct.gender,
    tags: dbProduct.tags || [],
    price: parseFloat(dbProduct.price),
    description: dbProduct.description,
    image: dbProduct.image,
    images: dbProduct.images || undefined,
    sizes: dbProduct.sizes || [],
    colors: dbProduct.colors || [],
    inStock: dbProduct.in_stock,
    isFeatured: dbProduct.is_featured || false,
  };
}

// Helper function to convert app Product to Supabase format
function convertToSupabaseProduct(product: Omit<Product, 'id'>) {
  return {
    name: product.name,
    category: product.category,
    gender: product.gender,
    tags: product.tags || [],
    price: product.price,
    description: product.description,
    image: product.image,
    images: product.images || null,
    sizes: product.sizes || [],
    colors: product.colors || [],
    in_stock: product.inStock,
    is_featured: product.isFeatured || false,
  };
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from Supabase
  const fetchProducts = async () => {
    // If Supabase is not configured, use localStorage
    if (!isSupabaseConfigured) {
      const savedProducts = localStorage.getItem('products');
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      } else {
        setProducts(initialProducts);
        localStorage.setItem('products', JSON.stringify(initialProducts));
      }
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching products:', error);
        // Fallback to localStorage/mock data
        const savedProducts = localStorage.getItem('products');
        if (savedProducts) {
          setProducts(JSON.parse(savedProducts));
        } else {
          setProducts(initialProducts);
          localStorage.setItem('products', JSON.stringify(initialProducts));
        }
      } else if (data) {
        const convertedProducts = data.map(convertSupabaseProduct);
        setProducts(convertedProducts);
      }
    } catch (err) {
      console.error('Unexpected error fetching products:', err);
      // Fallback to localStorage/mock data
      const savedProducts = localStorage.getItem('products');
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      } else {
        setProducts(initialProducts);
        localStorage.setItem('products', JSON.stringify(initialProducts));
      }
    } finally {
      setLoading(false);
    }
  };

  // Initialize data
  useEffect(() => {
    fetchProducts();

    // Slides (still using localStorage)
    const savedSlides = localStorage.getItem('slides');
    if (savedSlides) {
      setSlides(JSON.parse(savedSlides));
    } else {
      setSlides(defaultSlides);
      localStorage.setItem('slides', JSON.stringify(defaultSlides));
    }

    // Set up real-time subscription for products (only if Supabase is configured)
    if (isSupabaseConfigured) {
      const subscription = supabase
        .channel('products_changes')
        .on('postgres_changes', 
          { event: '*', schema: 'public', table: 'products' },
          () => {
            fetchProducts();
          }
        )
        .subscribe();

      return () => {
        subscription.unsubscribe();
      };
    }
  }, []);

  // Persist products changes (when using localStorage mode)
  useEffect(() => {
    if (!isSupabaseConfigured && products.length > 0) {
      localStorage.setItem('products', JSON.stringify(products));
    }
  }, [products]);

  // Persist slides changes
  useEffect(() => {
    if (slides.length > 0) {
      localStorage.setItem('slides', JSON.stringify(slides));
    }
  }, [slides]);

  const addProduct = async (productData: Omit<Product, 'id'>) => {
    // If Supabase is not configured, use localStorage
    if (!isSupabaseConfigured) {
      const newProduct = { ...productData, id: Date.now().toString() };
      setProducts((prev) => [newProduct, ...prev]);
      return;
    }

    const supabaseProduct = convertToSupabaseProduct(productData);
    
    const { data, error } = await supabase
      .from('products')
      .insert([supabaseProduct])
      .select()
      .single();

    if (error) {
      console.error('Error adding product:', error);
      throw new Error(error.message);
    }

    if (data) {
      const newProduct = convertSupabaseProduct(data);
      setProducts((prev) => [newProduct, ...prev]);
    }
  };

  const updateProduct = async (id: string, productData: Omit<Product, 'id'>) => {
    // If Supabase is not configured, use localStorage
    if (!isSupabaseConfigured) {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...productData, id } : p))
      );
      return;
    }

    const supabaseProduct = convertToSupabaseProduct(productData);
    
    const { data, error } = await supabase
      .from('products')
      .update(supabaseProduct)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating product:', error);
      throw new Error(error.message);
    }

    if (data) {
      const updatedProduct = convertSupabaseProduct(data);
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? updatedProduct : p))
      );
    }
  };

  const deleteProduct = async (id: string) => {
    // If Supabase is not configured, use localStorage
    if (!isSupabaseConfigured) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      return;
    }

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting product:', error);
      throw new Error(error.message);
    }

    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const addSlide = (url: string, alt: string) => {
    const newSlide = { id: Date.now().toString(), url, alt };
    setSlides((prev) => [...prev, newSlide]);
  };

  const removeSlide = (id: string) => {
    setSlides((prev) => prev.filter((s) => s.id !== id));
  };

  const updateSlide = (id: string, url: string, alt: string) => {
    setSlides((prev) =>
        prev.map((s) => (s.id === id ? { ...s, url, alt } : s))
    );
  };

  return (
    <SiteContext.Provider
      value={{
        products,
        slides,
        loading,
        addProduct,
        updateProduct,
        deleteProduct,
        addSlide,
        removeSlide,
        updateSlide
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const context = useContext(SiteContext);
  if (context === undefined) {
    throw new Error('useSite must be used within a SiteProvider');
  }
  return context;
}