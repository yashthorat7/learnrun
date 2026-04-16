import { Sidebar } from "@/components/sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex h-screen w-screen bg-neutral-100 p-3">
      <Sidebar />
      <main className="hide-scrollbar relative ml-16 flex flex-1 flex-col overflow-y-auto rounded-2xl md:ml-[72px]">
        {children}
      </main>
    </div>
  );
}
