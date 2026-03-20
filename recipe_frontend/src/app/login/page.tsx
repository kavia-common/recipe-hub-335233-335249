"use client";

import React from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { token, isAuthenticated, login, logout } = useAuth();
  const router = useRouter();

  const [input, setInput] = React.useState("");
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await login(input);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save token");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold tracking-tight">Login</h1>
      <p className="mt-2 text-gray-600">
        This static site uses an API token stored in your browser (localStorage).
      </p>

      <form onSubmit={onSubmit} className="mt-5 rounded-xl border border-gray-200 bg-white p-5">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-gray-700">API Token</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your token…"
            className="px-3 py-2 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </label>

        {error && (
          <div className="mt-3 text-sm text-red-600" role="alert">
            {error}
          </div>
        )}

        <div className="mt-4 flex items-center gap-2">
          <button
            type="submit"
            disabled={saving || input.trim().length === 0}
            className="px-4 py-2 rounded-md bg-blue-600 text-white font-medium disabled:opacity-50 hover:bg-blue-700"
          >
            {saving ? "Saving…" : "Save token"}
          </button>
          {isAuthenticated && (
            <button
              type="button"
              onClick={logout}
              className="px-4 py-2 rounded-md border border-gray-200 hover:bg-gray-100"
            >
              Clear token
            </button>
          )}
        </div>

        <div className="mt-4 text-xs text-gray-500">
          Current token:{" "}
          <span className="font-mono">
            {token ? `${token.slice(0, 6)}…${token.slice(-4)}` : "(none)"}
          </span>
        </div>
      </form>
    </div>
  );
}
