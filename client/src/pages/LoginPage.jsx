import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, MessageSquare, ArrowLeft, LogIn } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import ThemeToggle from '../components/common/ThemeToggle';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please provide both email and password.');
      return;
    }

    setIsLoading(true);
    const res = await login(email.trim(), password, rememberMe);
    setIsLoading(false);

    if (res.success) {
      navigate('/app');
    } else {
      setError(res.error || 'Failed to sign in. Please check your credentials.');
    }
  };

  const handleQuickDemo = async (demoUser) => {
    setError('');
    setIsLoading(true);
    setEmail(demoUser.email);
    setPassword(demoUser.password);

    let res = await login(demoUser.email, demoUser.password, true);
    if (!res.success) {
      await signup({
        firstname: demoUser.firstname,
        lastname: demoUser.lastname,
        email: demoUser.email,
        password: demoUser.password,
      });
      res = await login(demoUser.email, demoUser.password, true);
    }

    setIsLoading(false);
    if (res.success) {
      navigate('/app');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#eae6df] dark:bg-[#0c1317] text-[#111b21] dark:text-[#e9edef] transition-colors relative">
      {/* Top Header Banner */}
      <div className="h-44 bg-[#00a884] dark:bg-[#1f2c34] w-full absolute top-0 left-0 z-0 shadow-sm" />

      {/* Top Back & Header Bar */}
      <header className="relative z-10 max-w-4xl w-full mx-auto px-4 py-4 flex items-center justify-between text-white">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
          title="Return to Home"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <ThemeToggle className="text-white hover:bg-white/15 dark:hover:bg-white/10" />
      </header>

      {/* Main Container */}
      <div className="flex-1 flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-md bg-white dark:bg-[#111b21] rounded-2xl shadow-xl border border-black/5 dark:border-white/5 p-6 sm:p-8">
          {/* Logo & Headline */}
          <div className="text-center mb-6">
            <Link to="/" className="inline-flex items-center gap-2 mb-3">
              <div className="w-11 h-11 rounded-full bg-[#00a884] text-white flex items-center justify-center shadow-sm">
                <MessageSquare className="w-6 h-6 fill-current" />
              </div>
            </Link>
            <h1 className="text-2xl font-bold font-heading text-[#111b21] dark:text-white">
              Log in to Chattrix
            </h1>
            <p className="text-xs text-[#667781] dark:text-[#8696a0] mt-1">
              Enter your credentials to access your real-time chats.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs font-semibold text-rose-600 dark:text-rose-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="email"
              type="email"
              label="Email Address"
              placeholder="alex@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
              required
              autoComplete="email"
            />

            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              label="Password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={Lock}
              required
              autoComplete="current-password"
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none text-[#667781] dark:text-[#8696a0]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-[#00a884] focus:ring-[#00a884] border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
                />
                <span>Keep me signed in</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl font-bold text-sm bg-[#008069] hover:bg-[#00a884] text-white shadow-sm transition-all duration-150 disabled:opacity-50 mt-2"
            >
              {isLoading ? 'Signing In...' : 'Log In'}
            </button>
          </form>

          {/* Quick Demo Login */}
          <div className="mt-6 pt-5 border-t border-black/5 dark:border-white/10">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#667781] dark:text-[#8696a0] mb-2.5 text-center">
              Instant 1-Click Demo Profiles
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  handleQuickDemo({
                    firstname: 'Alex',
                    lastname: 'Rivera',
                    email: 'alex@chattrix.io',
                    password: 'password123',
                  })
                }
                disabled={isLoading}
                className="p-2 rounded-xl bg-[#f0f2f5] dark:bg-[#202c33] border border-black/5 dark:border-white/5 hover:border-[#00a884] text-left transition-all"
              >
                <p className="text-xs font-bold text-[#111b21] dark:text-[#e9edef] truncate">
                  Alex Rivera
                </p>
                <p className="text-[10px] text-[#667781] dark:text-[#8696a0]">Tab 1</p>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleQuickDemo({
                    firstname: 'Sarah',
                    lastname: 'Chen',
                    email: 'sarah@chattrix.io',
                    password: 'password123',
                  })
                }
                disabled={isLoading}
                className="p-2 rounded-xl bg-[#f0f2f5] dark:bg-[#202c33] border border-black/5 dark:border-white/5 hover:border-[#00a884] text-left transition-all"
              >
                <p className="text-xs font-bold text-[#111b21] dark:text-[#e9edef] truncate">
                  Sarah Chen
                </p>
                <p className="text-[10px] text-[#667781] dark:text-[#8696a0]">Tab 2</p>
              </button>
            </div>
          </div>

          <div className="mt-5 text-center text-xs text-[#667781] dark:text-[#8696a0]">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-[#008069] dark:text-[#00a884] hover:underline">
              Create one now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
