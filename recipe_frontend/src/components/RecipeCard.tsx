import Link from "next/link";
import type { Recipe } from "@/lib/api/types";

function badge(text: string) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
      {text}
    </span>
  );
}

// PUBLIC_INTERFACE
export function RecipeCard({ recipe }: { recipe: Recipe }) {
  /** Compact recipe card for list/grid display. */
  return (
    <article className="group rounded-xl border border-gray-200 bg-white overflow-hidden hover:shadow-sm transition-shadow">
      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-snug">
            <Link
              href={`/recipes/${encodeURIComponent(recipe.id)}`}
              className="hover:underline"
            >
              {recipe.title}
            </Link>
          </h3>
          {typeof recipe.ratingAvg === "number" && (
            <div className="text-sm text-gray-700 whitespace-nowrap">
              <span className="font-semibold">{recipe.ratingAvg.toFixed(1)}</span>
              <span className="text-gray-400"> / 5</span>
            </div>
          )}
        </div>

        {recipe.description && (
          <p className="text-sm text-gray-600 line-clamp-2">{recipe.description}</p>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          {recipe.cuisine ? badge(recipe.cuisine) : null}
          {recipe.diet && recipe.diet !== "None" ? badge(recipe.diet) : null}
          {recipe.prepMinutes ? badge(`${recipe.prepMinutes}m prep`) : null}
          {recipe.cookMinutes ? badge(`${recipe.cookMinutes}m cook`) : null}
        </div>

        {(recipe.allergens?.length ?? 0) > 0 && (
          <div className="text-xs text-gray-500 pt-1">
            Allergens: {recipe.allergens!.join(", ")}
          </div>
        )}
      </div>

      <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span>{recipe.authorName ? `By ${recipe.authorName}` : "Community"}</span>
        <span className="text-gray-400 group-hover:text-gray-600">
          View →
        </span>
      </div>
    </article>
  );
}
