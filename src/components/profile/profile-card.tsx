import { userData } from "@/data/profile";

export function ProfileCard() {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-neutral-200 bg-white p-4">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-xl font-bold text-neutral-400">
        {userData.name[0]}
      </div>
      <h1 className="text-xl font-bold text-neutral-900">{userData.name}</h1>
      <p className="text-sm font-medium text-neutral-400">{userData.email}</p>
    </div>
  );
}
