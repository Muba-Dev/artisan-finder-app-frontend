"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { CalendarClock, Wallet, Search, Clock, CheckCircle2, XCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import type { Booking } from "@/types";
import BookingStatusBadge from "@/components/BookingStatusBadge";
import Button from "@/components/Button";
import Avatar from "@/components/Avatar";
import AvatarUpload from "@/components/AvatarUpload";

export default function CustomerDashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    async function load() {
      if (!user) return;
      try {
        const data = await api.get<Booking[]>("/api/bookings", true);
        setBookings(data);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Failed to load bookings.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  async function cancelBooking(id: string) {
    try {
      await api.patch<Booking>(`/api/bookings/${id}`, { status: "CANCELLED" }, true);
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "CANCELLED" } : b)));
      toast.success("Booking cancelled.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to cancel booking.");
    }
  }

  if (authLoading || !user) return null;

  const total = bookings.length;
  const active = bookings.filter((b) => b.status === "ACCEPTED" || b.status === "PENDING").length;
  const completed = bookings.filter((b) => b.status === "COMPLETED").length;
  const totalSpent = bookings
    .filter((b) => b.status !== "CANCELLED")
    .reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {/* Welcome */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <AvatarUpload size="lg" />
          <div>
            <h1 className="font-display text-2xl font-bold text-gray-900">Welcome back, {user.name.split(" ")[0]}</h1>
            <p className="text-sm text-gray-500">Track every artisan you&apos;ve booked.</p>
          </div>
        </div>
        <Link href="/search">
          <Button variant="outline">
            <Search size={14} />
            Find another artisan
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
            <CalendarClock size={16} className="text-emerald-600" />
          </div>
          <p className="mt-3 font-display text-xl font-bold text-gray-900">{total}</p>
          <p className="text-xs text-gray-500">Total bookings</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100">
            <Clock size={16} className="text-amber-600" />
          </div>
          <p className="mt-3 font-display text-xl font-bold text-gray-900">{active}</p>
          <p className="text-xs text-gray-500">Active</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
            <CheckCircle2 size={16} className="text-emerald-600" />
          </div>
          <p className="mt-3 font-display text-xl font-bold text-gray-900">₦{totalSpent.toLocaleString()}</p>
          <p className="text-xs text-gray-500">Total spent</p>
        </div>
      </div>

      {/* Bookings */}
      <div className="mt-8">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-2xl bg-gray-100" />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 p-12 text-center">
            <Search size={40} className="mx-auto text-gray-300" />
            <p className="mt-4 font-semibold text-gray-700">No bookings yet</p>
            <p className="mt-1 text-sm text-gray-500">Search for an artisan to make your first booking.</p>
            <Link href="/search" className="mt-4 inline-block">
              <Button>Browse artisans</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.map((booking) => (
              <div key={booking.id} className="rounded-2xl border border-gray-200 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Avatar src={booking.artisan?.user.avatarUrl} name={booking.artisan?.user.name || "?"} size="sm" />
                    <div>
                      <p className="font-semibold text-gray-900">
                        {booking.artisan?.user.name} · {booking.artisan?.category.name}
                      </p>
                      <p className="mt-1 text-sm text-gray-600">{booking.jobDetails}</p>
                      <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <CalendarClock size={13} />
                          {new Date(booking.bookingDate).toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Wallet size={13} />₦{booking.totalAmount.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <BookingStatusBadge status={booking.status} />
                    {booking.status === "PENDING" && (
                      <button
                        onClick={() => cancelBooking(booking.id)}
                        className="flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700"
                      >
                        <XCircle size={13} />
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
