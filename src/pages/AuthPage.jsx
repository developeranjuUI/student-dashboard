import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import bgImage from '../assets/image1.jpg';
import collegeLogo from '../assets/logo.svg';
// import { setUserRole } from '@/lib/auth';

const demoAccounts = [
  {
    role: 'admin',
    identities: ['admin@gossnercollege.edu', 'admin'],
    password: 'admin123',
    redirectTo: '/admin',
  },
  {
    role: 'admin',
    identities: ['teacher@gossnercollege.edu', 'teacher'],
    password: 'teacher123',
    redirectTo: '/admin',
  },
  {
    role: 'student',
    identities: ['student@gossnercollege.edu', 'student'],
    password: 'student123',
    redirectTo: '/student',
  },
];

const LoginPage = ({ onLogin }) => {
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const normalizedIdentity = identity.trim().toLowerCase();
    const matchedAccount = demoAccounts.find((account) =>
      account.identities.some((value) => value.toLowerCase() === normalizedIdentity),
    );

    if (!matchedAccount || matchedAccount.password !== password) {
      setError('Invalid credentials. Please use one of the demo accounts below.');
      return;
    }

    // Let the parent auth state drive routing when callback is provided.
    if (onLogin) {
      onLogin(matchedAccount.role);
      return;
    }

    navigate(matchedAccount.redirectTo, { replace: true });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-background relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-slate-950/45" />
      {/* Decorative gradient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-sky-400/20 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-cyan-300/20 blur-3xl translate-y-1/2 -translate-x-1/4" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 relative z-10">
        <Motion.div
          initial={{ scale: 0.8, opacity: 0, y: -20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="w-24 h-24 rounded-3xl bg-white/90 flex items-center justify-center mx-auto mb-6 shadow-lg border border-white/40 p-3">
            <img src={collegeLogo} alt="Gossner College logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow">Gossner College</h1>
          <p className="text-slate-100 text-base">Campus ERP Platform</p>
        </Motion.div>

        <Motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/60">
            <div className="mb-6 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3">
              <p className="text-xs font-semibold text-slate-800 mb-2">Demo Accounts</p>
              <div className="space-y-1 text-xs text-slate-600">
                <p><span className="font-medium text-slate-800">Admin:</span> admin@gossnercollege.edu / admin123</p>
                {/* <p><span className="font-medium text-slate-800">Teacher:</span> teacher@gossnercollege.edu / teacher123</p> */}
                <p><span className="font-medium text-slate-800">Student:</span> student@gossnercollege.edu / student123</p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="text-xs font-semibold text-slate-800 mb-2 block">Username or Email</label>
                <input
                  type="text"
                  value={identity}
                  onChange={(e) => setIdentity(e.target.value)}
                  placeholder="Enter username or email"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-200/70 hover:bg-white hover:border-slate-300 transition-all"
                  autoComplete="username"
                  required
                />
              </div>
              <div className="relative">
                <label className="text-xs font-semibold text-slate-800 mb-2 block">Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-200/70 hover:bg-white hover:border-slate-300 transition-all pr-12"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-10 text-slate-500 hover:text-slate-800 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {error && (
                <p className="text-xs text-red-600 font-medium bg-red-50 border border-red-100 px-3 py-2 rounded-lg">{error}</p>
              )}

              <Motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3 rounded-xl bg-slate-900 text-white font-semibold text-sm mt-6 shadow-lg border border-slate-900 hover:bg-white hover:text-slate-900 hover:border-white transition-all duration-200"
              >
                Sign In
              </Motion.button>
            </form>

            <p className="text-center text-xs text-slate-600 mt-6">
              Forgot password? <span className="text-slate-900 font-semibold hover:underline cursor-pointer">Reset</span>
            </p>
          </div>
        </Motion.div>

        <Motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xs text-slate-100/90 mt-10"
        >
          © 2026 Gossner College. All rights reserved.
        </Motion.p>
      </div>
    </div>
  );
};

export default LoginPage;