import RecipeDetailClient from "@/app/recipes/[id]/RecipeDetailClient";

/**
 * For `output: "export"`, Next.js must know which dynamic routes to pre-render.
 * We include demo ids so the static export builds. When the backend supports
 * listing recipe ids, expand this list at build-time.
 */
export const dynamicParams = false;

// PUBLIC_INTERFACE
export function generateStaticParams(): { id: string }[] {
  /** Static params for recipe detail pages included in the static export. */
  return [{ id: "demo-1" }, { id: "demo-2" }];
}

export default function RecipeDetailPage() {
  return <RecipeDetailClient />;
}
