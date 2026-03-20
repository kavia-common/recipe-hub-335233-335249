"use client";

import React from "react";

type Props = {
  q: string;
  cuisine: string;
  diet: string;
  allergen: string;
  onChange: (next: { q: string; cuisine: string; diet: string; allergen: string }) => void;
};

// PUBLIC_INTERFACE
export function RecipeFilters(props: Props) {
  /** Controlled filters form for browse/search. */
  const { q, cuisine, diet, allergen, onChange } = props;

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4">
      <h2 className="font-semibold">Search & Filters</h2>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-gray-700">Search</span>
          <input
            value={q}
            onChange={(e) => onChange({ q: e.target.value, cuisine, diet, allergen })}
            placeholder="e.g., pasta, curry..."
            className="px-3 py-2 rounded-md border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm text-gray-700">Cuisine</span>
          <select
            value={cuisine}
            onChange={(e) => onChange({ q, cuisine: e.target.value, diet, allergen })}
            className="px-3 py-2 rounded-md border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Any</option>
            <option value="Italian">Italian</option>
            <option value="Mexican">Mexican</option>
            <option value="Indian">Indian</option>
            <option value="Chinese">Chinese</option>
            <option value="Japanese">Japanese</option>
            <option value="Thai">Thai</option>
            <option value="American">American</option>
            <option value="Mediterranean">Mediterranean</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm text-gray-700">Diet</span>
          <select
            value={diet}
            onChange={(e) => onChange({ q, cuisine, diet: e.target.value, allergen })}
            className="px-3 py-2 rounded-md border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Any</option>
            <option value="None">None</option>
            <option value="Vegan">Vegan</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Keto">Keto</option>
            <option value="Gluten-Free">Gluten-Free</option>
            <option value="Paleo">Paleo</option>
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm text-gray-700">Exclude allergen</span>
          <input
            value={allergen}
            onChange={(e) => onChange({ q, cuisine, diet, allergen: e.target.value })}
            placeholder="e.g., Dairy"
            className="px-3 py-2 rounded-md border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </label>
      </div>

      <p className="mt-3 text-xs text-gray-500">
        Note: Filtering is client-side when backend endpoints are not available yet.
      </p>
    </section>
  );
}
