import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/tags/33" || pathname === "/tags/33/") {
    const finalUrl = `https://www.maariv.co.il/Tags/בנימין-נתניהו`;

    return NextResponse.redirect(finalUrl, { status: 308 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/tags/:path*",
};
