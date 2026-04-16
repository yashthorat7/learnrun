import { NextRequest } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

export async function getAuthUser(req: NextRequest) {
  const token = req.headers.get("Authorization")?.split("Bearer ")[1];
  if (!token) return null;
  const {
    data: { user },
    error,
  } = await supabaseServer.auth.getUser(token);
  if (error) return null;
  return user;
}
