import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/api/auth-server";
import { toNotebookPublic, toNotebookFull, toNotebookRow } from "@/lib/api/transformers";
import { supabaseServer } from "@/lib/supabase/server";
import { Notebook, PublicNotebook } from "@/lib/types";

export async function GET(req: NextRequest): Promise<NextResponse<any>> {
  const { searchParams } = new URL(req.url);
  const user = await getAuthUser(req);
  const id = searchParams.get("id");

  if (searchParams.get("type") === "public") {
    const q = searchParams.get("q");
    const username = searchParams.get("username");
    let query = supabaseServer.from("notebooks").select("id, title, selected_game, is_public").eq("is_public", true);
    if (q) query = query.ilike("title", `%${q}%`);
    if (username) query = query.ilike("user_email", `${username}@%`);
    const { data } = await query.order("created_at", { ascending: false });
    return NextResponse.json((data || []).map(toNotebookPublic));
  }

  if (id) {
    const { data, error } = await supabaseServer.from("notebooks").select("*").eq("id", id).single();

    if (error || !data) return NextResponse.json({ error: "Notebook not found" }, { status: 404 });

    const isOwner = user && data.user_email === user.email;
    if (!isOwner && !data.is_public) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    return NextResponse.json(toNotebookFull(data, user?.email));
  }

  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { data } = await supabaseServer
    .from("notebooks")
    .select("*")
    .eq("user_email", user.email)
    .order("created_at", { ascending: false });
  return NextResponse.json((data || []).map((row) => toNotebookFull(row, user.email)));
}
export async function POST(req: NextRequest): Promise<NextResponse<Notebook | { error: string }>> {
  const user = await getAuthUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  await supabaseServer
    .from("users")
    .upsert(
      { email: user.email, name: user.user_metadata?.full_name || user.email || "User" },
      { onConflict: "email" },
    );
  const { data, error } = await supabaseServer
    .from("notebooks")
    .insert({ user_email: user.email, ...toNotebookRow(body) })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(toNotebookFull(data));
}
export async function DELETE(req: NextRequest): Promise<NextResponse<{ success: boolean } | { error: string }>> {
  const user = await getAuthUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });
  await supabaseServer.from("notebooks").delete().eq("id", id).eq("user_email", user.email);
  return NextResponse.json({ success: true });
}
export async function PATCH(req: NextRequest): Promise<NextResponse<{ success: boolean } | { error: string }>> {
  const user = await getAuthUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, title, topics } = await req.json();
  if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });
  const payload: any = {};
  if (title) payload.title = title;
  if (topics) payload.topics = topics;
  await supabaseServer.from("notebooks").update(payload).eq("id", id).eq("user_email", user.email);
  return NextResponse.json({ success: true });
}
