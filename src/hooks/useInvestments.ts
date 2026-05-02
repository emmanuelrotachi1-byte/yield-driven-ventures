import { useState, useEffect } from 'react';
import { InvestmentProduct, UserInvestment, UserStats } from '../types/investment';
import { toast } from 'sonner';

const MOCK_PRODUCTS: InvestmentProduct[] = [
  {
    id: '1',
    name: 'Urban Horizon Capital',
    category: 'Real Estate',
    expectedReturn: 12.5,
    riskLevel: 'Low',
    minimumInvestment: 500,
    term: '24 Months',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/5ebd3fbd-a310-4318-866b-18210f342f73/real-estate-fund-d73149b5-1777713162845.webp',
    description: 'High-yield residential developments in emerging urban centers across the globe.'
  },
  {
    id: '2',
    name: 'Quantum Leap Ventures',
    category: 'Tech',
    expectedReturn: 28.4,
    riskLevel: 'High',
    minimumInvestment: 1000,
    term: '12 Months',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/5ebd3fbd-a310-4318-866b-18210f342f73/tech-innovation-fund-507a4478-1777713162855.webp',
    description: 'Venture capital fund focused on early-stage AI, quantum computing, and blockchain startups.'
  },
  {
    id: '3',
    name: 'Solaris Renewables',
    category: 'Energy',
    expectedReturn: 9.8,
    riskLevel: 'Low',
    minimumInvestment: 250,
    term: '36 Months',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/5ebd3fbd-a310-4318-866b-18210f342f73/green-energy-fund-be42a5c4-1777713161781.webp',
    description: 'Supporting the transition to clean energy through utility-scale solar and wind projects.'
  },
  {
    id: '4',
    name: 'Blue Chip Alpha',
    category: 'Equity',
    expectedReturn: 15.2,
    riskLevel: 'Medium',
    minimumInvestment: 100,
    term: 'Flexible',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/5ebd3fbd-a310-4318-866b-18210f342f73/equity-fund-5ea2ec59-1777713162307.webp',
    description: 'Aggressive growth strategy targeting undervalued industry leaders in the S&P 500.'
  },
  {
    id: '5',
    name: 'Green Harvest Systems',
    category: 'AgriTech',
    expectedReturn: 18.5,
    riskLevel: 'Medium',
    minimumInvestment: 750,
    term: '18 Months',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/5ebd3fbd-a310-4318-866b-18210f342f73/sustainable-farming-fund-b378147f-1777713162450.webp',
    description: 'Investing in vertical farming and precision agriculture to revolutionize food security.'
  }
];

export const useInvestments = () => {
  const [products] = useState<InvestmentProduct[]>(MOCK_PRODUCTS);
  const [investments, setInvestments] = useState<UserInvestment[]>(() => {
    const saved = localStorage.getItem('user_investments');
    return saved ? JSON.parse(saved) : [];
  });
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('user_stats');
    return saved ? JSON.parse(saved) : { balance: 25000, totalInvested: 0, totalGains: 0 };
  });

  useEffect(() => {
    localStorage.setItem('user_investments', JSON.stringify(investments));
    localStorage.setItem('user_stats', JSON.stringify(stats));
  }, [investments, stats]);

  const invest = (product: InvestmentProduct, amount: number) => {
    if (amount < product.minimumInvestment) {
      toast.error(`Minimum investment for this product is $${product.minimumInvestment}`);
      return false;
    }
    if (amount > stats.balance) {
      toast.error('Insufficient balance');
      return false;
    }

    const newInvestment: UserInvestment = {
      id: Math.random().toString(36).substr(2, 9),
      productId: product.id,
      productName: product.name,
      amount: amount,
      date: new Date().toISOString(),
      currentValue: amount,
      roi: 0,
    };

    setInvestments(prev => [newInvestment, ...prev]);
    setStats(prev => ({
      ...prev,
      balance: prev.balance - amount,
      totalInvested: prev.totalInvested + amount,
    }));

    toast.success(`Successfully invested $${amount.toLocaleString()} in ${product.name}`);
    return true;
  };

  return { products, investments, stats, invest };
};