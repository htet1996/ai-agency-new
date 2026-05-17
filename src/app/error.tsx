"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <p className="text-5xl mb-4">⚠️</p>
      <h1 className="text-xl font-semibold text-slate-200 mb-2">Something went wrong</h1>
      <p className="text-slate-400 mb-8 max-w-md text-sm">{error.message}</p>
      <div className="flex gap-4">
        <button onClick={reset} className="btn-gold">Try Again</button>
        <Link href="/" className="btn-outline">Go Home</Link>
      </div>
    </div>
  );
}
