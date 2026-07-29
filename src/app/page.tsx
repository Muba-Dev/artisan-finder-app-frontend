"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, MapPin, Star, BadgeCheck, Hammer, Users, ShieldCheck, ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import type { ArtisanProfile } from "@/types";
import ArtisanCard from "@/components/ArtisanCard";

const CATEGORIES = [
  { name: "Plumber", icon: "🔧", count: "24 artisans" },
  { name: "Electrician", icon: "⚡", count: "18 artisans" },
  { name: "Carpenter", icon: "🪚", count: "15 artisans" },
  { name: "Tailor", icon: "✂️", count: "22 artisans" },
  { name: "Painter", icon: "🎨", count: "12 artisans" },
  { name: "Mechanic", icon: "🔩", count: "20 artisans" },
];

const STEPS = [
  {
    icon: Search,
    title: "Browse & Select",
    desc: "Search for trusted artisans by trade, location, or keyword. Compare ratings and reviews.",
  },
  {
    icon: Users,
    title: "Book Instantly",
    desc: "Select a date, describe your job, and get an instant estimate. No back-and-forth.",
  },
  {
    icon: ShieldCheck,
    title: "Get It Done",
    desc: "Your artisan shows up on time. Payment is released only when you're satisfied.",
  },
];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [featured, setFeatured] = useState<ArtisanProfile[]>([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  useEffect(() => {
    api.get<ArtisanProfile[]>("/api/artisans?limit=3")
      .then(setFeatured)
      .catch(() => {})
      .finally(() => setLoadingFeatured(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 to-surface px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-medium text-emerald-700">
              <Hammer size={14} />
              Nigeria&apos;s trusted artisan marketplace
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
              Find trusted artisans<br />near you
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500">
              Nigeria&apos;s premier platform for connecting skilled artisans with customers who need quality work done right.
            </p>

            <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 focus-within:border-emerald-500">
                <Search size={18} className="shrink-0 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by trade or keyword"
                  className="w-full text-sm outline-none placeholder:text-gray-400"
                />
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 focus-within:border-emerald-500 sm:w-48">
                <MapPin size={18} className="shrink-0 text-gray-400" />
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City or area"
                  className="w-full text-sm outline-none placeholder:text-gray-400"
                />
              </div>
              <Link
                href={`/search?search=${encodeURIComponent(search)}&city=${encodeURIComponent(city)}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600 hover:shadow-lg"
              >
                <Search size={16} />
                Find artisan
              </Link>
            </div>

            <p className="mt-6 text-sm text-gray-400">
              Join thousands of Nigerians using Àrán.
            </p>
          </div>
        </div>

        <div className="absolute -top-12 right-1/3 h-52 w-52 rounded-full bg-emerald-100/50 blur-3xl" />
        <div className="absolute -bottom-12 left-1/3 h-40 w-40 rounded-full bg-amber-100/50 blur-3xl" />
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="scroll-mt-24 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
              How it works
            </h2>
            <p className="mt-2 text-gray-500">
              Three simple steps to get the job done.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={step.title} className="relative rounded-2xl border border-gray-100 bg-white p-8 text-center transition-shadow hover:shadow-lg">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100">
                  <step.icon size={24} className="text-emerald-600" />
                </div>
                <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="font-display text-xl font-semibold text-gray-900">{step.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="bg-white px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
                Popular categories
              </h2>
              <p className="mt-2 text-gray-500">
                Browse verified artisans by profession, location, or rating.
              </p>
            </div>
            <Link
              href="/search"
              className="hidden items-center gap-1 text-sm font-semibold text-emerald-600 hover:text-emerald-700 md:flex"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                href={`/search?category=${encodeURIComponent(cat.name)}`}
                className="group flex flex-col items-center rounded-2xl border border-gray-100 bg-surface p-6 text-center transition hover:border-emerald-200 hover:shadow-lg"
              >
                <span className="text-3xl">{cat.icon}</span>
                <h3 className="mt-3 font-semibold text-gray-900 group-hover:text-emerald-700">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-gray-400">{cat.count}</p>
              </Link>
            ))}
          </div>

          <div className="mt-6 text-center md:hidden">
            <Link
              href="/search"
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600"
            >
              View all categories <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Artisans */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
              Featured artisans
            </h2>
            <p className="mt-2 text-gray-500">
              Highly rated professionals ready to help.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loadingFeatured ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-52 animate-pulse rounded-2xl bg-gray-100" />
              ))
            ) : featured.length > 0 ? (
              featured.map((artisan) => (
                <ArtisanCard key={artisan.id} artisan={artisan} />
              ))
            ) : (
              Array.from({ length: 3 }).map((_, i) => (
                <Link
                  key={i}
                  href="/search"
                  className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-emerald-200 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 font-display text-xl font-bold text-emerald-600">
                      {["TO", "AA", "EN"][i]}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-semibold text-gray-900">
                          {["Tunde Ola", "Amina Abubakar", "Emeka Nwosu"][i]}
                        </h3>
                        <BadgeCheck size={16} className="text-emerald-500" />
                      </div>
                      <p className="text-sm text-gray-500">
                        {["Master Plumber", "Electrician", "Carpenter"][i]}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-gray-600">
                    {[
                      "Experienced plumber specializing in residential pipe installation and repairs across Lagos.",
                      "Certified electrician handling wiring, installations, and safety inspections.",
                      "Custom furniture maker and general carpentry for homes and offices.",
                    ][i]}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm">
                    <span className="flex items-center gap-1 text-gray-500">
                      <MapPin size={14} />
                      {["Lagos, Lagos", "Abuja, FCT", "Port Harcourt, Rivers"][i]}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-amber-500">
                      <Star size={14} className="fill-amber-500" />
                      {[4.9, 4.8, 5.0][i]}
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/search"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-emerald-200 hover:text-emerald-700 hover:shadow-lg"
            >
              Browse all artisans <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA - Become an Artisan */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-800 px-8 py-16 text-center text-white md:px-14">
            <div className="absolute -right-16 -top-12 h-52 w-52 rounded-full bg-white/10" />
            <div className="absolute -bottom-12 left-1/3 h-40 w-40 rounded-full bg-white/10" />
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Are you a skilled artisan?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-emerald-100">
              Join over 12,000 artisans earning more with Àrán. Free to register and start receiving bookings.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 hover:shadow-xl"
              >
                Become an artisan
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/search"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Find an artisan
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
