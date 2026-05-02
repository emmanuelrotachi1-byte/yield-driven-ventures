import React from 'react';
import { Wallet, Bell, Menu, User, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  balance: number;
  onNavigate: (page: 'home' | 'dashboard' | 'invest') => void;
  currentPage: string;
}

export const Navbar: React.FC<NavbarProps> = ({ balance, onNavigate, currentPage }) => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div 
          className="flex cursor-pointer items-center gap-2"
          onClick={() => onNavigate('home')}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
            <TrendingUp size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">GrowthCapital</span>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          <button 
            onClick={() => onNavigate('home')}
            className={`text-sm font-medium transition-colors hover:text-emerald-600 ${currentPage === 'home' ? 'text-emerald-600' : 'text-muted-foreground'}`}
          >
            Markets
          </button>
          <button 
            onClick={() => onNavigate('invest')}
            className={`text-sm font-medium transition-colors hover:text-emerald-600 ${currentPage === 'invest' ? 'text-emerald-600' : 'text-muted-foreground'}`}
          >
            Invest
          </button>
          <button 
            onClick={() => onNavigate('dashboard')}
            className={`text-sm font-medium transition-colors hover:text-emerald-600 ${currentPage === 'dashboard' ? 'text-emerald-600' : 'text-muted-foreground'}`}
          >
            Portfolio
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-emerald-700 md:flex">
            <Wallet size={16} />
            <span className="text-sm font-semibold">${balance.toLocaleString()}</span>
          </div>
          
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell size={20} />
          </Button>
          
          <Button variant="ghost" size="icon" className="rounded-full">
            <User size={20} />
          </Button>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu size={20} />
          </Button>
        </div>
      </div>
    </nav>
  );
};