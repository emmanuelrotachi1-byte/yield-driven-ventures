import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Shield, Zap, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Hero: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  return (
    <div className="relative overflow-hidden bg-background py-20 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,rgba(16,185,129,0.1)_0%,rgba(255,255,255,0)_100%)]" />
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1 text-sm font-medium text-emerald-700"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            New Markets Active: +15.4% YoY
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 max-w-4xl text-5xl font-extrabold tracking-tight md:text-7xl"
          >
            Secure Your Future with <span className="text-emerald-600">Smart Investments</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl"
          >
            Access exclusive investment opportunities in Real Estate, Tech, and Green Energy. 
            Join 50k+ investors growing their wealth with institutional-grade assets.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Button size="lg" className="h-12 bg-emerald-600 px-8 hover:bg-emerald-700" onClick={onExplore}>
              Start Investing <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8">
              View Whitepaper
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-20 grid w-full max-w-5xl grid-cols-1 gap-8 md:grid-cols-3"
          >
            {[
              { icon: <Shield className="h-6 w-6 text-emerald-600" />, title: 'Fully Insured', desc: 'All assets are protected by top-tier global insurers.' },
              { icon: <Zap className="h-6 w-6 text-emerald-600" />, title: 'High Returns', desc: 'Curated portfolios targeting 12-28% annual returns.' },
              { icon: <Globe className="h-6 w-6 text-emerald-600" />, title: 'Global Access', desc: 'Invest in international markets from a single dashboard.' },
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
                  {feature.icon}
                </div>
                <h3 className="mb-2 font-bold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};