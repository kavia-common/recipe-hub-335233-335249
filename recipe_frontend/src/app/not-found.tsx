import React from "react";

export default function NotFound() {
  return (
    <div className="max-w-2xl">
      <div className="rounded-xl border border-gray-200 bg-white p-6" role="alert" aria-live="assertive">
        <h1 className="text-2xl font-semibold tracking-tight">404 – Page Not Found</h1>
        <p className="mt-2 text-gray-600">The page you’re looking for doesn’t exist.</p>
      </div>
    </div>
  );
}
