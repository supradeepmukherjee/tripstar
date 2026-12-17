import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SignOutButton } from "@/features/auth/components/sign-out-button";
import { requireAuth } from "@/features/auth/actions";
import { getTrips } from "@/features/trip/actions";
import { TripDashboard } from "@/features/trip/components/trip-dashboard";
import type { TripPlan } from "@/features/trip/types";

export default async function DashboardPage() {
    const session = await requireAuth();
    const trips = await getTrips();

    const dashboardTrips = trips.map((trip) => ({
        id: trip.id,
        origin: trip.origin,
        destination: trip.destination,
        startDate: trip.startDate,
        days: trip.days,
        budget: trip.budget,
        preferences: trip.preferences,
        status: trip.status,
        plan: (trip.plan as TripPlan | null) ?? null,
        createdAt: trip.createdAt,
    }));

    return (
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 p-6">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="font-heading text-2xl font-semibold tracking-tight">
                        Your trips
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Welcome back, {session.user.name}. Review drafts or open
                        your generated itineraries.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button nativeButton={false} render={<Link href="/plan/new" />}>
                        <Plus data-icon="inline-start" />
                        Plan New Trip
                    </Button>
                    <SignOutButton />
                </div>
            </header>

            <TripDashboard trips={dashboardTrips} />
        </div>
    );
}