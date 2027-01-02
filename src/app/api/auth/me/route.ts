import { NextResponse } from "next/server";
import { getAuthContext } from "@/auth";

export async function GET() {
  const authContext = await getAuthContext();
  return NextResponse.json(authContext, { status: 200 });
}
