"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Hammer, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Avatar from "@/components/Avatar";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function handleLogout() {
    logout();
    setOpen(false);
    router.push("/");
  }

  function scrollToHowItWorks(e: React.MouseEvent) {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById("how-it-works");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else router.push("/#how-it-works");
  }

  const dashboardHref = user?.role === "ARTISAN" ? "/artisan-dashboard" : "/customer-dashboard";

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold text-emerald-600">
          <Hammer size={22} strokeWidth={2.25} />
          Àrán
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/search" className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
            Find an artisan
          </Link>
          <Link
            href="/#how-it-works"
            onClick={scrollToHowItWorks}
            className="text-sm font-medium text-gray-600 transition hover:text-emerald-600"
          >
            How it works
          </Link>
          {user ? (
            <>
              <Link
                href={dashboardHref}
                className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-emerald-600"
              >
                <Avatar src={user.avatarUrl} name={user.name} size="sm" />
                <span className="hidden lg:inline">{user.name.split(" ")[0]}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-600 transition hover:text-emerald-600"
              >
                <LogOut size={16} />
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600 hover:shadow-lg"
              >
                Join as artisan
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-gray-100 bg-white px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-3 pt-3">
            <Link href="/search" onClick={() => setOpen(false)} className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
              Find an artisan
            </Link>
            <Link href="/#how-it-works" onClick={scrollToHowItWorks} className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
              How it works
            </Link>
            {user ? (
              <>
                <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                  <Avatar src={user.avatarUrl} name={user.name} />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.role === "ARTISAN" ? "Artisan" : "Customer"}</p>
                  </div>
                </div>
                <Link href={dashboardHref} onClick={() => setOpen(false)} className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="text-left text-sm font-medium text-gray-600 transition hover:text-emerald-600">
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)} className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
                  Log in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="w-fit rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Join as artisan
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
