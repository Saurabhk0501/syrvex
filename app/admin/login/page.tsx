"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Loader2,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      router.replace("/admin");
      router.refresh();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080D1B] px-5 py-12 text-white">

      <div className="w-full max-w-md">

        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-wider">
            SYRVEX
          </h1>
          <p className="mt-2 text-xs tracking-[0.4em] text-violet-400">
            TECHNOLOGIES
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#111827] p-8 shadow-2xl">

          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10">
              <ShieldCheck size={34} className="text-violet-400" />
            </div>

            <h2 className="text-3xl font-bold">
              Welcome Back
            </h2>

            <p className="mt-3 text-sm text-slate-400">
              Sign in to your admin portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label htmlFor="email" className="mb-2 block text-sm">
                Email Address
              </label>

              <div className="relative">
                <Mail size={18} className="absolute left-4 top-4 text-slate-500" />

                <input
                  id="email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Admin email address"
                  className="w-full rounded-xl border border-white/10 bg-[#080D1B] py-3 pl-12 pr-4 outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm">
                Password
              </label>

              <div className="relative">
                <Lock size={18} className="absolute left-4 top-4 text-slate-500" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-white/10 bg-[#080D1B] py-3 pl-12 pr-12 outline-none focus:border-violet-500"
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-4 text-slate-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-violet-600 py-3 font-semibold hover:bg-violet-700 disabled:opacity-50"
            >
              {loading ? (
                <><Loader2 size={20} className="animate-spin" /> Signing in...</>
              ) : (
                <>Sign In <ArrowRight size={20} /></>
              )}
            </button>

          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Authorized personnel only
          </p>

        </div>

        <Link
          href="/"
          className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-violet-400"
        >
          <ArrowLeft size={17} />
          Back to Website
        </Link>

      </div>
    </main>
  );
}
