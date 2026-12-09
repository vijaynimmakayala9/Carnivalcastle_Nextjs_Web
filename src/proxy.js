import { NextResponse } from "next/server";
import { legacyRoutes } from "./lib/routes.js";
export function proxy(request) {
  const path = request.nextUrl.pathname;
  const target = legacyRoutes[path];
  if (target && target !== path) {
    const url = request.nextUrl.clone();
    url.pathname = target;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|videos/).*)"],
};
