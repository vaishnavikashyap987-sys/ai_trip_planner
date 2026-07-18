import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { X, Mail, Lock, User, LogIn, Sparkles, UserPlus, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AuthModal({ showToast }) {
  const { showAuthModal, setShowAuthModal, setUser } = useTrip();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState(null);

  if (!showAuthModal) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    if (!isLogin && !name.trim()) return;

    setLoading(true);
    setFormError(null);

    // Simulate authentic network latency
    setTimeout(() => {
      try {
        let loggedInUser = null;
        
        if (isLogin) {
          // Check local mock user credentials
          const mockUsers = JSON.parse(localStorage.getItem('aventra_mock_users') || '[]');
          const match = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
          
          if (!match) {
            // Check default demo account
            if (email.toLowerCase() === 'sagar@email.com' && password === 'password') {
              loggedInUser = { name: 'Sagar', email: 'sagar@email.com' };
            } else {
              throw new Error("Invalid email or password! Please check your credentials.");
            }
          } else {
            loggedInUser = { name: match.name, email: match.email };
          }
        } else {
          // Sign Up
          const mockUsers = JSON.parse(localStorage.getItem('aventra_mock_users') || '[]');
          if (mockUsers.some(u => u.email.toLowerCase() === email.toLowerCase())) {
            throw new Error("Email already registered! Try logging in.");
          }

          const newUser = { name: name.trim(), email: email.toLowerCase().trim(), password };
          mockUsers.push(newUser);
          localStorage.setItem('aventra_mock_users', JSON.stringify(mockUsers));
          loggedInUser = { name: newUser.name, email: newUser.email };
        }

        // Save User & Fake JWT token
        localStorage.setItem('aventra_user', JSON.stringify(loggedInUser));
        localStorage.setItem('aventra_auth_token', `mock_jwt_token_${Date.now()}`);
        setUser(loggedInUser);
        setShowAuthModal(false);

        if (showToast) {
          showToast(`Welcome back, ${loggedInUser.name.split(' ')[0]}!`, "success");
        }
      } catch (err) {
        console.error(err);
        setFormError(err.message);
        if (showToast) {
          showToast(err.message || "Authentication failed.", "error");
        }
      } finally {
        setLoading(false);
      }
    }, 850);
  };

  const handleSwitchTab = (toLogin) => {
    setIsLogin(toLogin);
    setFormError(null);
    setEmail('');
    setPassword('');
    setName('');
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Dark backdrop blur overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setShowAuthModal(false)}
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-md"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 15 }}
        className="relative w-full max-w-md bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white/60 dark:border-slate-800/80 rounded-[32px] p-7 shadow-2xl space-y-6 z-10"
      >
        {/* Close Button */}
        <button 
          onClick={() => setShowAuthModal(false)}
          className="absolute top-5 right-5 p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-xl transition-all cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Header Title */}
        <div className="text-center space-y-1 pt-2">
          <div className="mx-auto h-9 w-9 rounded-xl bg-indigo-650/10 flex items-center justify-center mb-1">
            <Sparkles className="h-5 w-5 text-indigo-500" />
          </div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h3>
          <p className="text-xs text-slate-455 dark:text-slate-500 font-bold uppercase tracking-wider">
            {isLogin ? 'Access your cloud itineraries' : 'Join Aventra Travel Circle'}
          </p>
        </div>

        {/* Forms */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3.5">
            {/* Name field for Signup */}
            {!isLogin && (
              <div className="relative">
                <span className="absolute left-3.5 top-3 text-slate-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-1.5 focus:ring-indigo-500 text-slate-900 dark:text-white"
                />
              </div>
            )}

            {/* Email field */}
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-slate-400">
                <Mail className="h-4 w-4" />
              </span>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-1.5 focus:ring-indigo-500 text-slate-900 dark:text-white"
              />
            </div>

            {/* Password field */}
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-1.5 focus:ring-indigo-500 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Inline Error Box */}
          {formError && (
            <motion.div 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-start gap-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{formError}</span>
            </motion.div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-indigo-650 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-850 text-white rounded-2xl text-xs font-black shadow-md shadow-indigo-650/10 hover-lift flex items-center justify-center gap-2 cursor-pointer active:scale-98 transition-all"
          >
            {loading ? (
              <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : isLogin ? (
              <>
                <LogIn className="h-4 w-4" /> Sign In
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" /> Register Account
              </>
            )}
          </button>
        </form>

        {/* Footer toggles */}
        <div className="text-center text-xs font-bold text-slate-500 dark:text-slate-400">
          {isLogin ? (
            <p>
              New to Aventra?{' '}
              <button 
                onClick={() => handleSwitchTab(false)}
                className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Sign Up Now
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button 
                onClick={() => handleSwitchTab(true)}
                className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Sign In Instead
              </button>
            </p>
          )}
        </div>

        {/* Demo Account quick fill info */}
        {isLogin && (
          <div className="bg-indigo-50/30 dark:bg-indigo-950/10 border border-indigo-150/10 dark:border-indigo-900/10 p-3 rounded-2xl text-[10px] font-bold text-slate-500 dark:text-slate-450 text-center leading-relaxed">
            <span className="text-indigo-500 block uppercase tracking-wide mb-0.5 text-[9px]">Demo Payer Credentials</span>
            Email: <code className="text-slate-700 dark:text-slate-300">sagar@email.com</code> &bull; Password: <code className="text-slate-700 dark:text-slate-300">password</code>
          </div>
        )}
      </motion.div>
    </div>
  );
}
