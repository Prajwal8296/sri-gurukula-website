"use client";

import { useState } from "react";
import Image from "next/image";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const body = new FormData();
    body.set("username", username);
    body.set("password", password);
    const res = await fetch("/api/admin/login", { method: "POST", body });
    setBusy(false);
    if (res.ok) {
      const next = new URLSearchParams(window.location.search).get("next");
      window.location.assign(next && next.startsWith("/") ? next : "/admin");
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Login failed.");
    }
  }

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-mist px-4 py-16">
      <div className="w-full max-w-sm rounded-sm border border-brand/10 bg-white p-8 shadow-sm">
        <Image src="/images/logo.png" alt="Sri Gurukula" width={1600} height={413} className="h-9 w-auto" />
        <h1 className="mt-7 font-display text-2xl text-brand-strong">Admin sign in</h1>
        <p className="mt-1 text-sm text-ink/60">Manage the website’s media and details.</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="username" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink/60">
              Username
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              placeholder="admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-sm border border-brand/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/40"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ink/60">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoFocus
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-sm border border-brand/15 bg-white px-4 py-3 text-sm text-ink focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/40"
            />
          </div>
          {error ? (
            <p role="alert" className="text-sm text-accent-strong">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-11 w-full items-center justify-center rounded-full bg-accent-strong text-sm font-medium text-white transition-colors hover:bg-accent-deep disabled:opacity-60"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
