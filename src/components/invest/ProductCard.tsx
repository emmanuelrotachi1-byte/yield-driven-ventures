import React from 'react';
import { InvestmentProduct } from '@/types/investment';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: InvestmentProduct;
  onInvest: (product: InvestmentProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onInvest }) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Medium': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'High': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden border-border bg-card/50 backdrop-blur-sm transition-all hover:shadow-xl hover:shadow-emerald-500/5">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute top-4 right-4">
            <Badge className={getRiskColor(product.riskLevel)}>
              {product.riskLevel} Risk
            </Badge>
          </div>
          <div className="absolute bottom-4 left-4">
            <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm font-semibold">
              {product.category}
            </Badge>
          </div>
        </div>
        
        <CardHeader className="p-6 pb-2">
          <h3 className="text-xl font-bold leading-tight">{product.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        </CardHeader>
        
        <CardContent className="p-6 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <TrendingUp size={14} className="text-emerald-600" />
                Est. Return
              </div>
              <p className="text-lg font-bold text-emerald-600">+{product.expectedReturn}% <span className="text-[10px] font-normal text-muted-foreground uppercase">p.a</span></p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Clock size={14} />
                Term
              </div>
              <p className="text-lg font-bold">{product.term}</p>
            </div>
          </div>
          
          <div className="mt-6 flex items-center justify-between border-t pt-4">
            <span className="text-xs text-muted-foreground">Min. Investment</span>
            <span className="font-bold">${product.minimumInvestment.toLocaleString()}</span>
          </div>
        </CardContent>
        
        <CardFooter className="p-6 pt-0">
          <Button 
            className="w-full bg-emerald-600 hover:bg-emerald-700" 
            onClick={() => onInvest(product)}
          >
            Invest Now
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};