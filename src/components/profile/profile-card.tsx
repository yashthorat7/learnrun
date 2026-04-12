"use client";

import { useUser } from "@/lib/use-store";

export function ProfileCard() {
  const { user } = useUser();

  return (
    <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white p-4">
      <div className="mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-50 text-xl font-bold text-neutral-400 grayscale">
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
        ) : (
          user.name?.[0] || "?"
        )}
      </div>
      <h1 className="text-xl font-bold text-neutral-900">{user.name || "Guest"}</h1>
      <p className="text-sm font-medium text-neutral-400">{user.email || "Not signed in"}</p>
    </div>
  );
}
