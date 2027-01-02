import { NextResponse } from "next/server";
import { getAuthContext, getPermissionsForRole } from "@/auth";

export async function GET() {
  const authContext = await getAuthContext();
  return NextResponse.json(
    {
      ...authContext,
      permissions: getPermissionsForRole(authContext.role),
    },
    { status: 200 }
  );
}
