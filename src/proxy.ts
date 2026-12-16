import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const locale = pathname.split("/").filter(Boolean)[0];
  const isSupportedLocale = locale === "fr" || locale === "en" || locale === "ar";

  // Pass the route locale to the root layout so the initial HTML has the
  // correct language and direction before client-side hydration.
  const requestHeaders = new Headers(request.headers);
  if (isSupportedLocale) requestHeaders.set("x-app-locale", locale);

  let response = isSupportedLocale
    ? NextResponse.next({ request: { headers: requestHeaders } })
    : NextResponse.next({ request });

  // Supabase session refresh is needed only for protected admin routes.
  if (!pathname.startsWith("/admin")) return response;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  await supabase.auth.getUser();
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/fr/:path*", "/en/:path*", "/ar/:path*"],
};
