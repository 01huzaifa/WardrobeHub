import { Product } from '@/app/types';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { ProductManagement } from './ProductManagement';
import { SlideshowManagement } from './SlideshowManagement';
import { ArrowLeft, Package, ShoppingBag, DollarSign, TrendingUp } from 'lucide-react';

interface AdminDashboardProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onUpdateProduct: (id: string, product: Omit<Product, 'id'>) => void;
  onDeleteProduct: (id: string) => void;
  onLogout: () => void;
  onBackToStore: () => void;
}

export function AdminDashboard({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onLogout,
  onBackToStore,
}: AdminDashboardProps) {
  const totalProducts = products.length;
  const inStockProducts = products.filter(p => p.inStock).length;
  const totalValue = products.reduce((sum, p) => sum + p.price, 0);

  const stats = [
    {
      title: 'Total Products',
      value: totalProducts,
      icon: Package,
      color: 'text-blue-600',
    },
    {
      title: 'In Stock',
      value: inStockProducts,
      icon: ShoppingBag,
      color: 'text-green-600',
    },
    {
      title: 'Total Value',
      value: `Rs ${totalValue.toFixed(2)}`,
      icon: TrendingUp,
      color: 'text-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
              <Button variant="ghost" onClick={onBackToStore} className="text-sm sm:text-base md:text-lg px-2 sm:px-4">
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Back to Store</span>
                <span className="sm:hidden">Back</span>
              </Button>
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">Admin Dashboard</h1>
            </div>
            <Button variant="outline" onClick={onLogout} className="text-sm sm:text-base md:text-lg px-3 sm:px-4 self-start sm:self-auto">
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-base md:text-lg text-gray-600 mb-2">{stat.title}</p>
                      <p className="text-3xl md:text-4xl font-bold">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Product Management */}
        <ProductManagement
          products={products}
          onAddProduct={onAddProduct}
          onUpdateProduct={onUpdateProduct}
          onDeleteProduct={onDeleteProduct}
        />

        {/* Slideshow Management */}
        <SlideshowManagement />
      </div>
    </div>
  );
}
