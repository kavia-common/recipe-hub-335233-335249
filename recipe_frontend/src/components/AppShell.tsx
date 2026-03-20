"use client";

import Link from "next/link";
import React from "react";
import { useAuth } from "@/lib/auth/AuthProvider";

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900"
    >
      {children}
    </Link>
  );
}

// PUBLIC_INTERFACE
export function AppShell({ children }: { children: React.ReactNode }) {
  /** App shell with header navigation; optimized for responsive layouts. */
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
          <Link href="/" className="font-semibold tracking-tight">
            Recipe Hub
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <NavLink href="/">Browse</NavLink>
            <NavLink href="/favorites">Favorites</NavLink>
            <NavLink href="/shopping-list">Shopping List</NavLink>
            <NavLink href="/submit">Submit</NavLink>
            <NavLink href="/admin">Admin</NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="px-3 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700"
            >
              {isAuthenticated ? "Account" : "Login"}
            </Link>
            {isAuthenticated && (
              <button
                type="button"
                onClick={logout}
                className="px-3 py-2 rounded-md text-sm font-medium border border-gray-200 hover:bg-gray-100"
              >
                Logout
              </button>
            )}
          </div>
        </div>

        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="mx-auto max-w-6xl px-2 py-2 flex items-center justify-between">
            <NavLink href="/">Browse</NavLink>
            <NavLink href="/favorites">Fav</NavLink>
            <NavLink href="/shopping-list">List</NavLink>
            <NavLink href="/submit">Submit</NavLink>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>

      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-500">
          Static-export demo UI. Configure{" "}
          <code className="px-1 py-0.5 bg-gray-100 rounded">
            NEXT_PUBLIC_API_BASE_URL
          </code>{" "}
          to connect to your backend.
        </div>
      </footer>
    </div>
  );
}
