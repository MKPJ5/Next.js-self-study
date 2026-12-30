"use client";

import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";

function Navbar() {
  const [open, setOpen] = useState<boolean>(false);
  const black = useId();
  const router = useRouter();
  return (
    <header>
      <nav className="flex justify-between p-4">
        <Link href="/" prefetch="navigation">
          <Image
            className="h-5 w-25 dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
        </Link>
        <div className="flex justify-between gap-10 pr-2 max-md:hidden">
          <Link
            prefetch="prefetch"
            className="scale-105 transition-all duration-150 hover:text-blue-600"
            href="/products"
          >
            Products
          </Link>
          <Link className="scale-105 transition-all duration-150 hover:text-blue-600" href="/about">
            About
          </Link>
          <button
            type="button"
            onClick={() => {
              router.replace("/");
            }}
            className="scale-105 transition-all duration-150 hover:text-blue-600"
          >
            Document
          </button>
        </div>
        <button onClick={() => setOpen(true)} className="cursor-pointer md:hidden" type="button">
          <Menu />
        </button>
      </nav>
      {open && (
        <AnimatePresence>
          <motion.div
            key={black}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
          />
          <motion.div
            initial={{ x: 100 }}
            animate={{ x: 0 }}
            exit={{ x: 100 }}
            className="fixed top-0 right-0 z-50 flex h-full w-60 flex-col gap-4 bg-zinc-900 p-4 text-white"
          >
            <div className="flex justify-between">
              <Link href="/">
                <Image
                  className="h-5 w-20 dark:invert"
                  src="/next.svg"
                  alt="Next.js logo"
                  width={100}
                  height={20}
                  priority
                />
              </Link>

              <button onClick={() => setOpen(false)}>
                {<X className="cursor-pointer hover:text-blue-500" />}
              </button>
            </div>
            <div className="rounded-sm border-t-2" />
            <Link
              className="scale-105 transition-all duration-150 hover:text-blue-600"
              href="/products"
            >
              Products
            </Link>
            <Link
              className="scale-105 transition-all duration-150 hover:text-blue-600"
              href="/about"
            >
              About
            </Link>
            <Link
              target="_blank"
              className="scale-105 transition-all duration-150 hover:text-blue-600"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            >
              Document
            </Link>
          </motion.div>
        </AnimatePresence>
      )}
    </header>
  );
}

export default Navbar;
