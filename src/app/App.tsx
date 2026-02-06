import { useState, useEffect } from 'react';
import { Product, Category, Gender } from './types';
import { Header } from './components/store/Header';
import { HomePage } from './components/store/HomePage';
import { ProductList } from './components/store/ProductList';
import { ProductDetail } from './components/store/ProductDetail';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
import { SiteProvider, useSite } from './context/SiteContext';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

type View = 'home' | 'products' | 'product-detail' | 'admin-login' | 'admin-dashboard';

function AppContent() {
  const { products, addProduct, updateProduct, deleteProduct } = useSite();
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedGender, setSelectedGender] = useState<Gender | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [navigationHistory, setNavigationHistory] = useState<Array<{
    view: View;
    gender: Gender | null;
    category: Category | null;
    product: Product | null;
  }>>([{ view: 'home', gender: null, category: null, product: null }]);

  const handleNavigate = (gender: Gender | null, category: Category | null) => {
    setSelectedGender(gender);
    setSelectedCategory(category);
    setSearchQuery(''); // Clear search query when navigating categories
    setCurrentView('products');
    // Add to navigation history
    setNavigationHistory(prev => [...prev, { view: 'products', gender, category, product: null }]);
    // Push state to browser history
    window.history.pushState({}, '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: Category | null, gender?: Gender | null) => {
    handleNavigate(gender || null, category);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (query) {
        // Reset category filters when searching to allow global search
        setSelectedCategory(null);
        setSelectedGender(null);
        
        if (currentView !== 'products') {
            setCurrentView('products');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    } else {
        // If query is cleared, we stay on products page but show all (or previous category if we tracked it, but global is safer)
    }
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    // Add to navigation history
    setNavigationHistory(prev => [...prev, { view: 'product-detail', gender: selectedGender, category: selectedCategory, product }]);
    // Push state to browser history
    window.history.pushState({}, '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddProduct = (product: Omit<Product, 'id'>) => {
    addProduct(product)
      .then(() => {
        toast.success('Product added successfully');
      })
      .catch((error) => {
        toast.error(`Failed to add product: ${error.message}`);
      });
  };

  const handleUpdateProduct = (id: string, productData: Omit<Product, 'id'>) => {
    updateProduct(id, productData)
      .then(() => {
        toast.success('Product updated successfully');
      })
      .catch((error) => {
        toast.error(`Failed to update product: ${error.message}`);
      });
  };

  const handleDeleteProduct = (id: string) => {
    deleteProduct(id)
      .then(() => {
        toast.success('Product deleted successfully');
      })
      .catch((error) => {
        toast.error(`Failed to delete product: ${error.message}`);
      });
  };

  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);
    setCurrentView('admin-dashboard');
    toast.success('Logged in as admin');
  };

  const handleAdminLogout = () => {
    if (isSupabaseConfigured) {
      supabase.auth.signOut().then(() => {
        setIsAdminLoggedIn(false);
        setCurrentView('home');
        toast.success('Logged out');
      });
    } else {
      setIsAdminLoggedIn(false);
      setCurrentView('home');
      toast.success('Logged out');
    }
  };

  // Browser history management for back button
  useEffect(() => {
    const handlePopState = () => {
      setNavigationHistory(prev => {
        if (prev.length > 1) {
          // Go back to previous state
          const newHistory = prev.slice(0, -1);
          const previousState = newHistory[newHistory.length - 1];
          
          setCurrentView(previousState.view);
          setSelectedGender(previousState.gender);
          setSelectedCategory(previousState.category);
          setSelectedProduct(previousState.product);
          setSearchQuery('');
          setIsSearchOpen(false);
          
          return newHistory;
        }
        return prev;
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const filteredProducts = products
    .filter((p) => {
      const matchesGender = selectedGender ? p.gender === selectedGender : true;
      
      // Handle meta-categories: "Tops" and "Bottoms"
      let matchesCategory = true;
      if (selectedCategory) {
        if (selectedCategory === 'Tops') {
          // "Tops" handling varies by gender
          if (selectedGender === 'Women') {
            // For women, "Tops" is an actual category
            matchesCategory = p.category === 'Tops';
          } else {
            // For Men and Kids, "Tops" is a meta-category including Shirts, T-Shirts, and Polos
            matchesCategory = ['Shirts', 'T-Shirts', 'Polos'].includes(p.category);
          }
        } else if (selectedCategory === 'Bottoms') {
          // "Bottoms" varies by gender
          if (selectedGender === 'Men' || selectedGender === 'Kids') {
            matchesCategory = ['Jeans', 'Cotton Pants'].includes(p.category);
          } else if (selectedGender === 'Women') {
            matchesCategory = ['Jeans', 'Lower', 'Legging', 'Jegging'].includes(p.category);
          }
        } else {
          matchesCategory = p.category === selectedCategory;
        }
      }
      
      if (!searchQuery) {
          return matchesGender && matchesCategory;
      }

      const query = searchQuery.toLowerCase();
      const matchesName = p.name.toLowerCase().includes(query);
      const matchesDescription = p.description.toLowerCase().includes(query);
      const matchesTags = p.tags ? p.tags.some(tag => tag.toLowerCase().includes(query)) : false;
      const matchesCat = p.category.toLowerCase().includes(query);

      return (matchesGender && matchesCategory) && (matchesName || matchesDescription || matchesTags || matchesCat);
    })
    .sort((a, b) => {
        if (!searchQuery) return 0;
        const query = searchQuery.toLowerCase();
        
        const getScore = (p: Product) => {
            let score = 0;
            const name = p.name.toLowerCase();
            const category = p.category.toLowerCase();
            
            // Exact matches get highest priority
            if (name === query) score += 100;
            if (category === query) score += 80;
            
            // Starts with
            if (name.startsWith(query)) score += 50;
            
            // Contains in name
            if (name.includes(query)) score += 20;
            
            // Tags
            if (p.tags && p.tags.some(t => t.toLowerCase() === query)) score += 30;
            else if (p.tags && p.tags.some(t => t.toLowerCase().includes(query))) score += 10;
            
            // Category match
            if (category.includes(query)) score += 15;

            return score;
        };
        
        return getScore(b) - getScore(a);
    });

  return (
    <>
      {currentView === 'admin-login' ? (
        <AdminLogin
          onLogin={handleAdminLogin}
          onBack={() => setCurrentView('home')}
        />
      ) : currentView === 'admin-dashboard' ? (
        <AdminDashboard
          products={products}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
          onLogout={handleAdminLogout}
          onBackToStore={() => setCurrentView('home')}
        />
      ) : (
        <div className="min-h-screen bg-white">
          <Header
            onNavigate={handleNavigate}
            onHomeClick={() => {
                setCurrentView('home');
                setSelectedGender(null);
                setSelectedCategory(null);
                setNavigationHistory([{ view: 'home', gender: null, category: null, product: null }]);
            }}
            onAdminClick={() => setCurrentView('admin-login')}
            currentCategory={selectedCategory}
            currentGender={selectedGender}
            isHome={currentView === 'home'}
            isSearchOpen={isSearchOpen}
            onSearchToggle={() => setIsSearchOpen(!isSearchOpen)}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onCloseSearch={() => setIsSearchOpen(false)}
            onProductClick={handleProductClick}
          />

          {currentView === 'home' && (
            <HomePage 
              onCategoryClick={handleCategoryClick} 
              onProductClick={handleProductClick}
            />
          )}

          {currentView === 'products' && (
            <ProductList
              products={filteredProducts}
              onProductClick={handleProductClick}
              onHomeClick={() => {
                  setCurrentView('home');
                  setSelectedGender(null);
                  setSelectedCategory(null);
                  setSearchQuery('');
                  setIsSearchOpen(false);
                  setNavigationHistory([{ view: 'home', gender: null, category: null, product: null }]);
              }}
            />
          )}

          {currentView === 'product-detail' && selectedProduct && (
            <ProductDetail
              product={selectedProduct}
              onBack={() => {
                setNavigationHistory(prev => {
                  if (prev.length > 1) {
                    const newHistory = prev.slice(0, -1);
                    const previousState = newHistory[newHistory.length - 1];
                    
                    setCurrentView(previousState.view);
                    setSelectedGender(previousState.gender);
                    setSelectedCategory(previousState.category);
                    setSelectedProduct(previousState.product);
                    
                    return newHistory;
                  }
                  return prev;
                });
              }}
            />
          )}
        </div>
      )}

      <Toaster />
    </>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <AppContent />
    </SiteProvider>
  );
}