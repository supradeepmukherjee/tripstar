'use server'

import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

async function getSession() {
    return auth.api.getSession({ headers: await headers() })
}

export async function getCurrentUser() {
    return (await getSession())?.user ?? null
}

export async function requireAuth() {
    const session = await getSession()
    if (!session) redirect('/sign-in')
    return session
}

export async function requireUnAuth() {
    if (await getSession()) redirect('/dashboard')
}