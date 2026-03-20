"use client";

import React from "react";
import { addShoppingListItems, getShoppingList } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useRouter } from "next/navigation";
import type { ShoppingListItem } from "@/lib/api/types";

export default function ShoppingListPage() {
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();

  const [items, setItems] = React.useState<ShoppingListItem[]>([]);
  const [loading, setLoading] = React.useState(true);

  const [name, setName] = React.useState("");
  const [quantity, setQuantity] = React.useState("");

  React.useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        if (!token) {
          setItems([]);
          return;
        }
        const data = await getShoppingList(token);
        setItems(data);
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [token]);

  async function onAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!token) {
      router.push("/login");
      return;
    }
    if (!name.trim()) return;

    const added = await addShoppingListItems(
      [{ name: name.trim(), quantity: quantity.trim() || undefined }],
      token
    );
    // Backend may return full list or newly created items; we handle both.
    if (Array.isArray(added) && added.length > 0) {
      setItems((prev) => [...added, ...prev]);
    }
    setName("");
    setQuantity("");
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Shopping List</h1>
          <p className="mt-1 text-gray-600">Generate from recipes or add items manually.</p>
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

      <form onSubmit={onAdd} className="mt-4 rounded-xl border border-gray-200 bg-white p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="sm:col-span-2 flex flex-col gap-1">
            <span className="text-sm text-gray-700">Item</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Tomatoes"
              className="px-3 py-2 rounded-md border border-gray-200"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm text-gray-700">Quantity</span>
            <input
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g., 2"
              className="px-3 py-2 rounded-md border border-gray-200"
            />
          </label>
        </div>
        <button
          type="submit"
          className="mt-3 px-4 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700"
        >
          Add item
        </button>
      </form>

      <div className="mt-4">
        {loading ? (
          <div className="text-sm text-gray-600">Loading…</div>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="font-semibold">No items yet</div>
            <div className="text-sm text-gray-600 mt-1">
              Add items above or from a recipe detail page.
            </div>
          </div>
        ) : (
          <ul className="space-y-2">
            {items.map((it) => (
              <li key={it.id} className="rounded-xl border border-gray-200 bg-white p-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <input type="checkbox" checked={it.checked} readOnly />
                  <div>
                    <div className="font-medium">{it.name}</div>
                    {it.quantity && <div className="text-sm text-gray-600">{it.quantity}</div>}
                  </div>
                </div>
                <div className="text-xs text-gray-500">Backend toggle TBD</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
