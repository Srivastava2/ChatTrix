import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  MessageSquare,
  ArrowLeft,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import Input from '../components/common/Input';
import ThemeToggle from '../components/common/ThemeToggle';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';

const RegisterPage = () => {
  const { signup, login } = useAuth();
  const navigate = useNavigate();

  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const hasMinLength = password.length >= 6;
  const passwordsMatch = password && password === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!firstname.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!hasMinLength) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    const res = await signup({
      firstname: firstname.trim(),
      lastname: lastname.trim(),
      email: email.trim(),
      password,
    });

    if (res.success) {
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
      const loginRes = await login(email.trim(), password, true);
      setIsLoading(false);
      if (loginRes.success) {
        navigate('/app');
      } else {
        navigate('/login');
      }
    } else {
      setIsLoading(false);
      setError(res.error || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#eae6df] dark:bg-[#0c1317] text-[#111b21] dark:text-[#e9edef] transition-colors relative py-6">
      {/* Top Header Banner */}
      <div className="h-44 bg-[#00a884] dark:bg-[#1f2c34] w-full absolute top-0 left-0 z-0 shadow-sm" />

      {/* Top Back & Header Bar */}
      <header className="relative z-10 max-w-4xl w-full mx-auto px-4 py-3 flex items-center justify-between text-white">
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
            title="Return to Home"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
          >
            <span>Log In</span>
          </Link>
        </div>

        <ThemeToggle className="text-white hover:bg-white/15 dark:hover:bg-white/10" />
      </header>

      {/* Main Container */}
      <div className="flex-1 flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-md bg-white dark:bg-[#111b21] rounded-2xl shadow-xl border border-black/5 dark:border-white/5 p-6 sm:p-8">
          <div className="text-center mb-6">
            <Link to="/" className="inline-flex items-center gap-2 mb-3">
              <div className="w-11 h-11 rounded-full bg-[#00a884] text-white flex items-center justify-center shadow-sm">
                <MessageSquare className="w-6 h-6 fill-current" />
              </div>
            </Link>
            <h1 className="text-2xl font-bold font-heading text-[#111b21] dark:text-white">
              Create an Account
            </h1>
            <p className="text-xs text-[#667781] dark:text-[#8696a0] mt-1">
              Join Chattrix for free real-time messaging.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs font-semibold text-rose-600 dark:text-rose-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <Input
                id="firstname"
                label="First Name"
                placeholder="Alex"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
                icon={User}
                required
              />
              <Input
                id="lastname"
                label="Last Name"
                placeholder="Rivera"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
              />
            </div>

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
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={Lock}
              required
              autoComplete="new-password"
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

            <Input
              id="confirmPassword"
              type={showPassword ? 'text' : 'password'}
              label="Confirm Password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              icon={Lock}
              required
              autoComplete="new-password"
            />

            {password && (
              <div className="p-2.5 rounded-xl bg-[#f0f2f5] dark:bg-[#202c33] text-[11px] space-y-1">
                <div className="flex items-center gap-1.5">
                  {hasMinLength ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00a884]" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  <span>At least 6 characters</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {passwordsMatch ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00a884]" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  <span>Passwords match</span>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl font-bold text-sm bg-[#008069] hover:bg-[#00a884] text-white shadow-sm transition-all duration-150 disabled:opacity-50 mt-2"
            >
              {isLoading ? 'Creating Account...' : 'Agree & Register'}
            </button>
          </form>

          <div className="mt-5 text-center text-xs text-[#667781] dark:text-[#8696a0]">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#008069] dark:text-[#00a884] hover:underline">
              Log in instead
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
