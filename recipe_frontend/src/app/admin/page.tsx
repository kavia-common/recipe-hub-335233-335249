"use client";

import React from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold tracking-tight">Admin / Moderation</h1>
      <p className="mt-2 text-gray-600">
        Placeholder UI for moderation of user-submitted content.
      </p>

      {!isAuthenticated && (
        <div className="mt-4 rounded-xl border border-gray-200 bg-white p-5">
          <div className="font-semibold">Login required</div>
          <p className="mt-1 text-sm text-gray-600">
            Moderation requires an API token with admin privileges.
          </p>
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="mt-3 px-4 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700"
          >
            Go to Login
          </button>
        </div>
      )}

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold">Pending Recipes</h2>
          <p className="mt-2 text-sm text-gray-600">
            List, approve/reject, or request changes. (API endpoint TBD)
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold">Reported Reviews</h2>
          <p className="mt-2 text-sm text-gray-600">
            Review reports and remove abusive content. (API endpoint TBD)
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold">User Management</h2>
          <p className="mt-2 text-sm text-gray-600">
            Suspend accounts, reset tokens, audit activity. (API endpoint TBD)
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold">System</h2>
          <p className="mt-2 text-sm text-gray-600">
            Health, metrics, background jobs. (API endpoint TBD)
          </p>
        </section>
      </div>
    </div>
  );
}
