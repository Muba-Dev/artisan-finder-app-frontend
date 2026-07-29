import Link from "next/link";
import { Hammer } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 font-display text-base font-bold text-emerald-600">
              <Hammer size={18} />
              Àrán
            </div>
            <p className="mt-3 text-sm text-gray-500">
              Connecting Nigerian households with verified plumbers, electricians, carpenters, tailors, and more —
              city by city.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <Link href="/search" className="text-sm text-gray-500 transition hover:text-emerald-600">
              Browse artisans
            </Link>
            <Link href="/register" className="text-sm text-gray-500 transition hover:text-emerald-600">
              Become an artisan
            </Link>
            <Link href="/login" className="text-sm text-gray-500 transition hover:text-emerald-600">
              Sign in
            </Link>
          </div>
        </div>
        <div className="mt-10 border-t border-gray-100 pt-6 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} Àrán. Built for Nigerian artisans.
        </div>
      </div>
    </footer>
  );
}
