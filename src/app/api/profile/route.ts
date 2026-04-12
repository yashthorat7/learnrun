import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

export async function GET(req: NextRequest) {
  const token = req.headers.get("Authorization")?.split("Bearer ")[1];
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const {
    data: { user },
  } = await supabaseServer.auth.getUser(token);
  if (!user) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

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

export async function POST(req: NextRequest) {
  const token = req.headers.get("Authorization")?.split("Bearer ")[1];
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const {
    data: { user },
  } = await supabaseServer.auth.getUser(token);
  if (!user) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

  const { action } = await req.json();

  if (action === "finish_game") {
    const { data: currentStats } = await supabaseServer
      .from("users")
      .select("games_played, hours_learned")
      .eq("email", user.email)
      .single();

    await supabaseServer
      .from("users")
      .update({
        games_played: (currentStats?.games_played || 0) + 1,
        hours_learned: (currentStats?.hours_learned || 0) + 0.5,
      })
      .eq("email", user.email);

    const today = new Date().toISOString().split("T")[0];
    const { data: currentActivity } = await supabaseServer
      .from("user_activity")
      .select("count, level")
      .eq("user_email", user.email)
      .eq("date", today)
      .single();

    const count = (currentActivity?.count || 0) + 1;
    let level = 1;
    if (count > 2) level = 2;
    if (count > 5) level = 3;
    if (count > 8) level = 4;

    await supabaseServer
      .from("user_activity")
      .upsert({ user_email: user.email, date: today, count, level }, { onConflict: "user_email, date" });

    const day = new Date().getDate();
    const { data: currentProg } = await supabaseServer
      .from("user_progress")
      .select("xp")
      .eq("user_email", user.email)
      .eq("day", day)
      .single();

    await supabaseServer
      .from("user_progress")
      .upsert({ user_email: user.email, day, xp: (currentProg?.xp || 0) + 50 }, { onConflict: "user_email, day" });

    return NextResponse.json({ success: true });
  }

  if (action === "delete_account") {
    await supabaseServer.auth.admin.deleteUser(user.id);
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
