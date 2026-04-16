"use client";
import { useUser } from "@/providers/store-provider";
import { Card } from "@/components/ui";
export function ProfileCard() {
  const { user } = useUser();
  return (
    <Card className="flex h-full flex-col items-center justify-center p-4 shadow-sm transition-all hover:border-neutral-300">
      <div className="mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-50 text-xl font-bold text-neutral-400 grayscale">
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          user.name?.[0] || "?"
        )}
      </div>
      <h1 className="text-xl font-bold text-neutral-900">{user.name || "Guest"}</h1>
      <p className="text-sm font-medium text-neutral-400">{user.email || "Not signed in"}</p>
    </Card>
  );
}
