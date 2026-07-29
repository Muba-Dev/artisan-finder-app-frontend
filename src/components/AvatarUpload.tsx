"use client";

import { useRef, useState } from "react";
import { Camera, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import Avatar from "@/components/Avatar";

export default function AvatarUpload({ size = "lg" }: { size?: "sm" | "md" | "lg" }) {
  const { user } = useAuth();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("avatar", file);
      await api.upload<{ user: typeof user }>("/api/upload/avatar", formData);
      window.location.reload();
    } catch {
      setUploading(false);
    }
  }

  if (!user) return null;

  return (
    <div className="relative inline-block">
      <button
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="group relative overflow-hidden rounded-full"
      >
        <Avatar src={user.avatarUrl} name={user.name} size={size} />
        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition group-hover:opacity-100">
          {uploading ? (
            <Loader2 size={16} className="animate-spin text-white" />
          ) : (
            <Camera size={16} className="text-white" />
          )}
        </div>
      </button>
      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFile} />
    </div>
  );
}
