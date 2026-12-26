import { NextRequest, NextResponse } from "next/server";

const suspiciousPathPattern =
  /(^|\/)(wp-admin|wp-content|wp-includes|phpmyadmin|pma|vendor|ssh_key|deploy_key|gitlab_deploy_key|id_rsa|authorized_keys|passwd|shadow|config\.backup|appspec\.yml|buildspec\.yml|cloudbuild\.yaml|wercker\.yml|appveyor\.yml)(\/|$)/i;

const suspiciousExtensionPattern =
  /\.(php|asp|aspx|jsp|cgi|pl|py|sh|bak|backup|old|orig|save|swp|sql|sqlite|db|env|ini|conf|config|yml|yaml|toml|log|pem|key)$/i;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname !== "/.well-known/traffic-advice" &&
    (pathname.includes("/.") ||
      suspiciousPathPattern.test(pathname) ||
      suspiciousExtensionPattern.test(pathname))
  ) {
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.next();
}

// The exact admin upload handler authenticates before reading multipart data.
// Keep its files out of the proxy’s 10 MiB body buffer.
export const config = {
  matcher: ["/((?!api/admin/upload$|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
