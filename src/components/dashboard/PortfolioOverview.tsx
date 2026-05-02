import React from 'react';
import { motion } from 'framer-motion';
import { UserStats, UserInvestment } from '@/types/investment';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { TrendingUp, Wallet, PieChart, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface PortfolioOverviewProps {
  stats: UserStats;
  investments: UserInvestment[];
}

export const PortfolioOverview: React.FC<PortfolioOverviewProps> = ({ stats, investments }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Your Portfolio</h2>
        <p className="text-muted-foreground">Real-time performance of your investments.</p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={item}>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <Wallet size={20} />
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 border-none">+2.4%</Badge>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground">Total Balance</p>
                <h3 className="text-2xl font-bold">${stats.balance.toLocaleString()}</h3>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <TrendingUp size={20} />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground">Total Invested</p>
                <h3 className="text-2xl font-bold">${stats.totalInvested.toLocaleString()}</h3>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                  <PieChart size={20} />
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 border-none">Active</Badge>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground">Active Assets</p>
                <h3 className="text-2xl font-bold">{investments.length}</h3>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                  <TrendingUp size={20} />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground">Unrealized Gains</p>
                <h3 className="text-2xl font-bold text-emerald-600">+${stats.totalGains.toLocaleString()}</h3>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between border-b p-6">
              <h3 className="text-lg font-bold">Active Investments</h3>
              <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-muted/50 text-xs font-medium uppercase text-muted-foreground">
                    <tr>
                      <th className="px-6 py-4">Asset</th>
                      <th className="px-6 py-4">Invested</th>
                      <th className="px-6 py-4">Current Value</th>
                      <th className="px-6 py-4">Returns</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {investments.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground">
                          No active investments yet. Start growing your wealth today!
                        </td>
                      </tr>
                    ) : (
                      investments.map((inv) => (
                        <tr key={inv.id} className="hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex flex-col">
                              <span className="font-bold">{inv.productName}</span>
                              <span className="text-xs text-muted-foreground">{new Date(inv.date).toLocaleDateString()}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-medium">${inv.amount.toLocaleString()}</td>
                          <td className="px-6 py-4 font-medium">${inv.currentValue.toLocaleString()}</td>
                          <td className="px-6 py-4">
                            <span className="flex items-center gap-1 text-emerald-600 font-bold">
                              <ArrowUpRight size={14} />
                              {inv.roi}%
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="h-full">
            <CardHeader className="border-b p-6">
              <h3 className="text-lg font-bold">Portfolio Health</h3>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="flex flex-col items-center justify-center py-6">
                  <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-8 border-emerald-100">
                    <div className="absolute inset-0 rounded-full border-8 border-emerald-500 border-t-transparent animate-spin-slow" />
                    <span className="text-2xl font-extrabold text-emerald-600">84%</span>
                  </div>
                  <p className="mt-4 font-semibold">Growth Score</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Diversity</span>
                      <span className="font-medium">Good</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div className="h-full w-[70%] bg-emerald-500" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Risk Exposure</span>
                      <span className="font-medium">Balanced</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div className="h-full w-[45%] bg-blue-500" />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};