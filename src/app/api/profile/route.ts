import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/api/auth-server";
import { supabaseServer } from "@/lib/supabase/server";

export async function POST(req: NextRequest): Promise<NextResponse<{ success: boolean } | { error: string }>> {
  const user = await getAuthUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { action } = await req.json();
  if (action === "delete_account") {
    await supabaseServer.auth.admin.deleteUser(user.id);
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
