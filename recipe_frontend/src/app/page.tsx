"use client";

import React from "react";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeFilters } from "@/components/RecipeFilters";
import { healthCheck, listRecipes } from "@/lib/api/client";
import type { Recipe } from "@/lib/api/types";

export default function Home() {
  const [q, setQ] = React.useState("");
  const [cuisine, setCuisine] = React.useState("");
  const [diet, setDiet] = React.useState("");
  const [allergen, setAllergen] = React.useState("");

  const [recipes, setRecipes] = React.useState<Recipe[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [backendOk, setBackendOk] = React.useState<boolean | null>(null);

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const ok = await healthCheck();
      setBackendOk(ok);
      const data = await listRecipes({ q, cuisine, diet, allergen });
      setRecipes(data);
    } finally {
      setLoading(false);
    }
  }, [q, cuisine, diet, allergen]);

  React.useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50 to-white p-5">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          Find your next favorite recipe
        </h1>
        <p className="mt-2 text-gray-600">
          Browse, filter by cuisine/diet, save favorites, and build shopping lists.
        </p>
        <p className="mt-2 text-xs text-gray-500">
          Backend status:{" "}
          <span className="font-medium">
            {backendOk === null ? "checking…" : backendOk ? "connected" : "not reachable (demo mode)"}
          </span>
        </p>
      </div>

      <RecipeFilters
        q={q}
        cuisine={cuisine}
        diet={diet}
        allergen={allergen}
        onChange={(next) => {
          setQ(next.q);
          setCuisine(next.cuisine);
          setDiet(next.diet);
          setAllergen(next.allergen);
        }}
      />

      {loading ? (
        <div className="text-sm text-gray-600">Loading recipes…</div>
      ) : recipes.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="font-semibold">No recipes found</div>
          <div className="text-sm text-gray-600 mt-1">
            Try removing filters or searching a different term.
          </div>
        </div>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recipes.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </section>
      )}
    </div>
  );
}
