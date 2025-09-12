import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { isValidLocale, addLocaleToPathname, getLocaleFromPathname, defaultLocale } from './lib/i18n'
import { error } from 'console'

/**
 * Middleware to handle authentication and internationalization
 * @description Processes authentication state and locale routing for all requests
 * @param request - The incoming Next.js request
 * @returns NextResponse with appropriate redirects or modifications
 */
export async function middleware(request: NextRequest) {
  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  // Extract locale from pathname
  const locale = getLocaleFromPathname(request.nextUrl.pathname)
  const pathnameWithoutLocale = request.nextUrl.pathname.replace(`/${locale}`, '') || '/'
  
  // Validate and set locale
  const validLocale = isValidLocale(locale) ? locale : defaultLocale
  
  // If locale is invalid or missing, redirect to valid locale
  if (!locale || locale !== validLocale) {
    const newPathname = addLocaleToPathname(pathnameWithoutLocale, validLocale)
    return NextResponse.redirect(new URL(newPathname, request.url))
  }

  // Create Supabase client for server-side auth
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set({ name, value })
            response.cookies.set(name, value, options)
          })
        },
      },
    }
  )

  // Get user session
  const { data: { user } } = await supabase.auth.getUser()

  // Protected routes that require authentication
  const protectedRoutes = [
    '/dashboard',
    '/profile',
    '/transactions',
    '/settings'
  ]

  // Check if current path (without locale) is protected
  const isProtectedRoute = protectedRoutes.some(route => 
    pathnameWithoutLocale.startsWith(route)
  )

  // Redirect to login if accessing protected route without authentication
  if (isProtectedRoute && !user) {
    const loginUrl = new URL(`/${validLocale}/auth/login`, request.url)
    loginUrl.searchParams.set('redirectTo', request.nextUrl.pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Redirect authenticated users away from auth pages
  const authRoutes = ['/auth/login', '/auth/register', '/auth/forgot-password']
  const isAuthRoute = authRoutes.some(route => 
    pathnameWithoutLocale.startsWith(route)
  )

  if (isAuthRoute && user) {
    return NextResponse.redirect(new URL(`/${validLocale}/dashboard`, request.url))
  }

  // Add locale to response headers for client-side access
  response.headers.set('x-locale', validLocale)

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}