import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Define public routes that don't require authentication
const publicRoutes = [
  '/',
  '/about',
  '/contact',
  '/help',
  '/privacy',
  '/features',
  '/status',
  '/maintenance',
  '/offline',
  '/search',
  '/documents',
  '/regulations',
  '/agencies',
  '/categories',
  '/summary',
  '/calendar',
  '/proceedings'
];

// Define auth routes that should redirect authenticated users
const authRoutes = [
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
  '/verify-email'
];

// Define protected routes that require authentication
const protectedRoutes = [
  '/dashboard',
  '/profile',
  '/settings',
  '/admin',
  '/tasks',
  '/documents/new',
  '/documents/edit',
  '/change-password'
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Get token from cookies or headers
<<<<<<< HEAD
  let token = request.cookies.get(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY || 'federal_register_token')?.value ||
              request.headers.get('authorization')?.replace('Bearer ', '');

  // Handle invalid token strings
  if (token === 'null' || token === 'undefined' || token === '') {
    token = null;
  }
=======
  const token = request.cookies.get(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY || 'federal_register_token')?.value ||
                request.headers.get('authorization')?.replace('Bearer ', '');
>>>>>>> ad4ad8f (init v1)

  // Validate token format (basic JWT validation)
  const isValidToken = token && validateTokenFormat(token);
  const isAuthenticated = !!isValidToken;
  
  // Check if the current path is an auth route
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route));
  
  // Check if the current path is a protected route
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  
  // Check if the current path is a public route
  const isPublicRoute = publicRoutes.some(route => 
    pathname === route || 
    (route !== '/' && pathname.startsWith(route))
  );
  
  // If user is authenticated and trying to access auth routes, redirect to dashboard
  if (isAuthenticated && isAuthRoute) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  // If user is not authenticated and trying to access protected routes, redirect to login
  if (!isAuthenticated && isProtectedRoute) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }
  
  // Allow access to public routes regardless of authentication status
  if (isPublicRoute) {
    return NextResponse.next();
  }
  
  // For any other routes, continue normally
  return NextResponse.next();
}

// Basic JWT token format validation
function validateTokenFormat(token: string): boolean {
  if (!token || typeof token !== 'string') return false;

  // JWT should have 3 parts separated by dots
  const parts = token.split('.');
  if (parts.length !== 3) return false;

  // Each part should be non-empty
  if (parts.some(part => part.length === 0)) return false;

  try {
    // Try to decode the payload to check expiration
    const payload = JSON.parse(atob(parts[1]));

    // Check if token is expired
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      return false;
    }

    return true;
  } catch (error) {
    return false;
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
