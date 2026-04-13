import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/api/auth-server";
import { toNotebookPublic, toNotebookFull, toNotebookRow } from "@/lib/api/transformers";
import { supabaseServer } from "@/lib/supabase/server";
import { Notebook, PublicNotebook } from "@/lib/types";

export async function GET(req: NextRequest): Promise<NextResponse<Notebook[] | PublicNotebook[] | { error: string }>> {
  const { searchParams } = new URL(req.url);
  if (searchParams.get("type") === "public") {
    const q = searchParams.get("q");
    let query = supabaseServer.from("notebooks").select("id, title, selected_game, is_public").eq("is_public", true);
    if (q) query = query.ilike("title", `%${q}%`);
    const { data } = await query.order("created_at", { ascending: false });
    return NextResponse.json((data || []).map(toNotebookPublic));
  }
  const user = await getAuthUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { data } = await supabaseServer
    .from("notebooks")
    .select("*")
    .eq("user_email", user.email)
    .order("created_at", { ascending: false });
  return NextResponse.json((data || []).map(toNotebookFull));
}
export async function POST(req: NextRequest): Promise<NextResponse<Notebook | { error: string }>> {
  const user = await getAuthUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  await supabaseServer
    .from("users")
    .upsert({ email: user.email, name: user.user_metadata?.full_name || user.email || "User" }, { onConflict: "email" });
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
  const { id, title } = await req.json();
  if (!id || !title) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  await supabaseServer.from("notebooks").update({ title }).eq("id", id).eq("user_email", user.email);
  return NextResponse.json({ success: true });
}
