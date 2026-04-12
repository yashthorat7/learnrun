import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");

  if (type === "public") {
    const q = searchParams.get("q");
    let query = supabaseServer.from("notebooks").select("id, title, selected_game, is_public").eq("is_public", true);

    if (q) {
      query = query.ilike("title", `%${q}%`);
    }

    const { data, error } = await query.order("created_at", { ascending: false });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(
      data.map((nb) => ({
        id: nb.id,
        title: nb.title,
        isPublic: nb.is_public,
        selectedGame: nb.selected_game,
      })),
    );
  }

  const token = req.headers.get("Authorization")?.split("Bearer ")[1];
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const {
    data: { user },
  } = await supabaseServer.auth.getUser(token);
  if (!user) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

  const { data, error } = await supabaseServer
    .from("notebooks")
    .select("*")
    .eq("user_email", user.email)
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json(
    data.map((nb) => ({
      id: nb.id,
      title: nb.title,
      emoji: nb.emoji,
      isPublic: nb.is_public,
      prompt: nb.prompt,
      topics: nb.topics,
      selectedGame: nb.selected_game,
      createdAt: nb.created_at,
    })),
  );
}

export async function POST(req: NextRequest) {
  const token = req.headers.get("Authorization")?.split("Bearer ")[1];
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const {
    data: { user },
  } = await supabaseServer.auth.getUser(token);
  if (!user) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

  const body = await req.json();

  await supabaseServer.from("users").upsert(
    {
      email: user.email,
      name: user.user_metadata?.full_name || user.email || "User",
    },
    { onConflict: "email" },
  );

  const { data, error } = await supabaseServer
    .from("notebooks")
    .insert({
      user_email: user.email,
      title: body.title,
      emoji: body.emoji,
      is_public: body.isPublic,
      prompt: body.prompt,
      topics: body.topics,
      selected_game: body.selectedGame,
    })
    .select()
    .single();

  if (error) {
    console.error("Save error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    id: data.id,
    title: data.title,
    emoji: data.emoji,
    isPublic: data.is_public,
    prompt: data.prompt,
    topics: data.topics,
    selectedGame: data.selected_game,
    createdAt: data.created_at,
  });
}

export async function DELETE(req: NextRequest) {
  const token = req.headers.get("Authorization")?.split("Bearer ")[1];
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const {
    data: { user },
  } = await supabaseServer.auth.getUser(token);
  if (!user) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

  const { error } = await supabaseServer.from("notebooks").delete().eq("id", id).eq("user_email", user.email);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}

export async function PATCH(req: NextRequest) {
  const token = req.headers.get("Authorization")?.split("Bearer ")[1];
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const {
    data: { user },
  } = await supabaseServer.auth.getUser(token);
  if (!user) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

  const body = await req.json();
  const { id, title } = body;

  if (!id || !title) return NextResponse.json({ error: "Missing ID or title" }, { status: 400 });

  const { error } = await supabaseServer.from("notebooks").update({ title }).eq("id", id).eq("user_email", user.email);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
