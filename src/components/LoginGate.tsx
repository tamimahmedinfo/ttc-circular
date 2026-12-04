import React, { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ArrowRight, Eye, EyeOff, Lock } from 'lucide-react';

const AUTH_STORAGE_KEY = 'ttc_circular_studio_auth_v1';
const EXPECTED_TOKEN = 'ttc_auth_verified_1';

function hashPasscode(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// FNV-1a 32-bit digest for the configured local access code
const TARGET_DIGEST = hashPasscode('139129');

export function isLocallyAuthenticated(): boolean {
  try {
    return localStorage.getItem(AUTH_STORAGE_KEY) === EXPECTED_TOKEN;
  } catch {
    return false;
  }
}

export function clearLocalAuthentication(): void {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

interface LoginGateProps {
  onSuccess: () => void;
}

export function LoginGate({ onSuccess }: LoginGateProps) {
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passcode.trim();
    if (!trimmed) {
      setError('অনুগ্রহ করে পাসওয়ার্ড লিখুন।');
      return;
    }

    if (hashPasscode(trimmed) === TARGET_DIGEST) {
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, EXPECTED_TOKEN);
      } catch {
        // ignore storage errors
      }
      setError('');
      onSuccess();
    } else {
      setError('ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিয়ে আবার চেষ্টা করুন।');
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0b1e5b] via-[#0f2f5f] to-[#064e3b] flex items-center justify-center p-4 font-bengali text-slate-900">
        {/* Ambient Animated Color Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-400/20 blur-3xl animate-ambient-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-24 w-[28rem] h-[28rem] rounded-full bg-sky-400/20 blur-3xl animate-ambient-reverse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-amber-400/15 blur-3xl animate-ambient-slow"
        />

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-md border border-white/40 rounded-2xl overflow-hidden shadow-2xl"
        >
          <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-sky-500 to-amber-500" />

          <div className="p-8">
            <div className="flex flex-col items-center text-center">
              <motion.img
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.08 }}
                src="/assets/aistudio/New_Project_900f6116.jpg"
                alt="TTC Circular Studio Logo"
                referrerPolicy="no-referrer"
                className="w-64 aspect-[3/2] object-cover object-center rounded-md"
              />
              <p className="mt-2.5 text-sm font-medium text-slate-600">
                ভর্তি বিজ্ঞপ্তি অটোমেশন সিস্টেমে প্রবেশ করতে পাসওয়ার্ড দিন
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="login-passcode"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  অ্যাক্সেস পাসওয়ার্ড
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-emerald-600">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="login-passcode"
                    type={showPasscode ? 'text' : 'password'}
                    inputMode="numeric"
                    autoFocus
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="পাসওয়ার্ড লিখুন"
                    className="w-full pl-9 pr-10 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 font-times-en tracking-wider transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((prev) => !prev)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-emerald-700 transition-colors cursor-pointer"
                    aria-label={showPasscode ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখুন'}
                  >
                    {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2"
                >
                  {error}
                </motion.p>
              )}

              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-2.5 px-4 text-sm font-bold text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 hover:from-emerald-700 hover:via-teal-700 hover:to-sky-700 rounded-lg shadow-md transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>প্রবেশ করুন</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
