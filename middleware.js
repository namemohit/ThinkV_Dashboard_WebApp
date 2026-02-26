import { NextResponse } from 'next/server';

export function middleware(request) {
    const { pathname } = request.nextUrl;

    // Define routes that require authentication (Layer 2)
    const isDashboardRoute = pathname.startsWith('/dashboard');

    if (isDashboardRoute) {
        // Read the custom token cookie we set on login
        // Alternatively, Next.js can read the 'refreshToken' cookie if it's sent along by the backend
        const token = request.cookies.get('accessToken');

        if (!token) {
            // User is not authenticated, redirect to login
            const url = request.nextUrl.clone();
            url.pathname = '/login';
            // Optional: Pass the original path they tried to visit
            url.searchParams.set('callbackUrl', pathname);
            return NextResponse.redirect(url);
        }
    }

    // Allow the request to proceed
    return NextResponse.next();
}

export const config = {
    // Only run middleware on paths matching this regex (e.g., matching /dashboard and its sub-paths)
    matcher: ['/dashboard/:path*'],
};
