import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  Lock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Smartphone,
  Laptop,
  Users,
  LogIn,
  Zap,
} from 'lucide-react';
import Navbar from '../components/common/Navbar';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { isAuthenticated, login, signup } = useAuth();
  const navigate = useNavigate();

  const handleQuickDemo = async (demoUser) => {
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
    if (res.success) {
      navigate('/app');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#eae6df] dark:bg-[#0c1317] text-[#111b21] dark:text-[#e9edef] transition-colors relative">
      {/* Top WhatsApp Teal Header Band */}
      <div className="h-48 sm:h-56 bg-[#00a884] dark:bg-[#1f2c34] w-full absolute top-0 left-0 z-0 transition-colors shadow-sm" />

      {/* Navigation */}
      <Navbar />

      {/* Main WhatsApp Web Style Box Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 relative z-10">
        <div className="bg-white dark:bg-[#111b21] rounded-2xl shadow-xl border border-black/5 dark:border-white/5 overflow-hidden transition-colors">
          <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Instructions Column (Identical structure to WhatsApp Web) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-normal text-[#41525d] dark:text-[#aebac1] font-heading">
                  Use <span className="font-bold text-[#111b21] dark:text-white">Chattrix</span> on your computer
                </h1>
                <p className="text-sm text-[#667781] dark:text-[#8696a0] mt-1.5">
                  Simple, secure, and reliable real-time messaging inspired by WhatsApp.
                </p>
              </div>

              <ol className="space-y-4 text-sm text-[#3b4a54] dark:text-[#d1d7db] leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#00a884]/15 text-[#008069] dark:text-[#00a884] font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Open Chattrix in your web browser on any phone, tablet, or computer.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#00a884]/15 text-[#008069] dark:text-[#00a884] font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Sign in with your email or click a demo profile for instant 1-click access.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#00a884]/15 text-[#008069] dark:text-[#00a884] font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Send messages instantly with live typing status and read receipts.
                  </span>
                </li>
              </ol>

              {/* Direct Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                {isAuthenticated ? (
                  <Link
                    to="/app"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#008069] hover:bg-[#00a884] text-white font-bold text-sm shadow-sm transition-all"
                  >
                    <span>Continue to Chattrix Web</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#008069] hover:bg-[#00a884] text-white font-bold text-sm shadow-sm transition-all"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>Log in to Chattrix</span>
                    </Link>
                    <Link
                      to="/signup"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#f0f2f5] dark:bg-[#202c33] hover:bg-[#e4e7eb] dark:hover:bg-[#2a3942] text-[#111b21] dark:text-[#e9edef] font-semibold text-sm transition-colors"
                    >
                      <span>Create Account</span>
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Right Card Column: Instant Quick Access or Demo */}
            <div className="lg:col-span-5 bg-[#f0f2f5] dark:bg-[#202c33] rounded-2xl p-6 text-center border border-black/5 dark:border-white/5 flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-[#00a884]/15 dark:bg-[#00a884]/20 text-[#00a884] flex items-center justify-center mb-4 shadow-xs">
                <MessageSquare className="w-8 h-8 fill-current" />
              </div>

              <h3 className="font-bold text-base text-[#111b21] dark:text-[#e9edef]">
                Instant Demo Access
              </h3>
              <p className="text-xs text-[#667781] dark:text-[#8696a0] mt-1 max-w-xs">
                Click a profile below to log in immediately and test real-time chat:
              </p>

              {/* Instant 1-Click Profile Presets */}
              <div className="w-full space-y-2.5 mt-5">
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
                  className="w-full p-3 rounded-xl bg-white dark:bg-[#111b21] border border-black/5 dark:border-white/5 hover:border-[#00a884] flex items-center justify-between text-left transition-all group shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#008069] text-white font-bold text-xs flex items-center justify-center">
                      AR
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#111b21] dark:text-[#e9edef] group-hover:text-[#008069] dark:group-hover:text-[#00a884]">
                        Alex Rivera
                      </p>
                      <p className="text-[11px] text-[#667781] dark:text-[#8696a0]">
                        Use on Tab 1
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#008069] dark:text-[#00a884]">
                    Sign in →
                  </span>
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
                  className="w-full p-3 rounded-xl bg-white dark:bg-[#111b21] border border-black/5 dark:border-white/5 hover:border-[#00a884] flex items-center justify-between text-left transition-all group shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#00a884] text-white font-bold text-xs flex items-center justify-center">
                      SC
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#111b21] dark:text-[#e9edef] group-hover:text-[#00a884]">
                        Sarah Chen
                      </p>
                      <p className="text-[11px] text-[#667781] dark:text-[#8696a0]">
                        Use on Tab 2 (Incognito)
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#008069] dark:text-[#00a884]">
                    Sign in →
                  </span>
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/10 w-full flex items-center justify-center gap-1.5 text-[11px] text-[#667781] dark:text-[#8696a0]">
                <Lock className="w-3 h-3 text-[#00a884]" />
                <span>Protected by JWT and bcrypt encryption</span>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Pillars (Clean, minimal, truthful) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="p-5 rounded-2xl bg-white/70 dark:bg-[#111b21]/70 border border-black/5 dark:border-white/5 flex items-start gap-3.5">
            <Zap className="w-5 h-5 text-[#00a884] flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-[#111b21] dark:text-[#e9edef]">
                Fast WebSocket Delivery
              </h4>
              <p className="text-xs text-[#667781] dark:text-[#8696a0] mt-1 leading-relaxed">
                Messages reach the other person instantly with real-time Socket.IO broadcasts.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white/70 dark:bg-[#111b21]/70 border border-black/5 dark:border-white/5 flex items-start gap-3.5">
            <Users className="w-5 h-5 text-[#00a884] flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-[#111b21] dark:text-[#e9edef]">
                Live Presence & Typing
              </h4>
              <p className="text-xs text-[#667781] dark:text-[#8696a0] mt-1 leading-relaxed">
                See when contacts are active and when they are composing a reply.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white/70 dark:bg-[#111b21]/70 border border-black/5 dark:border-white/5 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#00a884] flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-[#111b21] dark:text-[#e9edef]">
                Private & Secure
              </h4>
              <p className="text-xs text-[#667781] dark:text-[#8696a0] mt-1 leading-relaxed">
                Your credentials and messages are authenticated with secure JWT tokens.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* WhatsApp Clean Footer */}
      <footer className="mt-auto py-6 text-center text-xs text-[#667781] dark:text-[#8696a0]">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 font-bold text-[#41525d] dark:text-[#aebac1]">
            <Lock className="w-3.5 h-3.5 text-[#00a884]" />
            <span>Chattrix Web • Personal real-time messaging</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="hover:text-[#00a884] transition-colors">
              Log In
            </Link>
            <Link to="/signup" className="hover:text-[#00a884] transition-colors">
              Register
            </Link>
            {isAuthenticated && (
              <Link to="/app" className="text-[#00a884] font-bold hover:underline">
                Open Web App
              </Link>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
