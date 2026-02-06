import { useState, useMemo } from 'react';
import { User, Menu, Search, X, ChevronDown, Home } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Category, Gender, Product } from '@/app/types';
import logo from '@/assets/6206928e28d90512c6655e3b2a466302fc672dfe.png';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { useSite } from '@/app/context/SiteContext';

interface HeaderProps {
  onNavigate: (gender: Gender | null, category: Category | null) => void;
  onHomeClick: () => void;
  onAdminClick: () => void;
  currentCategory: Category | null;
  currentGender: Gender | null;
  isHome: boolean;
  isSearchOpen: boolean;
  onSearchToggle: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCloseSearch: () => void;
  onProductClick?: (product: Product) => void; // Added for direct navigation
}

export function Header({
  onNavigate,
  onHomeClick,
  onAdminClick,
  currentCategory,
  currentGender,
  isHome,
  isSearchOpen,
  onSearchToggle,
  searchQuery,
  onSearchChange,
  onCloseSearch,
  onProductClick,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const { products } = useSite();
  
  // Define categories per gender
  const menCategories: Category[] = ['Polos', 'T-Shirts', 'Shirts', 'Jeans', 'Cotton Pants'];
  const womenMainCategories: Category[] = ['Girl Ethnic Wear'];
  const womenWesternCategories: Category[] = ['Jeans', 'Tops', 'Lower', 'Legging', 'Jegging'];
  const kidsCategories: Category[] = ['Polos', 'T-Shirts', 'Cotton Pants', 'Shirts', 'Jeans'];
  
  const genders: Gender[] = ['Men', 'Women', 'Kids'];

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleCategoryClick = (gender: Gender, category: Category) => {
    onNavigate(gender, category);
    setIsMobileMenuOpen(false);
  };

  const handleGenderClick = (gender: Gender) => {
    onNavigate(gender, null);
    setIsMobileMenuOpen(false);
  };

  // Search Logic
  const handleLocalSearchChange = (query: string) => {
    setLocalSearchQuery(query);
    // Note: We don't call onSearchChange immediately to avoid page jump
    // We only call it when user hits Enter or clicks "View all results"
  };

  const handleSearchSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    onSearchChange(localSearchQuery);
    onCloseSearch();
  };

  const searchResults = useMemo(() => {
    if (!localSearchQuery || localSearchQuery.length < 2) return [];
    const query = localSearchQuery.toLowerCase();

    const scored = products
      .map((p) => {
        const nameMatch = p.name.toLowerCase().includes(query);
        const colorMatch = p.colors.some((c) => c.toLowerCase().includes(query));
        const descriptionMatch = p.description.toLowerCase().includes(query);

        if (!nameMatch && !colorMatch && !descriptionMatch) return null;

        // Base priority: name > color > description
        let base = 0;
        if (nameMatch) base = 3;
        else if (colorMatch) base = 2;
        else if (descriptionMatch) base = 1;

        // Tie-breaker boost for current gender/category (keeps priority dominant)
        let boost = 0;
        if (currentGender && p.gender === currentGender) boost += 2;
        if (currentCategory && p.category === currentCategory) boost += 1;

        return { product: p, score: base * 10 + boost };
      })
      .filter((x): x is { product: Product; score: number } => Boolean(x))
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.product.name.localeCompare(b.product.name);
      });

    return scored.map((entry) => entry.product);
  }, [localSearchQuery, products, currentGender, currentCategory]);
  
  // Get categories based on gender
  const getCategoriesForGender = (gender: Gender): Category[] => {
    switch (gender) {
      case 'Men':
        return menCategories;
      case 'Women':
        return [...womenMainCategories, ...womenWesternCategories];
      case 'Kids':
        return kidsCategories;
      default:
        return [];
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
        {/* Click outside overlay for search */}
        {isSearchOpen && (
          <div 
            className="fixed inset-0 z-0 bg-black/20"
            onClick={onCloseSearch}
          />
        )}

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        <div className="container mx-auto px-2 md:px-4 relative z-10 bg-white">
          {/* Top Bar - Reduced padding for more compact desktop view */}
          <div className="flex items-center justify-between py-1.5 md:py-2">
            
            {/* Left Section: Mobile Menu + Logo */}
            <div className="flex items-center flex-shrink-0 gap-1 md:gap-2">
                {/* Mobile Menu Button */}
                <Button
                variant="ghost"
                size="sm"
                onClick={handleMobileMenuToggle}
                className="lg:hidden hover:bg-blue-50 -ml-1 flex flex-col items-center justify-center gap-0.5 h-auto py-1 px-2"
                >
                <Menu className="w-5 h-5" />
                <span className="text-[10px] font-medium leading-none text-gray-700">Menu</span>
                </Button>

                {/* Logo & Brand */}
                <div 
                className="cursor-pointer flex items-center gap-2 md:gap-3 flex-shrink-1 min-w-0"
                onClick={onHomeClick}
                >
                <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 lg:w-28 lg:h-28 relative flex-shrink-0">
                    <ImageWithFallback 
                        src={logo} 
                        alt="New Jeans Wala" 
                        className="object-contain w-full h-full"
                    />
                </div>
                <div className="flex flex-col justify-center items-start min-w-0">
                    <span className="text-sm sm:text-lg md:text-xl lg:text-3xl xl:text-4xl font-extrabold tracking-tight text-blue-900 uppercase leading-tight whitespace-nowrap truncate max-w-[140px] sm:max-w-none">
                    New Jeans Wala
                    </span>
                    <span className="text-[10px] sm:text-xs lg:text-base text-gray-600 whitespace-nowrap">Premium Fashion</span>
                </div>
                </div>
            </div>

            {/* Center Section: Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-10 flex-1 justify-center px-4">
                <button
                    onClick={onHomeClick}
                    className="flex items-center gap-1 py-3 text-base lg:text-lg xl:text-xl font-bold transition-colors uppercase tracking-wide text-gray-800 hover:text-blue-600"
                >
                    Home
                </button>
                {genders.map((gender) => (
                    <div key={gender} className="group relative">
                        <button
                            onClick={() => onNavigate(gender, null)}
                            className="flex items-center gap-1 py-3 text-base lg:text-lg xl:text-xl font-bold hover:text-blue-600 transition-colors uppercase tracking-wide text-gray-800"
                        >
                            {gender}
                            <ChevronDown className="w-4 h-4 lg:w-5 lg:h-5 transition-transform group-hover:rotate-180 duration-300" />
                        </button>
                        
                        {/* Dropdown */}
                        <div className="absolute top-full left-0 mt-2 w-56 bg-white shadow-2xl rounded-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top scale-95 group-hover:scale-100">
                            <div className="py-3">
                                <button
                                    className="w-full text-left px-5 py-3 text-base text-gray-800 hover:bg-blue-50 hover:text-blue-600 font-bold border-b border-gray-100 transition-colors"
                                    onClick={() => onNavigate(gender, null)}
                                >
                                    View All {gender}
                                </button>
                                {gender === 'Women' ? (
                                    <>
                                        {/* Girl Ethnic Wear */}
                                        {womenMainCategories.map((cat) => (
                                            <button
                                                key={cat}
                                                className="w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                                onClick={() => onNavigate(gender, cat)}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                        {/* Girl Western Wear Heading */}
                                        <div className="px-5 py-2 text-sm font-extrabold text-gray-900 mt-2 uppercase tracking-wide border-b border-gray-100 mb-1">
                                            Girl Western Wear
                                        </div>
                                        {/* Western Wear Subcategories */}
                                        {womenWesternCategories.map((cat) => (
                                            <button
                                                key={cat}
                                                className="w-full text-left px-7 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                                onClick={() => onNavigate(gender, cat)}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </>
                                ) : (
                                    getCategoriesForGender(gender).map((cat) => (
                                        <button
                                            key={cat}
                                            className="w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                            onClick={() => onNavigate(gender, cat)}
                                        >
                                            {cat}
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </nav>

            {/* Right Section: Icons */}
            <div className="flex items-center gap-1 md:gap-3 lg:gap-4 flex-shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={onSearchToggle}
                className={`hover:bg-blue-50 p-2.5 lg:p-3 h-auto ${isSearchOpen ? "bg-blue-100 text-blue-600" : ""}`}
                title="Search"
              >
                <Search className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 xl:w-11 xl:h-11" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onAdminClick}
                className="hover:bg-blue-50 p-2.5 lg:p-3 h-auto"
                title="Admin Account"
              >
                <User className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 xl:w-11 xl:h-11" />
              </Button>
            </div>
          </div>

          {/* Search Bar Collapsible (Enhanced) */}
          {isSearchOpen && (
            <div className="py-4 border-t animate-in slide-in-from-top-2 duration-200 relative z-20 bg-white">
              <div className="relative max-w-3xl mx-auto">
                <form onSubmit={handleSearchSubmit} className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                    autoFocus
                    type="text"
                    placeholder="Search by name, category, or tags..."
                    value={localSearchQuery}
                    onChange={(e) => handleLocalSearchChange(e.target.value)}
                    className="pl-10 w-full text-lg py-6 shadow-sm border-blue-100 focus:border-blue-400"
                    />
                    {localSearchQuery && (
                    <button 
                        type="button"
                        onClick={() => handleLocalSearchChange('')}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        <X className="w-5 h-5" />
                    </button>
                    )}
                </form>

                {/* Search Results Dropdown */}
                {localSearchQuery.length >= 2 && (
                    <div className="mt-2 bg-white border rounded-xl shadow-lg overflow-hidden max-h-[60vh] overflow-y-auto">
                        {searchResults.length > 0 ? (
                            <>
                                <div className="px-4 py-2 bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    Products ({searchResults.length})
                                </div>
                                {searchResults.map((product) => (
                                    <div 
                                        key={product.id}
                                        className="flex items-center gap-3 p-3 hover:bg-blue-50 cursor-pointer border-b last:border-0 transition-colors"
                                        onClick={() => {
                                            // Ideally we want to navigate to product detail
                                            // But onProductClick might not be passed if using strict Types
                                            // We'll use onSearchChange to filter for now if onProductClick isn't available
                                            // But wait, the user wants "display search results... below".
                                            // If I click, I expect to go to that product.
                                            if (onProductClick) {
                                                onProductClick(product);
                                                onCloseSearch();
                                            } else {
                                                // Fallback: search just this product name
                                                onSearchChange(product.name);
                                                onCloseSearch();
                                            }
                                        }}
                                    >
                                        <div className="w-12 h-12 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                                            <ImageWithFallback 
                                                src={product.image} 
                                                alt={product.name} 
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-semibold text-gray-800 text-sm truncate">{product.name}</h4>
                                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                                <span>{product.gender}</span>
                                                <span>•</span>
                                                <span>{product.category}</span>
                                                {product.inStock ? (
                                                    <span className="text-green-600 font-medium ml-auto">In Stock</span>
                                                ) : (
                                                    <span className="text-red-500 font-medium ml-auto">Out of Stock</span>
                                                )}
                                            </div>
                                            <div className="font-bold text-blue-600 text-sm mt-0.5">
                                                Rs {product.price.toFixed(2)}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => handleSearchSubmit()}
                                    className="w-full py-3 text-center text-blue-600 font-bold hover:bg-blue-50 transition-colors text-sm border-t"
                                >
                                    View all {searchResults.length} results
                                </button>
                            </>
                        ) : (
                            <div className="p-8 text-center text-gray-500">
                                <p>No products found for "{localSearchQuery}"</p>
                            </div>
                        )}
                    </div>
                )}
              </div>
            </div>
          )}
        </div>


        {/* Mobile Slide-out Menu */}
        <div 
          className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full">
            {/* Menu Header */}
            <div className="flex items-center justify-between p-4 border-b bg-blue-900">
              <h2 className="text-xl font-bold text-white">Menu</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white hover:bg-blue-800"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>

            {/* Menu Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Home */}
              <button
                onClick={() => {
                  onHomeClick();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full text-left px-6 py-4 hover:bg-blue-50 border-b flex items-center gap-3 font-semibold text-gray-800"
              >
                <Home className="w-5 h-5" />
                Home
              </button>

              {/* Shop by Category Section */}
              <div className="py-4">
                <h3 className="px-6 text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
                  Shop by Category
                </h3>
                
                {/* Men Categories */}
                <div className="mb-4">
                  <div className="px-6 py-2 bg-gray-100 font-bold text-gray-700 text-sm">Men</div>
                  {menCategories.map((cat) => (
                    <button
                      key={`men-${cat}`}
                      onClick={() => handleCategoryClick('Men', cat)}
                      className="w-full text-left px-8 py-3 hover:bg-blue-50 hover:text-blue-600 transition-colors text-gray-700 font-medium"
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Women Categories */}
                <div className="mb-4">
                  <div className="px-6 py-2 bg-gray-100 font-bold text-gray-700 text-sm">Women</div>
                  {/* Girl Ethnic Wear */}
                  {womenMainCategories.map((cat) => (
                    <button
                      key={`women-${cat}`}
                      onClick={() => handleCategoryClick('Women', cat)}
                      className="w-full text-left px-8 py-3 hover:bg-blue-50 hover:text-blue-600 transition-colors text-gray-700 font-medium"
                    >
                      {cat}
                    </button>
                  ))}
                  {/* Girl Western Wear Heading */}
                  <div className="px-8 py-2 text-sm font-extrabold text-gray-900 uppercase tracking-wide mt-2">
                    Girl Western Wear
                  </div>
                  {/* Western Wear Subcategories */}
                  {womenWesternCategories.map((cat) => (
                    <button
                      key={`women-western-${cat}`}
                      onClick={() => handleCategoryClick('Women', cat)}
                      className="w-full text-left px-10 py-2.5 hover:bg-blue-50 hover:text-blue-600 transition-colors text-gray-700 font-medium"
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Kids Categories */}
                <div className="mb-4">
                  <div className="px-6 py-2 bg-gray-100 font-bold text-gray-700 text-sm">Kids</div>
                  {kidsCategories.map((cat) => (
                    <button
                      key={`kids-${cat}`}
                      onClick={() => handleCategoryClick('Kids', cat)}
                      className="w-full text-left px-8 py-3 hover:bg-blue-50 hover:text-blue-600 transition-colors text-gray-700 font-medium"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gender Sections */}
              <div className="border-t pt-4">
                <h3 className="px-6 text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
                  Browse by Gender
                </h3>
                {genders.map((gender) => (
                  <button
                    key={gender}
                    onClick={() => handleGenderClick(gender)}
                    className={`w-full text-left px-6 py-3 hover:bg-blue-50 transition-colors font-semibold ${
                      currentGender === gender ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                    }`}
                  >
                    {gender}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Category Navigation - Below Header (Not Sticky) */}
      <div className="lg:hidden bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-around py-3">
            {genders.map((gender) => (
              <button
                key={gender}
                onClick={() => onNavigate(gender, null)}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${
                  currentGender === gender
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-blue-100'
                }`}
              >
                {gender}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}