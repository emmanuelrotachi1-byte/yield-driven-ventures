import React, { useState } from 'react';
import { Toaster } from 'sonner';
import { useInvestments } from './hooks/useInvestments';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/home/Hero';
import { ProductCard } from './components/invest/ProductCard';
import { PortfolioOverview } from './components/dashboard/PortfolioOverview';
import { InvestmentModal } from './components/ui/InvestmentModal';
import { InvestmentProduct } from './types/investment';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, TrendingUp, Info } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function App() {
  const { products, investments, stats, invest } = useInvestments();
  const [currentPage, setCurrentPage] = useState<'home' | 'dashboard' | 'invest'>('home');
  const [selectedProduct, setSelectedProduct] = useState<InvestmentProduct | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const handleInvest = (product: InvestmentProduct) => {
    setSelectedProduct(product);
  };

  const confirmInvestment = (amount: number) => {
    if (selectedProduct && invest(selectedProduct, amount)) {
      setSelectedProduct(null);
      setCurrentPage('dashboard');
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Real Estate', 'Tech', 'Energy', 'Equity', 'AgriTech'];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-emerald-100 selection:text-emerald-900">
      <Toaster position="top-center" richColors />
      
      <Navbar 
        balance={stats.balance} 
        onNavigate={setCurrentPage} 
        currentPage={currentPage}
      />

      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Hero onExplore={() => setCurrentPage('invest')} />
              
              <div className="bg-muted/30 py-24">
                <div className="container mx-auto px-4">
                  <div className="mb-12 flex flex-col items-center text-center">
                    <h2 className="text-3xl font-bold">How it Works</h2>
                    <p className="mt-4 max-w-xl text-muted-foreground">
                      Three simple steps to start growing your wealth with GrowthCapital.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
                    {[
                      { step: '01', title: 'Pick an Asset', desc: 'Browse our curated list of high-yield investment products.' },
                      { step: '02', title: 'Fund Portfolio', desc: 'Connect your wallet and invest as little as $100.' },
                      { step: '03', title: 'Earn & Grow', desc: 'Watch your returns accumulate in real-time on your dashboard.' },
                    ].map((item, i) => (
                      <div key={i} className="relative flex flex-col items-center text-center">
                        <span className="mb-6 text-6xl font-black text-emerald-100">{item.step}</span>
                        <h3 className="mb-4 text-xl font-bold">{item.title}</h3>
                        <p className="text-muted-foreground">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentPage === 'invest' && (
            <motion.div
              key="invest"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="container mx-auto px-4 py-12"
            >
              <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-4xl font-extrabold tracking-tight">Investment Markets</h1>
                  <p className="mt-2 text-muted-foreground">Explore diversified opportunities across multiple sectors.</p>
                </div>
                
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input 
                      placeholder="Search assets..." 
                      className="pl-10 w-full sm:w-[300px]"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Filter size={18} /> Filters
                  </Button>
                </div>
              </div>

              <div className="mb-8 flex flex-wrap gap-2 overflow-x-auto pb-4 scrollbar-hide">
                {categories.map((cat) => (
                  <Button
                    key={cat}
                    variant={activeCategory === cat ? 'default' : 'ghost'}
                    className={activeCategory === cat ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onInvest={handleInvest} 
                  />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="mb-4 rounded-full bg-muted p-6">
                    <Search size={40} className="text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-bold">No products found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
                </div>
              )}
            </motion.div>
          )}

          {currentPage === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="container mx-auto px-4 py-12"
            >
              <PortfolioOverview stats={stats} investments={investments} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-20 border-t bg-muted/20 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <TrendingUp size={18} />
                </div>
                <span className="text-lg font-bold tracking-tight">GrowthCapital</span>
              </div>
              <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
                GrowthCapital is a regulated investment platform providing retail investors 
                with access to institutional-grade alternative assets. Grow your wealth 
                responsibly with our expert-curated portfolios.
              </p>
            </div>
            <div>
              <h4 className="mb-6 font-bold uppercase text-xs tracking-wider">Platform</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-emerald-600">Markets</a></li>
                <li><a href="#" className="hover:text-emerald-600">Portfolio</a></li>
                <li><a href="#" className="hover:text-emerald-600">Security</a></li>
                <li><a href="#" className="hover:text-emerald-600">Rewards</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-6 font-bold uppercase text-xs tracking-wider">Company</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-emerald-600">About Us</a></li>
                <li><a href="#" className="hover:text-emerald-600">Contact</a></li>
                <li><a href="#" className="hover:text-emerald-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-emerald-600">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © 2024 GrowthCapital. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
              <Info size={12} />
              Investing involves risk. Capital at risk.
            </div>
          </div>
        </div>
      </footer>

      <InvestmentModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onConfirm={confirmInvestment}
        userBalance={stats.balance}
      />
    </div>
  );
}