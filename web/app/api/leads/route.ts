import { NextRequest, NextResponse } from "next/server";
import { submitLead } from "../../../lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { shop_id, name, email, phone, aircraft, project, message } = body;
    if (!shop_id || !name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    await submitLead({ shop_id, name, email, phone, aircraft, project, message });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
