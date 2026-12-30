import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-6xl font-bold text-white">404</p>
      <h1 className="text-2xl font-semibold text-[#3B2F2F]">Page not found</h1>
      <p className="max-w-md text-sm text-[#5C4A3A]">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/products"
        className="mt-2 inline-flex h-10 items-center rounded-md bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-[#3d3d3d]"
      >
        Go back Products
      </Link>
    </div>
  );
}
