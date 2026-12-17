import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth";
import { headers } from "next/headers";

const publicRoutes = ['/', '/sign-in']
const authRoutes = ['/sign-in']

export async function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl
    if (pathname === '/sign-up') return NextResponse.redirect(new URL('/sign-in', req.url))
    const session = await auth.api.getSession({ headers: await headers() })
    const isPublic = publicRoutes.includes(pathname)
    const isAuth = authRoutes.includes(pathname)
    if (!session && !isPublic) return NextResponse.redirect(new URL('/sign-in', req.url))
    if (session && isAuth) return NextResponse.redirect(new URL('/dashboard', req.url))
    return NextResponse.next()
}

export const config = { matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"], };