import React, { useState, useEffect } from 'react';
import { 
  DollarSign, Landmark, Hotel, Utensils, Car, Compass, 
  ShoppingBag, Plus, Trash2, Users, Receipt, ArrowRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTrip } from '../context/TripContext';

const MEMBERS = ["Sagar", "Rajesh Kashyap", "Tannu Sri"];

const SYMBOL_TO_CODE = {
  '€': 'EUR',
  'CHF ': 'CHF',
  '¥': 'JPY',
  'Rp ': 'IDR',
  '$': 'USD',
  '₹': 'INR'
};

export default function BudgetBreakdown({ breakdown, travelDate }) {
  const { currentItinerary } = useTrip();
  const [activeTab, setActiveTab] = useState('estimates'); // 'estimates' or 'tracker'
  
  // Expense form state
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [paidBy, setPaidBy] = useState('Sagar');
  const [splitWith, setSplitWith] = useState(MEMBERS);
  const [showAddForm, setShowAddForm] = useState(false);

  // State-driven context helpers
  const getTripPhase = () => {
    if (!travelDate) return 'planning';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(travelDate);
    start.setHours(0, 0, 0, 0);
    return today < start ? 'planning' : 'active';
  };

  const tripPhase = getTripPhase();
  const isPlanning = tripPhase === 'planning';
  const [isAdvance, setIsAdvance] = useState(isPlanning);

  // Sync isAdvance value when form triggers or phase shifts
  useEffect(() => {
    setIsAdvance(isPlanning);
  }, [isPlanning, showAddForm]);

  // Live Currency states
  const [exchangeRates, setExchangeRates] = useState(null);
  const [ratesLoading, setRatesLoading] = useState(false);
  const [convertVal, setConvertVal] = useState('100');

  useEffect(() => {
    setRatesLoading(true);
    fetch('https://open.er-api.com/v6/latest/INR')
      .then(res => res.json())
      .then(data => {
        if (data && data.rates) {
          setExchangeRates(data.rates);
        }
      })
      .catch(err => {
        console.error("Failed to fetch exchange rates:", err);
      })
      .finally(() => {
        setRatesLoading(false);
      });
  }, []);

  if (!breakdown || !currentItinerary) return null;

  const tripId = currentItinerary.id || 'default';
  const localStorageKey = `aventra_expenses_${tripId}`;

  // Load/initialize expenses
  const [expenses, setExpenses] = useState(() => {
    try {
      const stored = localStorage.getItem(localStorageKey);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    // Default initial expenses
    return [
      { id: 'default-1', title: "Flight Bookings", amount: breakdown.flights || 15000, category: "Travel", paidBy: "Rajesh Kashyap", splitWith: MEMBERS, isAdvance: true },
      { id: 'default-2', title: "Hotel Bookings", amount: breakdown.hotels || 12000, category: "Accommodation", paidBy: "Sagar", splitWith: MEMBERS, isAdvance: true },
      { id: 'default-3', title: "Local Cabs & Metro", amount: breakdown.transport || 3000, category: "Travel", paidBy: "Tannu Sri", splitWith: MEMBERS, isAdvance: false }
    ];
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(localStorageKey, JSON.stringify(expenses));
  }, [expenses, localStorageKey]);

  // Handle trip changes (reload correct expense list)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(localStorageKey);
      if (stored) {
        setExpenses(JSON.parse(stored));
      } else {
        setExpenses([
          { id: 'default-1', title: "Flight Bookings", amount: breakdown.flights || 15000, category: "Travel", paidBy: "Rajesh Kashyap", splitWith: MEMBERS, isAdvance: true },
          { id: 'default-2', title: "Hotel Bookings", amount: breakdown.hotels || 12000, category: "Accommodation", paidBy: "Sagar", splitWith: MEMBERS, isAdvance: true },
          { id: 'default-3', title: "Local Cabs & Metro", amount: breakdown.transport || 3000, category: "Travel", paidBy: "Tannu Sri", splitWith: MEMBERS, isAdvance: false }
        ]);
      }
    } catch (e) {
      console.error(e);
    }
  }, [tripId, breakdown]);

  const categories = [
    { name: 'Flights', value: breakdown.flights, pct: 35, icon: Landmark, color: 'bg-blue-500' },
    { name: 'Hotels & Stay', value: breakdown.hotels, pct: 30, icon: Hotel, color: 'bg-purple-500' },
    { name: 'Food & Dining', value: breakdown.food, pct: 15, icon: Utensils, color: 'bg-amber-500' },
    { name: 'Local Transport', value: breakdown.transport, pct: 10, icon: Car, color: 'bg-emerald-500' },
    { name: 'Activities', value: breakdown.activities, pct: 7, icon: Compass, color: 'bg-pink-500' },
    { name: 'Shopping', value: breakdown.shopping, pct: 3, icon: ShoppingBag, color: 'bg-slate-400' }
  ];

  const destCurrencyCode = SYMBOL_TO_CODE[breakdown.symbol] || 'INR';
  const isDomestic = destCurrencyCode === 'INR';
  const targetCurrency = isDomestic ? 'USD' : destCurrencyCode;

  const hasRate = exchangeRates && exchangeRates[targetCurrency];
  const rateInINR = hasRate ? (1 / exchangeRates[targetCurrency]) : (targetCurrency === 'USD' ? 83.3 : 1);
  const convertedResult = (parseFloat(convertVal) || 0) * rateInINR;

  // Calculations for Expense Tracker
  const totalPrepaid = expenses.filter(e => e.isAdvance).reduce((acc, curr) => acc + (parseFloat(curr.amount) || 0), 0);
  const totalOntrip = expenses.filter(e => !e.isAdvance).reduce((acc, curr) => acc + (parseFloat(curr.amount) || 0), 0);
  const totalSpent = totalPrepaid + totalOntrip;
  const totalBudget = breakdown.total || 0;
  const isOverBudget = totalSpent > totalBudget;
  const budgetDifference = Math.abs(totalBudget - totalSpent);

  const calculateBalances = () => {
    const netBalances = {};
    MEMBERS.forEach(m => { netBalances[m] = 0; });

    expenses.forEach(exp => {
      const amt = parseFloat(exp.amount) || 0;
      const payer = exp.paidBy;
      const splitList = exp.splitWith || [];
      if (splitList.length === 0) return;

      const share = amt / splitList.length;

      // Subtract share from everyone split with
      splitList.forEach(member => {
        if (MEMBERS.includes(member)) {
          netBalances[member] -= share;
        }
      });

      // Add full amount to the payer
      if (MEMBERS.includes(payer)) {
        netBalances[payer] += amt;
      }
    });

    return netBalances;
  };

  const getSettlements = (netBalances) => {
    const debtors = [];
    const creditors = [];

    Object.keys(netBalances).forEach(member => {
      const bal = netBalances[member];
      if (bal < -0.01) {
        debtors.push({ name: member, balance: bal });
      } else if (bal > 0.01) {
        creditors.push({ name: member, balance: bal });
      }
    });

    debtors.sort((a, b) => a.balance - b.balance);
    creditors.sort((a, b) => b.balance - a.balance);

    const settlements = [];
    let dIdx = 0;
    let cIdx = 0;

    const dList = debtors.map(d => ({ ...d }));
    const cList = creditors.map(c => ({ ...c }));

    while (dIdx < dList.length && cIdx < cList.length) {
      const debtor = dList[dIdx];
      const creditor = cList[cIdx];

      const oweAmount = Math.min(-debtor.balance, creditor.balance);
      
      settlements.push({
        from: debtor.name,
        to: creditor.name,
        amount: Math.round(oweAmount)
      });

      debtor.balance += oweAmount;
      creditor.balance -= oweAmount;

      if (Math.abs(debtor.balance) < 0.01) dIdx++;
      if (Math.abs(creditor.balance) < 0.01) cIdx++;
    }

    return settlements;
  };

  const netBalances = calculateBalances();
  const settlements = getSettlements(netBalances);

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || splitWith.length === 0) return;

    const newExpense = {
      id: `exp-${Date.now()}`,
      title: title.trim(),
      amount: parseFloat(amount),
      category,
      paidBy,
      splitWith,
      isAdvance: isAdvance
    };

    setExpenses(prev => [...prev, newExpense]);
    setTitle('');
    setAmount('');
    setShowAddForm(false);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };

  const handleToggleSplit = (name) => {
    if (splitWith.includes(name)) {
      setSplitWith(prev => prev.filter(n => n !== name));
    } else {
      setSplitWith(prev => [...prev, name]);
    }
  };

  return (
    <div className="glass-premium p-6 rounded-[24px] space-y-5 shadow-sm">
      {/* Header and Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800/80 pb-3">
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">Finances & Expenses</h3>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider">
            {isPlanning ? 'Plan & Split Advance Bookings' : 'Live On-Trip Expense Tracker'}
          </p>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-900 rounded-lg p-0.5 border border-slate-200/40 dark:border-slate-800">
          <button
            onClick={() => setActiveTab('estimates')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide transition-all ${activeTab === 'estimates' ? 'bg-white dark:bg-slate-800 text-indigo-650 dark:text-indigo-400 shadow-sm' : 'text-slate-450 hover:text-slate-650'}`}
          >
            Estimates
          </button>
          <button
            onClick={() => setActiveTab('tracker')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide transition-all ${activeTab === 'tracker' ? 'bg-white dark:bg-slate-800 text-indigo-650 dark:text-indigo-400 shadow-sm' : 'text-slate-450 hover:text-slate-650'}`}
          >
            {isPlanning ? 'Pre-Payments' : 'Live Tracker'}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* ESTIMATES TAB */}
        {activeTab === 'estimates' && (
          <motion.div
            key="estimates"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="bg-slate-50/50 dark:bg-slate-950/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-900/60">
              <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">Estimated Budget Limit</span>
              <span className="text-lg font-black text-slate-850 dark:text-white mt-0.5 block">{breakdown.symbol || '₹'}{breakdown.total.toLocaleString()}</span>
            </div>

            <div className="space-y-3.5 pt-1">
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

            {/* Live Currency Converter widget */}
            <div className="bg-slate-50/50 dark:bg-slate-950/40 p-4 rounded-2xl border border-slate-150/40 dark:border-slate-900/60 mt-4 space-y-3 shadow-inner">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                  Live Currency Exchange
                </span>
                {exchangeRates && (
                  <span className="text-[8px] bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 px-1.5 py-0.2 rounded-md font-bold uppercase tracking-wider">Live Rates</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <input
                    type="number"
                    value={convertVal}
                    onChange={(e) => setConvertVal(e.target.value)}
                    className="w-full pl-3 pr-12 py-1.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1.5 focus:ring-indigo-500 text-slate-900 dark:text-white"
                  />
                  <span className="absolute right-3.5 top-2.5 text-[9px] font-black text-slate-450 dark:text-slate-500">
                    {targetCurrency}
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                <div className="relative flex-1 flex items-center justify-between px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-xl text-xs font-black text-slate-900 dark:text-white">
                  <span>₹{Math.round(convertedResult).toLocaleString()}</span>
                  <span className="text-[9px] font-black text-slate-450 dark:text-slate-500">INR</span>
                </div>
              </div>

              <div className="text-[9px] text-slate-400 dark:text-slate-500 font-bold flex justify-between">
                <span>1 {targetCurrency} = ₹{rateInINR.toFixed(2)}</span>
                <span>Base: INR</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* TRACKER TAB */}
        {activeTab === 'tracker' && (
          <motion.div
            key="tracker"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {/* Spent progress widget */}
            <div className="bg-slate-50/50 dark:bg-slate-950/40 p-4.5 rounded-2xl border border-slate-150/40 dark:border-slate-900/60 space-y-3.5">
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[9px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest block">Pre-Trip Bookings</span>
                  <span className="text-[13px] font-black text-slate-800 dark:text-white mt-0.5 block">₹{totalPrepaid.toLocaleString()}</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-bold text-slate-455 dark:text-slate-500 uppercase tracking-widest block">On-Trip Spent</span>
                  <span className="text-[13px] font-black text-slate-800 dark:text-white mt-0.5 block">₹{totalOntrip.toLocaleString()}</span>
                </div>
              </div>

              <div className="border-t border-slate-150/30 dark:border-slate-850 pt-2.5 flex justify-between items-center text-xs">
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Total Allocated</span>
                  <span className="text-sm font-black text-slate-850 dark:text-white mt-0.5 block">₹{totalSpent.toLocaleString()}</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">
                    {isOverBudget ? 'Over Budget' : 'Remaining'}
                  </span>
                  <span className={`text-sm font-black mt-0.5 block ${isOverBudget ? 'text-rose-500' : 'text-emerald-500'}`}>
                    ₹{budgetDifference.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden flex">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-500" 
                  style={{ width: `${Math.min((totalPrepaid / totalBudget) * 100, 100)}%` }}
                  title="Pre-Paid Bookings"
                />
                <div 
                  className="h-full bg-emerald-500 transition-all duration-500" 
                  style={{ width: `${Math.min((totalOntrip / totalBudget) * 100, 100)}%` }}
                  title="On-Trip Live Spent"
                />
              </div>
            </div>

            {/* Splitwise Balances */}
            <div className="space-y-2 border-t border-slate-100 dark:border-slate-800/80 pt-4">
              <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <Users className="h-4 w-4 text-indigo-500" /> Member Balances (Splitwise)
              </h4>
              
              <div className="grid grid-cols-3 gap-2">
                {MEMBERS.map(member => {
                  const bal = netBalances[member] || 0;
                  const isPositive = bal > 0.01;
                  const isNegative = bal < -0.01;
                  return (
                    <div key={member} className="p-2.5 rounded-xl border border-slate-100 dark:border-slate-850 bg-slate-50/20 dark:bg-slate-900/10 flex flex-col items-center text-center">
                      <span className="text-[10px] font-extrabold text-slate-600 dark:text-slate-350 truncate w-full">{member.split(' ')[0]}</span>
                      <span className={`text-xs font-black mt-1 ${isPositive ? 'text-emerald-500' : isNegative ? 'text-rose-500' : 'text-slate-400'}`}>
                        {isPositive ? `+₹${Math.round(bal)}` : isNegative ? `-₹${Math.round(Math.abs(bal))}` : '₹0'}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Settlements instructions */}
              {settlements.length > 0 ? (
                <div className="space-y-1 bg-indigo-50/20 dark:bg-indigo-950/10 border border-indigo-150/20 dark:border-indigo-900/20 p-2.5 rounded-xl text-[10px] font-bold text-slate-650 dark:text-slate-350 leading-relaxed">
                  <p className="text-[9px] font-extrabold text-indigo-500 uppercase tracking-widest mb-1">Suggested Settlements</p>
                  {settlements.map((s, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <span className="text-rose-500">{s.from.split(' ')[0]}</span>
                      <ArrowRight className="h-3 w-3 text-slate-400" />
                      <span className="text-emerald-500">{s.to.split(' ')[0]}</span>
                      <span className="text-slate-800 dark:text-white font-black ml-auto">₹{s.amount}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[9.5px] font-semibold text-slate-400 dark:text-slate-500 italic">All expenses are settled up!</p>
              )}
            </div>

            {/* Expense Ledger */}
            <div className="space-y-2 border-t border-slate-100 dark:border-slate-800/80 pt-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Receipt className="h-4 w-4 text-indigo-500" /> Pre-Paid Ledger
                </h4>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="p-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-0.5 px-2 transition-all cursor-pointer shadow-sm shadow-indigo-650/10 active:scale-95"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Pre-Payment
                </button>
              </div>

              {/* Add Expense Form */}
              {showAddForm && (
                <form onSubmit={handleAddExpense} className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-150/40 dark:border-slate-900 rounded-2xl space-y-3.5 animate-fade-in shadow-inner">
                  {/* Type Toggler Switch */}
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Transaction Type</label>
                    <div className="flex bg-slate-200/60 dark:bg-slate-900 rounded-xl p-0.5 border border-slate-250/20 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => setIsAdvance(true)}
                        className={`flex-1 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer ${isAdvance ? 'bg-white dark:bg-slate-800 text-indigo-650 dark:text-indigo-400 shadow-sm' : 'text-slate-450 dark:text-slate-500'}`}
                      >
                        Pre-Paid Booking
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsAdvance(false)}
                        className={`flex-1 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer ${!isAdvance ? 'bg-white dark:bg-slate-800 text-indigo-650 dark:text-indigo-400 shadow-sm' : 'text-slate-450 dark:text-slate-500'}`}
                      >
                        On-Trip Expense
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder={isAdvance ? "Booking (e.g. Flight ticket)" : "Expense (e.g. Local taxi/food)"}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1.5 focus:ring-indigo-500 text-slate-900 dark:text-white"
                    />
                    <input
                      type="number"
                      placeholder="Amount (₹)"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      required
                      min="1"
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1.5 focus:ring-indigo-500 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-[11px] font-bold">
                    <div>
                      <label className="text-[9px] text-slate-400 uppercase tracking-wider block mb-1">Paid By</label>
                      <select
                        value={paidBy}
                        onChange={(e) => setPaidBy(e.target.value)}
                        className="w-full px-2 py-1.2 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-1.5 focus:ring-indigo-500 text-slate-800 dark:text-slate-200"
                      >
                        {MEMBERS.map(m => <option key={m} value={m}>{m.split(' ')[0]}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="text-[9px] text-slate-400 uppercase tracking-wider block mb-1">Category</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-2 py-1.2 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-1.5 focus:ring-indigo-500 text-slate-800 dark:text-slate-200"
                      >
                        <option value="Food">Dining & Food</option>
                        <option value="Accommodation">Hotel & Stay</option>
                        <option value="Travel">Travel & Transit</option>
                        <option value="Activities">Activities</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Split Checkboxes */}
                  <div>
                    <label className="text-[9px] text-slate-400 uppercase tracking-wider block mb-1">Split Between</label>
                    <div className="flex gap-4">
                      {MEMBERS.map(m => (
                        <label key={m} className="flex items-center gap-1 text-[10px] font-bold text-slate-700 dark:text-slate-350 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={splitWith.includes(m)}
                            onChange={() => handleToggleSplit(m)}
                            className="rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer h-3.5 w-3.5"
                          />
                          <span>{m.split(' ')[0]}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="px-2.5 py-1.2 rounded-lg border border-slate-200 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900 text-[10px] font-bold text-slate-500 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3.5 py-1.2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold cursor-pointer"
                    >
                      Add Entry
                    </button>
                  </div>
                </form>
              )}

              {/* List of expenses */}
              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                {expenses.map((exp) => (
                  <div key={exp.id} className="group/item flex items-center justify-between p-2.5 rounded-xl border border-slate-100 dark:border-slate-850 bg-slate-50/20 dark:bg-slate-900/10 shadow-sm">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-black text-slate-850 dark:text-white truncate">{exp.title}</p>
                      <div className="flex items-center gap-1.5 text-[9.5px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wide mt-1">
                        <span className={`px-1.5 py-0.2 rounded text-[7.5px] font-black uppercase tracking-wider ${exp.isAdvance ? 'bg-indigo-500/15 text-indigo-650 dark:text-indigo-400' : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'}`}>
                          {exp.isAdvance ? 'Pre-Paid' : 'On-Trip'}
                        </span>
                        <span>&bull;</span>
                        <span>Paid by {exp.paidBy.split(' ')[0]}</span>
                        <span>&bull;</span>
                        <span>Shared with {exp.splitWith.length}</span>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-2.5 shrink-0 ml-4">
                      <span className="text-xs font-extrabold text-slate-905 dark:text-slate-100">₹{exp.amount.toLocaleString()}</span>
                      <button
                        onClick={() => handleDeleteExpense(exp.id)}
                        className="p-1 text-slate-400 hover:text-rose-500 transition-colors rounded-lg cursor-pointer md:opacity-0 group-hover/item:opacity-100"
                        title="Delete expense"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
