"use server";

import { desc, eq } from "drizzle-orm";
import { redirect } from "next/navigation";

import { db } from "@/db/drizzle";
import { trip } from "@/db/trip-schema";
import { requireAuth } from "@/features/auth/actions";
import type { TripPlan, TripStatus } from "../types";

function createTripId() {
    return crypto.randomUUID();
}

export async function createTrip(formData: FormData) {
    const session = await requireAuth();

    const origin = formData.get("origin")?.toString().trim();
    const destination = formData.get("destination")?.toString().trim();
    const startDate = formData.get("startDate")?.toString().trim();
    const days = Number(formData.get("days"));
    const budget = Number(formData.get("budget"));
    const preferences = formData.get("preferences")?.toString().trim() || null;

    if (!origin || !destination || !startDate || !days || !budget) {
        throw new Error("Please fill in all required fields.");
    }

    if (origin === destination) {
        throw new Error("Origin and destination must be different.");
    }

    if (days < 1 || days > 30) {
        throw new Error("Trip length must be between 1 and 30 days.");
    }

    if (budget < 1) {
        throw new Error("Budget must be at least $1.");
    }

    const id = createTripId();

    await db.insert(trip).values({
        id,
        userId: session.user.id,
        origin,
        destination,
        startDate,
        days,
        budget,
        preferences,
        status: "draft",
    });

    redirect(`/plan/${id}`);
}

export async function getTrips() {
    const session = await requireAuth();

    return db
        .select()
        .from(trip)
        .where(eq(trip.userId, session.user.id))
        .orderBy(desc(trip.createdAt));
}

export async function getTrip(id: string) {
    const session = await requireAuth();

    const [record] = await db.select().from(trip).where(eq(trip.id, id));

    if (!record || record.userId !== session.user.id) {
        return null;
    }

    return {
        ...record,
        plan: (record.plan as TripPlan | null) ?? null,
    };
}

export async function updateTripPlan(id: string, plan: TripPlan) {
    const session = await requireAuth();

    const [record] = await db.select().from(trip).where(eq(trip.id, id));

    if (!record || record.userId !== session.user.id) {
        throw new Error("Trip not found.");
    }

    await db
        .update(trip)
        .set({
            plan,
            status: "planned" satisfies TripStatus,
        })
        .where(eq(trip.id, id));

    return { success: true };
}