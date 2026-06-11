import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const series_id = searchParams.get("series_id");
  const limit = parseInt(searchParams.get("limit") || "20");
  const page = parseInt(searchParams.get("page") || "1");

  const supabase = await getServerClient();
  let query = supabase
    .from("reviews")
    .select("*, profiles!inner(username, avatar_url)")
    .order("created_at", { ascending: false })
    .range((page - 1) * limit, page * limit - 1);

  if (series_id) query = query.eq("series_id", series_id);

  const { data, error } = await query;

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({
    data,
    page,
    limit,
    hasMore: (data?.length || 0) === limit,
  });
}

export async function POST(request: Request) {
  const supabase = await getServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { series_id, content, rating, is_spoiler } = body;

  const { data, error } = await supabase
    .from("reviews")
    .insert({
      user_id: user.id,
      series_id,
      content,
      is_spoiler: is_spoiler || false,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  if (rating) {
    await supabase
      .from("ratings")
      .upsert({ user_id: user.id, series_id, rating })
      .select();
  }

  return NextResponse.json(data);
}

export async function PATCH(request: Request) {
  const supabase = await getServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { id, content, is_spoiler } = body;

  const { data, error } = await supabase
    .from("reviews")
    .update({ content, is_spoiler, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function DELETE(request: Request) {
  const supabase = await getServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await request.json();

  const { error } = await supabase
    .from("reviews")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
