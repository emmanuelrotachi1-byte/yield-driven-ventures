export interface InvestmentProduct {
  id: string;
  name: string;
  category: 'Real Estate' | 'Tech' | 'Energy' | 'Equity' | 'AgriTech';
  expectedReturn: number; // yearly %
  riskLevel: 'Low' | 'Medium' | 'High';
  minimumInvestment: number;
  term: string;
  image: string;
  description: string;
}

export interface UserInvestment {
  id: string;
  productId: string;
  productName: string;
  amount: number;
  date: string;
  currentValue: number;
  roi: number;
}

export interface UserStats {
  balance: number;
  totalInvested: number;
  totalGains: number;
}