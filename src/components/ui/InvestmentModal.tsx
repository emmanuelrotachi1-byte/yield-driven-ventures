import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { InvestmentProduct } from '@/types/investment';
import { Shield, Info, AlertTriangle } from 'lucide-react';

interface InvestmentModalProps {
  product: InvestmentProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (amount: number) => void;
  userBalance: number;
}

export const InvestmentModal: React.FC<InvestmentModalProps> = ({ 
  product, 
  isOpen, 
  onClose, 
  onConfirm,
  userBalance 
}) => {
  const [amount, setAmount] = useState<string>('');
  
  if (!product) return null;

  const handleConfirm = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;
    onConfirm(numAmount);
    setAmount('');
  };

  const isInvalid = !amount || parseFloat(amount) < product.minimumInvestment || parseFloat(amount) > userBalance;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Confirm Investment</DialogTitle>
          <DialogDescription>
            You are investing in <span className="font-bold text-foreground">{product.name}</span>. 
            Please review the details below.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="rounded-lg bg-emerald-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Shield size={20} />
              </div>
              <div>
                <p className="text-xs font-medium text-emerald-800 uppercase">Estimated Return</p>
                <p className="text-xl font-bold text-emerald-700">{product.expectedReturn}% Annually</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-sm font-medium">Investment Amount ($)</Label>
              <Input
                id="amount"
                type="number"
                placeholder={`Min: $${product.minimumInvestment.toLocaleString()}`}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-lg font-bold"
              />
              <div className="flex justify-between text-[11px] text-muted-foreground">
                <span>Your Balance: ${userBalance.toLocaleString()}</span>
                {parseFloat(amount) > userBalance && (
                  <span className="text-rose-600 font-medium">Insufficient funds</span>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-muted/30 p-4">
            <div className="flex gap-3">
              <Info size={16} className="shrink-0 text-blue-600" />
              <div className="text-xs leading-relaxed text-muted-foreground">
                By confirming, you agree to lock your capital for the <strong>{product.term}</strong> period. 
                Early withdrawal may incur penalties.
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button 
            className="bg-emerald-600 hover:bg-emerald-700" 
            onClick={handleConfirm}
            disabled={isInvalid}
          >
            Confirm Investment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};