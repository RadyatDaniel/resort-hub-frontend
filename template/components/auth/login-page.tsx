"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Mail,
  Phone,
  Eye,
  EyeOff,
  Lock,
  Shield,
  Leaf,
  ChevronRight,
  User,
} from "lucide-react";

type AuthMode = "login" | "signup";
type InputMethod = "email" | "phone";

interface LoginPageProps {
  onEnter: () => void;
}

export function LoginPage({ onEnter }: LoginPageProps) {
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [inputMethod, setInputMethod] = useState<InputMethod>("email");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    password: "",
    name: "",
    confirmPassword: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onEnter();
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Full-page background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/resort-hero.jpg"
          alt="Luxury resort view"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Multi-layer dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/75" />
        <div className="absolute inset-0 bg-[#064E3B]/30" />
      </div>

      {/* Floating ambient particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#F59E0B]/5 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-[#064E3B]/20 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-4 py-8 flex flex-col items-center gap-6">

        {/* Logo / Branding */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-[#F59E0B] flex items-center justify-center shadow-2xl shadow-[#F59E0B]/30">
            <Leaf className="w-8 h-8 text-[#064E3B]" strokeWidth={2.5} />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white tracking-tight">Resort Hub</h1>
            <p className="text-sm text-white/60 mt-0.5 tracking-wide uppercase">Intelligent Hospitality</p>
          </div>
        </div>

        {/* Glass Card */}
        <div
          className="w-full rounded-3xl border border-white/15 shadow-2xl overflow-hidden"
          style={{
            background: "rgba(6, 18, 12, 0.65)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
        >
          {/* Card Header — Auth Mode Tabs */}
          <div className="flex border-b border-white/10">
            <button
              onClick={() => setAuthMode("login")}
              className={`flex-1 py-4 text-sm font-semibold tracking-wide transition-all ${
                authMode === "login"
                  ? "text-[#F59E0B] border-b-2 border-[#F59E0B]"
                  : "text-white/50 hover:text-white/70"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setAuthMode("signup")}
              className={`flex-1 py-4 text-sm font-semibold tracking-wide transition-all ${
                authMode === "signup"
                  ? "text-[#F59E0B] border-b-2 border-[#F59E0B]"
                  : "text-white/50 hover:text-white/70"
              }`}
            >
              Create Account
            </button>
          </div>

          <div className="p-6 flex flex-col gap-5">
            {/* Greeting */}
            <div>
              <h2 className="text-xl font-bold text-white">
                {authMode === "login" ? "Welcome back" : "Join the experience"}
              </h2>
              <p className="text-sm text-white/50 mt-1">
                {authMode === "login"
                  ? "Sign in to access your personal concierge."
                  : "Create your guest profile to get started."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              {/* Full name — signup only */}
              {authMode === "signup" && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-white/60 uppercase tracking-wider">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="text"
                      placeholder="Amara Bekele"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white placeholder-white/30 border border-white/10 focus:border-[#F59E0B]/60 focus:outline-none transition-colors"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                    />
                  </div>
                </div>
              )}

              {/* Input method toggle */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-white/60 uppercase tracking-wider">
                    Contact
                  </label>
                  {/* Toggle pill */}
                  <div
                    className="flex rounded-lg overflow-hidden border border-white/10 text-xs"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  >
                    <button
                      type="button"
                      onClick={() => setInputMethod("email")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 font-medium transition-all ${
                        inputMethod === "email"
                          ? "bg-[#F59E0B] text-[#064E3B]"
                          : "text-white/50 hover:text-white/70"
                      }`}
                    >
                      <Mail className="w-3 h-3" />
                      Email
                    </button>
                    <button
                      type="button"
                      onClick={() => setInputMethod("phone")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 font-medium transition-all ${
                        inputMethod === "phone"
                          ? "bg-[#F59E0B] text-[#064E3B]"
                          : "text-white/50 hover:text-white/70"
                      }`}
                    >
                      <Phone className="w-3 h-3" />
                      Phone
                    </button>
                  </div>
                </div>

                {/* Email input */}
                {inputMethod === "email" && (
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="email"
                      placeholder="guest@resorthub.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white placeholder-white/30 border border-white/10 focus:border-[#F59E0B]/60 focus:outline-none transition-colors"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                    />
                  </div>
                )}

                {/* Phone input */}
                {inputMethod === "phone" && (
                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-white/40" />
                      <span className="text-xs text-white/40 font-medium">+251</span>
                    </div>
                    <input
                      type="tel"
                      placeholder="912 345 678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-20 pr-4 py-3 rounded-xl text-sm text-white placeholder-white/30 border border-white/10 focus:border-[#F59E0B]/60 focus:outline-none transition-colors"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                    />
                  </div>
                )}
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-white/60 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-10 pr-10 py-3 rounded-xl text-sm text-white placeholder-white/30 border border-white/10 focus:border-[#F59E0B]/60 focus:outline-none transition-colors"
                    style={{ background: "rgba(255,255,255,0.07)" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm password — signup only */}
              {authMode === "signup" && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-white/60 uppercase tracking-wider">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white placeholder-white/30 border border-white/10 focus:border-[#F59E0B]/60 focus:outline-none transition-colors"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                    />
                  </div>
                </div>
              )}

              {/* Forgot password — login only */}
              {authMode === "login" && (
                <div className="flex justify-end -mt-1">
                  <button type="button" className="text-xs text-[#F59E0B]/80 hover:text-[#F59E0B] transition-colors">
                    Forgot password?
                  </button>
                </div>
              )}

              {/* Primary CTA */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm text-[#064E3B] tracking-wide transition-all active:scale-95 shadow-lg shadow-[#F59E0B]/20 hover:shadow-[#F59E0B]/40 mt-1"
                style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)" }}
              >
                {authMode === "login" ? "Enter the Resort" : "Create My Profile"}
                <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-xs text-white/30 font-medium">or continue with</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* Telebirr Login */}
            <button
              onClick={onEnter}
              className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl border border-white/15 hover:border-white/25 transition-all active:scale-95 group"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              {/* Telebirr logo colors: teal/blue brand */}
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-black text-xs"
                style={{ background: "linear-gradient(135deg, #00AEEF, #0072BC)" }}>
                T
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-white group-hover:text-white/90">
                  Secure Login with Telebirr
                </p>
                <p className="text-xs text-white/40">Powered by Ethio Telecom</p>
              </div>
              <Shield className="w-4 h-4 text-[#00AEEF] ml-auto" />
            </button>

            {/* Footer switch */}
            <p className="text-center text-xs text-white/40">
              {authMode === "login" ? (
                <>
                  New to Resort Hub?{" "}
                  <button
                    type="button"
                    onClick={() => setAuthMode("signup")}
                    className="text-[#F59E0B] font-semibold hover:text-[#F59E0B]/80 transition-colors"
                  >
                    Sign Up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setAuthMode("login")}
                    className="text-[#F59E0B] font-semibold hover:text-[#F59E0B]/80 transition-colors"
                  >
                    Sign In
                  </button>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-xs text-white/25 text-center">
          Protected by end-to-end encryption. Resort Hub &copy; 2025.
        </p>
      </div>
    </div>
  );
}
