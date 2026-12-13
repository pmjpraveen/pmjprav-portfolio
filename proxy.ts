import { NextResponse, type NextRequest } from "next/server";

/** The dashboard is for the owner only: any username, ANALYTICS_PASSWORD. */
export function proxy(request: NextRequest) {
  const password = process.env.ANALYTICS_PASSWORD;
  if (!password) {
    // Open on your own machine; closed anywhere else until a password is set.
    if (process.env.NODE_ENV === "development") return NextResponse.next();
    return new NextResponse("Set ANALYTICS_PASSWORD to open this page.", { status: 503 });
  }

  const [scheme, encoded] = (request.headers.get("authorization") ?? "").split(" ");
  if (scheme === "Basic" && encoded) {
    try {
      const decoded = atob(encoded);
      if (decoded.slice(decoded.indexOf(":") + 1) === password) return NextResponse.next();
    } catch {}
  }
  return new NextResponse("Password required.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Analytics", charset="UTF-8"' },
  });
}

export const config = { matcher: "/analytics" };
