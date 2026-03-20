"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import {
  addReview,
  addShoppingListItems,
  getRecipe,
  listReviews,
  toggleFavorite,
} from "@/lib/api/client";
import { useAuth } from "@/lib/auth/AuthProvider";
import type { Recipe, Review } from "@/lib/api/types";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-semibold mt-6">{children}</h2>;
}

// PUBLIC_INTERFACE
export default function RecipeDetailClient() {
  /** Client-side interactive recipe detail view. */
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { token, isAuthenticated } = useAuth();

  const recipeId = params?.id;

  const [recipe, setRecipe] = React.useState<Recipe | null>(null);
  const [reviews, setReviews] = React.useState<Review[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [reviewRating, setReviewRating] = React.useState(5);
  const [reviewComment, setReviewComment] = React.useState("");

  React.useEffect(() => {
    async function load() {
      if (!recipeId) return;
      setLoading(true);
      setError(null);
      try {
        const r = await getRecipe(String(recipeId));
        if (!r) {
          router.push("/not-found");
          return;
        }
        setRecipe(r);
        const revs = await listReviews(r.id);
        setReviews(revs);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load recipe");
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [recipeId, router]);

  async function onToggleFavorite() {
    if (!token) {
      router.push("/login");
      return;
    }
    await toggleFavorite(String(recipeId), token);
  }

  async function onAddToShoppingList() {
    if (!token) {
      router.push("/login");
      return;
    }
    if (!recipe) return;

    await addShoppingListItems(
      recipe.ingredients.map((i) => ({ name: i.name, quantity: i.quantity })),
      token
    );
    router.push("/shopping-list");
  }

  async function onSubmitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!token) {
      router.push("/login");
      return;
    }
    if (!recipe) return;

    const newReview = await addReview(
      recipe.id,
      reviewRating,
      reviewComment.trim() ? reviewComment.trim() : undefined,
      token
    );
    setReviews((prev) => [newReview, ...prev]);
    setReviewComment("");
    setReviewRating(5);
  }

  if (loading) return <div className="text-sm text-gray-600">Loading…</div>;
  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-white p-6">
        <div className="font-semibold text-red-700">Error</div>
        <div className="text-sm text-gray-700 mt-1">{error}</div>
      </div>
    );
  }
  if (!recipe) return null;

  return (
    <div className="max-w-3xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {recipe.title}
          </h1>
          {recipe.description && (
            <p className="mt-2 text-gray-600">{recipe.description}</p>
          )}
          <div className="mt-3 text-sm text-gray-600 flex flex-wrap gap-2">
            {recipe.cuisine && (
              <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700">
                {recipe.cuisine}
              </span>
            )}
            {recipe.diet && recipe.diet !== "None" && (
              <span className="px-2 py-0.5 rounded-full bg-gray-50 border border-gray-200">
                {recipe.diet}
              </span>
            )}
            {typeof recipe.ratingAvg === "number" && (
              <span className="px-2 py-0.5 rounded-full bg-yellow-50 border border-yellow-100 text-yellow-800">
                {recipe.ratingAvg.toFixed(1)} / 5 ({recipe.ratingCount ?? 0})
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={onToggleFavorite}
            className="px-4 py-2 rounded-md border border-gray-200 bg-white hover:bg-gray-100"
          >
            Favorite
          </button>
          <button
            type="button"
            onClick={onAddToShoppingList}
            className="px-4 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700"
          >
            Add to shopping list
          </button>
          {!isAuthenticated && (
            <div className="text-xs text-gray-500">Login required for actions.</div>
          )}
        </div>
      </div>

      <SectionTitle>Ingredients</SectionTitle>
      <ul className="mt-2 space-y-2">
        {recipe.ingredients.map((ing, idx) => (
          <li
            key={`${ing.name}-${idx}`}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 flex items-center justify-between gap-2"
          >
            <span className="font-medium">{ing.name}</span>
            <span className="text-sm text-gray-600">{ing.quantity || ""}</span>
          </li>
        ))}
      </ul>

      <SectionTitle>Steps</SectionTitle>
      <ol className="mt-2 space-y-2 list-decimal list-inside">
        {recipe.steps.map((s, idx) => (
          <li
            key={idx}
            className="rounded-lg border border-gray-200 bg-white px-4 py-3"
          >
            {s}
          </li>
        ))}
      </ol>

      <SectionTitle>Reviews</SectionTitle>
      <form
        onSubmit={onSubmitReview}
        className="mt-2 rounded-xl border border-gray-200 bg-white p-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-gray-700">Rating</span>
            <select
              value={reviewRating}
              onChange={(e) => setReviewRating(Number(e.target.value))}
              className="px-3 py-2 rounded-md border border-gray-200"
            >
              {[5, 4, 3, 2, 1].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label className="sm:col-span-2 flex flex-col gap-1">
            <span className="text-sm text-gray-700">Comment</span>
            <input
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Write a quick note…"
              className="px-3 py-2 rounded-md border border-gray-200"
            />
          </label>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700"
          >
            Submit review
          </button>
          {!isAuthenticated && (
            <span className="text-xs text-gray-500">
              You’ll be redirected to login if needed.
            </span>
          )}
        </div>
      </form>

      <div className="mt-4 space-y-3">
        {reviews.length === 0 ? (
          <div className="text-sm text-gray-600">No reviews yet.</div>
        ) : (
          reviews.map((rv) => (
            <article
              key={rv.id}
              className="rounded-xl border border-gray-200 bg-white p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="font-semibold">{rv.userDisplayName || "User"}</div>
                <div className="text-sm text-gray-700">{rv.rating} / 5</div>
              </div>
              {rv.comment && <p className="mt-2 text-gray-700">{rv.comment}</p>}
              <div className="mt-2 text-xs text-gray-500">
                {new Date(rv.createdAt).toLocaleString()}
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
