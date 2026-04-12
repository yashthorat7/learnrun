import { ProfileCard } from "@/components/profile/profile-card";
import { StatBox } from "@/components/profile/stats-widgets";
import { BadgesWidget } from "@/components/profile/badges-widget";
import { ActivityHeatmap } from "@/components/profile/activity-heatmap";
import { XPChart } from "@/components/profile/xp-chart";
import { ProfileActions } from "@/components/profile/profile-actions";
import { statsData } from "@/data/profile";

export default function ProfilePage() {
  return (
    <div className="mx-auto w-full max-w-[1400px] p-2 pb-20 md:p-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <ProfileCard />
        </div>
        <div className="lg:col-span-4">
          <BadgesWidget />
        </div>
        <div className="lg:col-span-2">
          <StatBox {...statsData[0]} />
        </div>
        <div className="lg:col-span-2">
          <StatBox {...statsData[1]} />
        </div>

        <div className="lg:col-span-8">
          <ActivityHeatmap />
        </div>
        <div className="lg:col-span-2">
          <StatBox {...statsData[2]} />
        </div>
        <div className="lg:col-span-2">
          <StatBox {...statsData[3]} />
        </div>

        <div className="lg:col-span-8 lg:row-span-1">
          <XPChart />
        </div>
        <div className="lg:col-span-4 lg:row-span-2">
          <ProfileActions />
        </div>

        <div className="lg:col-span-4 lg:row-span-1">
          <StatBox {...statsData[4]} />
        </div>
        <div className="lg:col-span-4 lg:row-span-1">
          <StatBox {...statsData[5]} />
        </div>
      </div>
    </div>
  );
}
