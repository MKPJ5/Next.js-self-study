"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function Error({ error, retry }: ErrorProps) {
  return (
    <div className="text-center font-sans text-white">
      <h2 className="text-2xl">Something went wrong!</h2>
      <p className="text-sm text-gray-500">{error.message}</p>
      <button
        className="my-2 cursor-pointer rounded-2xl bg-white px-3 text-black ring-1 ring-gray-400"
        onClick={() => retry()}
      >
        Try again
      </button>
    </div>
  );
}
