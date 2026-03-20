"use client";

import React from "react";
import { submitRecipe } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useRouter } from "next/navigation";
import type { Cuisine, Diet } from "@/lib/api/types";

type Ingredient = { name: string; quantity?: string };

export default function SubmitRecipePage() {
  const { token } = useAuth();
  const router = useRouter();

  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [cuisine, setCuisine] = React.useState<Cuisine | "">("");
  const [diet, setDiet] = React.useState<Diet | "">("");
  const [allergens, setAllergens] = React.useState("");

  const [ingredients, setIngredients] = React.useState<Ingredient[]>([
    { name: "", quantity: "" },
  ]);
  const [steps, setSteps] = React.useState<string[]>([""]);

  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!token) {
      router.push("/login");
      return;
    }
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    const cleanedIngredients = ingredients
      .map((i) => ({ name: i.name.trim(), quantity: i.quantity?.trim() || undefined }))
      .filter((i) => i.name.length > 0);

    const cleanedSteps = steps.map((s) => s.trim()).filter((s) => s.length > 0);

    if (cleanedIngredients.length === 0) {
      setError("Add at least one ingredient.");
      return;
    }
    if (cleanedSteps.length === 0) {
      setError("Add at least one step.");
      return;
    }

    setSaving(true);
    try {
      const created = await submitRecipe(
        {
          title: title.trim(),
          description: description.trim() || undefined,
          cuisine: cuisine || undefined,
          diet: diet || undefined,
          allergens: allergens
            .split(",")
            .map((a) => a.trim())
            .filter(Boolean),
          ingredients: cleanedIngredients,
          steps: cleanedSteps,
          prepMinutes: undefined,
          cookMinutes: undefined,
          servings: undefined,
          imageUrl: undefined,
        },
        token
      );
      router.push(`/recipes/${encodeURIComponent(created.id)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit recipe");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold tracking-tight">Submit a Recipe</h1>
      <p className="mt-1 text-gray-600">
        Share your recipe with the community. Requires login (API token).
      </p>

      <form onSubmit={onSubmit} className="mt-4 rounded-xl border border-gray-200 bg-white p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1 sm:col-span-2">
            <span className="text-sm text-gray-700">Title *</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="px-3 py-2 rounded-md border border-gray-200"
            />
          </label>

          <label className="flex flex-col gap-1 sm:col-span-2">
            <span className="text-sm text-gray-700">Description</span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="px-3 py-2 rounded-md border border-gray-200"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-gray-700">Cuisine</span>
            <select
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value as Cuisine | "")}
              className="px-3 py-2 rounded-md border border-gray-200 bg-white"
            >
              <option value="">Select…</option>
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
              onChange={(e) => setDiet(e.target.value as Diet | "")}
              className="px-3 py-2 rounded-md border border-gray-200 bg-white"
            >
              <option value="">Select…</option>
              <option value="None">None</option>
              <option value="Vegan">Vegan</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Keto">Keto</option>
              <option value="Gluten-Free">Gluten-Free</option>
              <option value="Paleo">Paleo</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 sm:col-span-2">
            <span className="text-sm text-gray-700">Allergens (comma-separated)</span>
            <input
              value={allergens}
              onChange={(e) => setAllergens(e.target.value)}
              placeholder="e.g., Dairy, Nuts"
              className="px-3 py-2 rounded-md border border-gray-200"
            />
          </label>
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-semibold">Ingredients *</h2>
          <div className="mt-2 space-y-2">
            {ingredients.map((ing, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  value={ing.name}
                  onChange={(e) =>
                    setIngredients((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, name: e.target.value } : p))
                    )
                  }
                  placeholder="Ingredient"
                  className="px-3 py-2 rounded-md border border-gray-200 sm:col-span-2"
                />
                <input
                  value={ing.quantity || ""}
                  onChange={(e) =>
                    setIngredients((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, quantity: e.target.value } : p))
                    )
                  }
                  placeholder="Quantity"
                  className="px-3 py-2 rounded-md border border-gray-200"
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIngredients((p) => [...p, { name: "", quantity: "" }])}
            className="mt-2 px-3 py-2 rounded-md border border-gray-200 hover:bg-gray-50 text-sm"
          >
            + Add ingredient
          </button>
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-semibold">Steps *</h2>
          <div className="mt-2 space-y-2">
            {steps.map((s, idx) => (
              <textarea
                key={idx}
                value={s}
                onChange={(e) =>
                  setSteps((prev) => prev.map((p, i) => (i === idx ? e.target.value : p)))
                }
                rows={2}
                placeholder={`Step ${idx + 1}`}
                className="w-full px-3 py-2 rounded-md border border-gray-200"
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSteps((p) => [...p, ""])}
            className="mt-2 px-3 py-2 rounded-md border border-gray-200 hover:bg-gray-50 text-sm"
          >
            + Add step
          </button>
        </div>

        {error && (
          <div className="mt-4 text-sm text-red-600" role="alert">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="mt-6 px-4 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? "Submitting…" : "Submit recipe"}
        </button>
      </form>
    </div>
  );
}
