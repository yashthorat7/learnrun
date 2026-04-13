"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";
import { ProfileCard, StatBox, BadgesWidget, Heatmap, ProfileActions } from "@/components/profile";
import { ProfileData, StatItem } from "@/lib/types";
export default function ProfilePage() {
  const [data, setData] = useState<ProfileData>({ stats: null, activity: [], progress: [] });
  useEffect(() => {
    (async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return;
      const res = await fetch("/api/profile", {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (res.ok) setData(await res.json());
    })();
  }, []);
  const stats: StatItem[] = [
    { label: "Games Played", value: data.stats?.games_played || 0 },
    { label: "Current Streak", value: `${data.stats?.current_streak || 0}d` },
    { label: "Longest Streak", value: `${data.stats?.longest_streak || 0}d` },
    { label: "Hours Learned", value: data.stats?.hours_learned || 0 },
    { label: "Average Score", value: `${data.stats?.average_score || 0}%` },
    { label: "Total Sessions", value: data.activity.length || 0 },
  ];
  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 pb-20">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4"><ProfileCard /></div>
        <div className="lg:col-span-4"><BadgesWidget /></div>
        <div className="lg:col-span-2"><StatBox {...stats[0]} /></div>
        <div className="lg:col-span-2"><StatBox {...stats[1]} /></div>
        <div className="lg:col-span-8"><Heatmap data={data.activity} /></div>
        <div className="lg:col-span-2"><StatBox {...stats[2]} /></div>
        <div className="lg:col-span-2"><StatBox {...stats[3]} /></div>
        <div className="lg:col-span-4"><ProfileActions /></div>
        <div className="lg:col-span-4"><StatBox {...stats[4]} /></div>
        <div className="lg:col-span-4"><StatBox {...stats[5]} /></div>
      </div>
    </div>
  );
}
