import Link from "next/link";
import { MapPin, Star, BadgeCheck } from "lucide-react";
import type { ArtisanProfile } from "@/types";
import Avatar from "@/components/Avatar";

export default function ArtisanCard({ artisan }: { artisan: ArtisanProfile }) {
  return (
    <Link
      href={`/artisan/${artisan.id}`}
      className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar src={artisan.user.avatarUrl} name={artisan.user.name} />
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-semibold text-gray-900">{artisan.user.name}</h3>
              {artisan.isVerified && <BadgeCheck size={16} className="text-emerald-500" />}
            </div>
            <p className="text-sm text-gray-500">{artisan.category.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-accent-dark">
          <Star size={12} className="fill-accent-dark text-accent-dark" />
          {artisan.rating.toFixed(1)}
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-gray-600">{artisan.bio}</p>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm">
        <span className="flex items-center gap-1 text-gray-500">
          <MapPin size={14} />
          {artisan.city}, {artisan.state}
        </span>
          <span className="font-semibold text-emerald-600">
            ₦{artisan.hourlyRate.toLocaleString()}
            <span className="font-normal text-gray-400">/hr</span>
        </span>
      </div>
    </Link>
  );
}
