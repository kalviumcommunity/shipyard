"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container">
      <div className="error-state" role="alert">
        <h1 className="error-title">Something went wrong</h1>
        <p className="error-sub">
          We could not load this page. Please try again.
        </p>
        <button className="retry-button" type="button" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
