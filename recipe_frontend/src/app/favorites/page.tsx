"use client";

import React from "react";
import { RecipeCard } from "@/components/RecipeCard";
import { listFavorites } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useRouter } from "next/navigation";
import type { Recipe } from "@/lib/api/types";

export default function FavoritesPage() {
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();

  const [items, setItems] = React.useState<Recipe[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        if (!token) {
          setItems([]);
          return;
        }
        const favs = await listFavorites(token);
        setItems(favs);
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [token]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Favorites</h1>
          <p className="mt-1 text-gray-600">
            Your saved recipes (requires backend support).
          </p>
        </div>
        {!isAuthenticated && (
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="px-4 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700"
          >
            Login
          </button>
        )}
      </div>

      {loading ? (
        <div className="text-sm text-gray-600">Loading…</div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="font-semibold">No favorites yet</div>
          <div className="text-sm text-gray-600 mt-1">
            Favorite recipes from a recipe detail page.
          </div>
        </div>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </section>
      )}
    </div>
  );
}
