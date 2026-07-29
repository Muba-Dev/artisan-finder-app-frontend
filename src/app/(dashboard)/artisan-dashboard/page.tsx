"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CalendarClock, Wallet, Phone, Check, X, CheckCircle2, Briefcase, Clock, TrendingUp } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import type { Booking, BookingStatus } from "@/types";
import BookingStatusBadge from "@/components/BookingStatusBadge";
import Avatar from "@/components/Avatar";
import AvatarUpload from "@/components/AvatarUpload";

export default function ArtisanDashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "ARTISAN")) {
      router.push(user ? "/customer-dashboard" : "/login");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    async function load() {
      if (!user || user.role !== "ARTISAN") return;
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

  async function updateStatus(id: string, status: BookingStatus) {
    try {
      await api.patch<Booking>(`/api/bookings/${id}`, { status }, true);
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
      toast.success(`Booking marked as ${status.toLowerCase()}.`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update booking.");
    }
  }

  if (authLoading || !user || user.role !== "ARTISAN") return null;

  const total = bookings.length;
  const completed = bookings.filter((b) => b.status === "COMPLETED").length;
  const pending = bookings.filter((b) => b.status === "PENDING");
  const accepted = bookings.filter((b) => b.status === "ACCEPTED");
  const others = bookings.filter((b) => b.status !== "PENDING");
  const totalEarned = bookings
    .filter((b) => b.status === "COMPLETED")
    .reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {/* Welcome */}
      <div className="flex items-center gap-4">
        <AvatarUpload size="lg" />
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Welcome back, {user.name.split(" ")[0]}</h1>
          <p className="text-sm text-gray-500">Here&apos;s your booking overview.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
            <Briefcase size={16} className="text-emerald-600" />
          </div>
          <p className="mt-3 font-display text-xl font-bold text-gray-900">{total}</p>
          <p className="text-xs text-gray-500">Total bookings</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100">
            <Clock size={16} className="text-amber-600" />
          </div>
          <p className="mt-3 font-display text-xl font-bold text-gray-900">{pending.length}</p>
          <p className="text-xs text-gray-500">Pending</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
            <CheckCircle2 size={16} className="text-emerald-600" />
          </div>
          <p className="mt-3 font-display text-xl font-bold text-gray-900">{completed}</p>
          <p className="text-xs text-gray-500">Completed</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
            <TrendingUp size={16} className="text-emerald-600" />
          </div>
          <p className="mt-3 font-display text-xl font-bold text-gray-900">₦{totalEarned.toLocaleString()}</p>
          <p className="text-xs text-gray-500">Total earned</p>
        </div>
      </div>

      {/* Active jobs notice */}
      {accepted.length > 0 && (
        <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-4">
          <p className="flex items-center gap-2 text-sm font-medium text-blue-800">
            <Briefcase size={16} />
            You have {accepted.length} active job{accepted.length > 1 ? "s" : ""} in progress.
          </p>
        </div>
      )}

      {/* Bookings */}
      {loading ? (
        <div className="mt-8 space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-gray-100" />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-gray-300 p-12 text-center">
          <Briefcase size={40} className="mx-auto text-gray-300" />
          <p className="mt-4 font-semibold text-gray-700">No booking requests yet</p>
          <p className="mt-1 text-sm text-gray-500">
            Requests from customers will show up here once your profile gets booked.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {pending.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
                <Clock size={14} />
                Pending requests
              </h2>
              <div className="mt-3 space-y-3">
                {pending.map((booking) => (
                  <div key={booking.id} className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
                    <BookingRow booking={booking} />
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => updateStatus(booking.id, "ACCEPTED")}
                        className="flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600"
                      >
                        <Check size={14} />
                        Accept
                      </button>
                      <button
                        onClick={() => updateStatus(booking.id, "CANCELLED")}
                        className="flex items-center gap-1.5 rounded-xl border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-red-400 hover:text-red-600"
                      >
                        <X size={14} />
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {others.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
                <CalendarClock size={14} />
                Booking history
              </h2>
              <div className="mt-3 space-y-3">
                {others.map((booking) => (
                  <div key={booking.id} className="rounded-2xl border border-gray-200 bg-white p-5">
                    <BookingRow booking={booking} />
                    {booking.status === "ACCEPTED" && (
                      <button
                        onClick={() => updateStatus(booking.id, "COMPLETED")}
                        className="mt-4 flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600"
                      >
                        <CheckCircle2 size={14} />
                        Mark completed
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function BookingRow({ booking }: { booking: Booking }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <Avatar src={booking.customer?.avatarUrl} name={booking.customer?.name || "?"} size="sm" />
        <div>
          <p className="font-semibold text-gray-900">{booking.customer?.name}</p>
          <p className="mt-1 text-sm text-gray-600">{booking.jobDetails}</p>
          <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <CalendarClock size={13} />
              {new Date(booking.bookingDate).toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <Wallet size={13} />₦{booking.totalAmount.toLocaleString()}
            </span>
            {booking.customer?.phone && (
              <span className="flex items-center gap-1">
                <Phone size={13} />
                {booking.customer.phone}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <BookingStatusBadge status={booking.status} />
      </div>
    </div>
  );
}
