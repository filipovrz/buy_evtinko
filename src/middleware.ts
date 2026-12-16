import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Edge security layer + pathname header for Coming Soon gate (checked in Node layout via Prisma).
 */
export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const lower = path.toLowerCase();

  const blocked =
    lower.includes("/.env") ||
    lower.includes("/.git") ||
    lower.includes("/wp-admin") ||
    lower.includes("/wp-login") ||
    lower.includes("/xmlrpc.php") ||
    lower.includes("/phpmyadmin") ||
    lower.endsWith(".sql") ||
    lower.endsWith(".bak") ||
    lower.endsWith(".pem");

  if (blocked) {
    return new NextResponse(null, { status: 404 });
  }

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-pathname", path);

  const res = NextResponse.next({
    request: { headers: requestHeaders },
  });
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://js.stripe.com https://www.paypal.com https://www.sandbox.paypal.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' https://api.stripe.com https://www.paypal.com https://www.sandbox.paypal.com https://api-m.paypal.com https://api-m.sandbox.paypal.com",
      "frame-src 'self' https://js.stripe.com https://hooks.stripe.com https://www.paypal.com https://www.sandbox.paypal.com",
      "base-uri 'self'",
      "form-action 'self' https://www.epay.bg",
      "object-src 'none'",
      "frame-ancestors 'none'",
    ].join("; ")
  );
  if (req.nextUrl.protocol === "https:") {
    res.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
