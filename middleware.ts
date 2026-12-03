import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getLiveRedirectTarget } from "@/lib/domain-network";

export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";
  const redirectTarget = getLiveRedirectTarget(hostname);
  if (redirectTarget) {
    return NextResponse.redirect(redirectTarget, 301);
  }
  const response = NextResponse.next();
  // Pass hostname to pages via header so server components can read it
  response.headers.set("x-domain", hostname);
  response.headers.set("x-pathname", request.nextUrl.pathname);
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon|images|videos|robots|sitemap).*)",
  ],
};
