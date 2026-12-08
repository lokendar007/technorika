'use client';

import { useEffect } from 'react';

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
    <div className="bg-dark text-light min-vh-100 d-flex align-items-center justify-content-center text-center p-4">
      <div>
        <h1 className="display-4 fw-bold text-danger font-heading mb-3">Something Went Wrong</h1>
        <p className="text-muted mb-4">
          An unexpected error occurred. Please try again.
        </p>
        <button onClick={() => reset()} className="btn btn-gradient">
          Try Again
        </button>
      </div>
    </div>
  );
}
