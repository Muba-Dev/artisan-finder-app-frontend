"use client";

import { useEffect, useState, FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import { MapPin, Star, BadgeCheck, Briefcase, Phone } from "lucide-react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import type { ArtisanProfile, Booking } from "@/types";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/Button";
import Avatar from "@/components/Avatar";

export default function ArtisanDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  const [artisan, setArtisan] = useState<ArtisanProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [bookingDate, setBookingDate] = useState("");
  const [jobDetails, setJobDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.get<ArtisanProfile>(`/api/artisans/${id}`);
        setArtisan(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Artisan not found.");
      } finally {
        setLoading(false);
      }
    }
    if (id) load();
  }, [id]);

  async function handleBooking(e: FormEvent) {
    e.preventDefault();
    if (!user) {
      toast.error("Please log in to request a booking.");
      router.push("/login");
      return;
    }
    if (!artisan) return;

    setSubmitting(true);
    try {
      await api.post<Booking>(
        "/api/bookings",
        {
          artisanId: artisan.id,
          bookingDate: new Date(bookingDate).toISOString(),
          jobDetails,
          totalAmount: artisan.hourlyRate,
        },
        true
      );
      toast.success("Booking request sent!");
      setJobDetails("");
      setBookingDate("");
      router.push("/customer-dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send booking request.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="h-64 animate-pulse rounded-2xl bg-gray-100" />
      </div>
    );
  }

  if (error || !artisan) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <p className="font-semibold text-gray-700">{error || "Artisan not found."}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <Avatar src={artisan.user.avatarUrl} name={artisan.user.name} size="lg" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-2xl font-bold text-gray-900">{artisan.user.name}</h1>
                {artisan.isVerified && <BadgeCheck size={20} className="text-emerald-500" />}
              </div>
              <p className="text-sm font-medium text-gray-500">{artisan.category.name}</p>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {artisan.city}, {artisan.state}
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase size={14} />
                  {artisan.yearsOfExperience} yrs experience
                </span>
                <span className="flex items-center gap-1 font-semibold text-accent-dark">
                  <Star size={14} className="fill-accent-dark" />
                  {artisan.rating.toFixed(1)}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-50 px-5 py-3 text-center">
            <p className="text-xs uppercase tracking-wide text-gray-500">Rate</p>
            <p className="font-display text-xl font-bold text-emerald-600">
              ₦{artisan.hourlyRate.toLocaleString()}
              <span className="text-sm font-normal text-gray-500">/hr</span>
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-gray-700">{artisan.bio}</p>

        {artisan.user.phone && (
          <p className="mt-4 flex items-center gap-2 text-sm text-gray-500">
            <Phone size={14} />
            {artisan.user.phone}
          </p>
        )}

        {artisan.bookings && artisan.bookings.length > 0 && (
          <div className="mt-8 border-t border-gray-100 pt-6">
            <h2 className="font-semibold text-gray-900">Completed jobs</h2>
            <ul className="mt-3 space-y-2">
              {artisan.bookings.map((b) => (
                <li key={b.id} className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
                  {b.jobDetails}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Booking form */}
      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
        <h2 className="font-display text-lg font-bold text-gray-900">Request a booking</h2>
        <p className="mt-1 text-sm text-gray-500">Tell {artisan.user.name.split(" ")[0]} what you need done.</p>

        <form onSubmit={handleBooking} className="mt-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="bookingDate" className="text-sm font-medium text-gray-700">
              Preferred date &amp; time
            </label>
            <input
              id="bookingDate"
              type="datetime-local"
              required
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              className="rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="jobDetails" className="text-sm font-medium text-gray-700">
              Job details
            </label>
            <textarea
              id="jobDetails"
              required
              rows={4}
              value={jobDetails}
              onChange={(e) => setJobDetails(e.target.value)}
              placeholder="Describe the job — e.g. 'Fix a leaking kitchen sink pipe'"
              className="rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <Button type="submit" loading={submitting} className="w-full sm:w-fit">
            Send booking request
          </Button>
        </form>
      </div>
    </div>
  );
}
