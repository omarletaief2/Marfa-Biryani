"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, User, Mail, Phone, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login as adminLogin } from "@/lib/admin-store";
import { signIn, signUp, setSessionDirect } from "@/lib/auth-store";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginForm.email || !loginForm.password) return;
    if (adminLogin(loginForm.email, loginForm.password)) {
      setSessionDirect("Marfa Admin", loginForm.email);
      router.push("/admin");
      return;
    }
    setError("");
    const result = await signIn(loginForm.email, loginForm.password);
    if (result.error) {
      setError(result.error);
      return;
    }
    setSubmitted(true);
    setLoginForm({ email: "", password: "" });
    router.refresh();
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupForm.name || !signupForm.email || !signupForm.phone || !signupForm.password) return;
    if (signupForm.password !== signupForm.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    const result = await signUp(signupForm.name, signupForm.email, signupForm.phone, signupForm.password);
    if (result.error) {
      setError(result.error);
      return;
    }
    setSubmitted(true);
    setSignupForm({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
    router.refresh();
  };

  const tabClass = (tab: "login" | "signup") =>
    `flex-1 py-4 text-center font-body text-sm tracking-widest uppercase transition-colors cursor-pointer ${
      mode === tab
        ? "text-dark border-b-2 border-gold"
        : "text-dark/30 hover:text-dark/60 border-b-2 border-transparent"
    }`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6 py-32">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-10">
            <Link
              href="/"
              className="font-heading text-dark text-2xl tracking-wide inline-block mb-8"
            >
              Marfa Biryani
            </Link>

            <div className="flex border-b border-dark/10">
              <button className={tabClass("signup")} onClick={() => setMode("signup")}>
                Create Account
              </button>
              <button className={tabClass("login")} onClick={() => setMode("login")}>
                Sign In
              </button>
            </div>
          </div>

          {error && (
            <motion.p
              className="text-sm text-red-600 bg-red-50 px-4 py-3 mb-4 text-center"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {error}
            </motion.p>
          )}

          <AnimatePresence mode="wait">
            {mode === "login" ? (
              <motion.form
                key="login"
                onSubmit={handleLogin}
                className="space-y-5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
              >
                <div className="relative">
                  <label htmlFor="login-email" className="sr-only">Email</label>
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark/30" />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="Email Address"
                    value={loginForm.email}
                    onChange={(e) => { setLoginForm({ ...loginForm, email: e.target.value }); setError(""); }}
                    required
                    className="w-full pl-11 pr-6 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div className="relative">
                  <label htmlFor="login-password" className="sr-only">Password</label>
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark/30" />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={loginForm.password}
                    onChange={(e) => { setLoginForm({ ...loginForm, password: e.target.value }); setError(""); }}
                    required
                    className="w-full pl-11 pr-12 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-dark/30 hover:text-dark/60 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-gold text-dark font-body font-medium tracking-wide py-4 px-8 hover:bg-[#C5A031] transition-colors"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  Sign In
                </motion.button>
              </motion.form>
            ) : (
              <motion.form
                key="signup"
                onSubmit={handleSignup}
                className="space-y-5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <div className="relative">
                  <label htmlFor="signup-name" className="sr-only">Full Name</label>
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark/30" />
                  <input
                    id="signup-name"
                    type="text"
                    placeholder="Full Name"
                    value={signupForm.name}
                    onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                    required
                    className="w-full pl-11 pr-6 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div className="relative">
                  <label htmlFor="signup-email" className="sr-only">Email</label>
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark/30" />
                  <input
                    id="signup-email"
                    type="email"
                    placeholder="Email Address"
                    value={signupForm.email}
                    onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                    required
                    className="w-full pl-11 pr-6 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div className="relative">
                  <label htmlFor="signup-phone" className="sr-only">Phone</label>
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark/30" />
                  <input
                    id="signup-phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={signupForm.phone}
                    onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                    required
                    className="w-full pl-11 pr-6 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div className="relative">
                  <label htmlFor="signup-password" className="sr-only">Password</label>
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark/30" />
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={signupForm.password}
                    onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                    required
                    minLength={6}
                    className="w-full pl-11 pr-12 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-dark/30 hover:text-dark/60 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <div className="relative">
                  <label htmlFor="signup-confirm" className="sr-only">Confirm Password</label>
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark/30" />
                  <input
                    id="signup-confirm"
                    type="password"
                    placeholder="Confirm Password"
                    value={signupForm.confirmPassword}
                    onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                    required
                    minLength={6}
                    className="w-full pl-11 pr-6 py-4 bg-white border border-dark/10 text-dark placeholder:text-dark/30 font-body focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-gold text-dark font-body font-medium tracking-wide py-4 px-8 hover:bg-[#C5A031] transition-colors"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  Create Account
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>

        </motion.div>
      </div>
    </div>
  );
}
