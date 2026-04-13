import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/api/auth-server";
import { supabaseServer } from "@/lib/supabase/server";
import { ProfileData } from "@/lib/types";
export async function GET(req: NextRequest): Promise<NextResponse<ProfileData | { error: string }>> {
  const user = await getAuthUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const [statsRes, activityRes, progressRes] = await Promise.all([
    supabaseServer.from("users").select("*").eq("email", user.email).single(),
    supabaseServer.from("user_activity").select("*").eq("user_email", user.email),
    supabaseServer.from("user_progress").select("*").eq("user_email", user.email),
  ]);
  return NextResponse.json({
    stats: statsRes.data,
    activity: activityRes.data || [],
    progress: progressRes.data || [],
  });
}
export async function POST(req: NextRequest): Promise<NextResponse<{ success: boolean } | { error: string }>> {
  const user = await getAuthUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { action } = await req.json();
  if (action === "finish_game") {
    const { data: stats } = await supabaseServer
      .from("users")
      .select("games_played, hours_learned")
      .eq("email", user.email)
      .single();
    await supabaseServer
      .from("users")
      .update({
        games_played: (stats?.games_played || 0) + 1,
        hours_learned: (stats?.hours_learned || 0) + 0.5,
      })
      .eq("email", user.email);
    const today = new Date().toISOString().split("T")[0];
    const { data: act } = await supabaseServer
      .from("user_activity")
      .select("count")
      .eq("user_email", user.email)
      .eq("date", today)
      .single();
    const count = (act?.count || 0) + 1;
    const level = count > 8 ? 4 : count > 5 ? 3 : count > 2 ? 2 : 1;
    await supabaseServer
      .from("user_activity")
      .upsert({ user_email: user.email, date: today, count, level }, { onConflict: "user_email, date" });
    const day = new Date().getDate();
    const { data: prog } = await supabaseServer
      .from("user_progress")
      .select("xp")
      .eq("user_email", user.email)
      .eq("day", day)
      .single();
    await supabaseServer
      .from("user_progress")
      .upsert({ user_email: user.email, day, xp: (prog?.xp || 0) + 50 }, { onConflict: "user_email, day" });
    return NextResponse.json({ success: true });
  }
  if (action === "delete_account") {
    await supabaseServer.auth.admin.deleteUser(user.id);
    return NextResponse.json({ success: true });
  }
  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
