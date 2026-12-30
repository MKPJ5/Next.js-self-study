"use client";

import Link from "next/link";

type size = "sm" | "md" | "lg";

const sizeClasses: Record<size, string> = {
  sm: "h-4 px-3 py-4 text-sm gap-1.5",
  md: "h-5 p-4 text-sm gap-2",
  lg: "h-6 px-6 py-4 text-base gap-2.5",
};

interface ButtonProps {
  size: size;
  title: string;
  href: string;
}
function Button({ size, title, href }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex cursor-pointer items-center justify-center rounded-md bg-white font-sans text-black transition-colors duration-100 hover:bg-[#ffc17b] disabled:cursor-not-allowed disabled:opacity-50 ${sizeClasses[size]} `}
    >
      {title}
    </Link>
  );
}

export default Button;
