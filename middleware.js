import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, verifySessionToken, hasAuthenticationConfig } from './lib/auth';

const PUBLIC_PATHS = ['/acceso'];

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  if (PUBLIC_PATHS.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/robots.txt') ||
    pathname.startsWith('/manifest.json')
  ) {
    return NextResponse.next();
  }

  if (!hasAuthenticationConfig()) {
    return NextResponse.next();
  }

  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value || '';

  const isValid = await verifySessionToken(token);

  if (isValid) {
    return NextResponse.next();
  }

  const loginUrl = new URL('/acceso', request.url);
  loginUrl.searchParams.set('redirect', request.nextUrl.pathname + request.nextUrl.search);

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|robots.txt|manifest.json).*)'],
  runtime: 'nodejs',
};
