import React from 'react';
import { DollarSign, Landmark, Hotel, Utensils, Car, Compass, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BudgetBreakdown({ breakdown }) {
  if (!breakdown) return null;

  const categories = [
    { name: 'Flights', value: breakdown.flights, pct: 35, icon: Landmark, color: 'bg-blue-500' },
    { name: 'Hotels & Stay', value: breakdown.hotels, pct: 30, icon: Hotel, color: 'bg-purple-500' },
    { name: 'Food & Dining', value: breakdown.food, pct: 15, icon: Utensils, color: 'bg-amber-500' },
    { name: 'Local Transport', value: breakdown.transport, pct: 10, icon: Car, color: 'bg-emerald-500' },
    { name: 'Activities', value: breakdown.activities, pct: 7, icon: Compass, color: 'bg-pink-500' },
    { name: 'Shopping', value: breakdown.shopping, pct: 3, icon: ShoppingBag, color: 'bg-slate-400' }
  ];

  return (
    <div className="glass-premium p-6 rounded-[24px] space-y-4.5 shadow-sm">
      <div>
        <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">Budget Breakdown</h3>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider mt-0.5">Estimated Total: {breakdown.symbol || '₹'}{breakdown.total.toLocaleString()}</p>
      </div>

      <div className="space-y-3.5">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div key={idx} className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-semibold text-slate-700 dark:text-slate-350">
                <div className="flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-slate-400" />
                  <span>{cat.name}</span>
                </div>
                <span>{breakdown.symbol || '₹'}{cat.value.toLocaleString()} ({cat.pct}%)</span>
              </div>
              <div className="h-1.8 w-full bg-slate-100 dark:bg-slate-800/60 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${cat.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.pct}%` }}
                  transition={{ duration: 0.8, delay: idx * 0.05 }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
