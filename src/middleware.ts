import { NextResponse } from 'next/server';
// Bring routes here and do whatever you want

export async function middleware() {
  // setup your protected route here
  // const response = NextResponse.next();
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next|fonts|examples|assets|[\\w-]+\\.\\w+).*)'],
};
