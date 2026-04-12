import { BINDER_RINGS } from "@/data/notebook";

export function BinderRings() {
  return (
    <>
      <div className="absolute inset-y-0 left-1/2 z-20 hidden -translate-x-1/2 flex-col justify-between py-12 sm:flex">
        {BINDER_RINGS.map((i) => (
          <div key={i} className="relative flex items-center justify-center">
            <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
            <div className="z-10 -mx-3 h-2.5 w-14 rounded-full bg-neutral-200" />
            <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 justify-between px-12 sm:hidden">
        {BINDER_RINGS.map((i) => (
          <div key={i} className="relative flex flex-col items-center justify-center">
            <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
            <div className="z-10 -my-3 h-14 w-2.5 rounded-full bg-neutral-200" />
            <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
          </div>
        ))}
      </div>
    </>
  );
}
