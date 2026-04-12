"use client";

import { ProfileCard } from "@/components/profile/profile-card";
import { StatBox } from "@/components/profile/stats-widgets";
import { BadgesWidget } from "@/components/profile/badges-widget";
import { ActivityHeatmap } from "@/components/profile/activity-heatmap";
import { XPChart } from "@/components/profile/xp-chart";
import { ProfileActions } from "@/components/profile/profile-actions";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";

export default function ProfilePage() {
  const [data, setData] = useState<any>({ stats: null, activity: [], progress: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return setLoading(false);

      const res = await fetch("/api/profile", {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (res.ok) {
        setData(await res.json());
      }
      setLoading(false);
    }
    loadData();
  }, []);

  const statsMap = [
    { label: "Games Played", value: data.stats?.games_played || 0 },
    { label: "Current Streak", value: `${data.stats?.current_streak || 0}d` },
    { label: "Longest Streak", value: `${data.stats?.longest_streak || 0}d` },
    { label: "Hours Learned", value: data.stats?.hours_learned || 0 },
    { label: "Average Score", value: `${data.stats?.average_score || 0}%` },
    { label: "Total Sessions", value: data.activity.length || 0 },
  ];
  return (
    <div className="mx-auto w-full max-w-[1400px] p-4 pb-20">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <ProfileCard />
        </div>
        <div className="lg:col-span-4">
          <BadgesWidget />
        </div>
        <div className="lg:col-span-2">
          <StatBox {...statsMap[0]} />
        </div>
        <div className="lg:col-span-2">
          <StatBox {...statsMap[1]} />
        </div>

        <div className="lg:col-span-8">
          <ActivityHeatmap data={data.activity} />
        </div>
        <div className="lg:col-span-2">
          <StatBox {...statsMap[2]} />
        </div>
        <div className="lg:col-span-2">
          <StatBox {...statsMap[3]} />
        </div>

        <div className="lg:col-span-8 lg:row-span-1">
          <XPChart data={data.progress} />
        </div>
        <div className="lg:col-span-4 lg:row-span-2">
          <ProfileActions />
        </div>

        <div className="lg:col-span-4 lg:row-span-1">
          <StatBox {...statsMap[4]} />
        </div>
        <div className="lg:col-span-4 lg:row-span-1">
          <StatBox {...statsMap[5]} />
        </div>
      </div>
    </div>
  );
}
