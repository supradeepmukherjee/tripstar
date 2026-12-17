"use client";

import Link from "next/link";
import { CalendarPlus, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import type { TripPlan, TripStatus } from "@/features/trip/types";

type TripDetailViewProps = {
    trip: {
        id: string;
        origin: string;
        destination: string;
        startDate: string;
        days: number;
        budget: number;
        preferences: string | null;
        status: string;
        plan: TripPlan | null;
    };
};

function formatDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

function StatusBadge({ status }: { status: TripStatus }) {
    const isPlanned = status === "planned";

    return (
        <span
            className={
                isPlanned
                    ? "rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                    : "rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
            }
        >
            {isPlanned ? "Planned" : "Draft"}
        </span>
    );
}

export function TripDetailView({ trip }: TripDetailViewProps) {
    const status = trip.status as TripStatus;

    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <StatusBadge status={status} />
                    </div>
                    <h1 className="font-heading text-2xl font-semibold tracking-tight">
                        {trip.origin} → {trip.destination}
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                        {formatDate(trip.startDate)} · {trip.days}{" "}
                        {trip.days === 1 ? "day" : "days"} · ${trip.budget.toLocaleString()}{" "}
                        budget
                    </p>
                </div>
                <div className="flex shrink-0 gap-2">
                    <Button disabled={status === "planned"}>
                        <Sparkles data-icon="inline-start" />
                        Generate plan
                    </Button>
                    <Button variant="outline" disabled={status !== "planned"}>
                        <CalendarPlus data-icon="inline-start" />
                        Add to calendar
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Route</CardTitle>
                        <CardDescription>Your trip at a glance</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                        <p>
                            <span className="text-muted-foreground">From:</span> {trip.origin}
                        </p>
                        <p>
                            <span className="text-muted-foreground">To:</span>{" "}
                            {trip.destination}
                        </p>
                        <p>
                            <span className="text-muted-foreground">Duration:</span>{" "}
                            {trip.days} {trip.days === 1 ? "day" : "days"}
                        </p>
                        <p>
                            <span className="text-muted-foreground">Budget:</span> $
                            {trip.budget.toLocaleString()} USD
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Preferences</CardTitle>
                        <CardDescription>What matters to you on this trip</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            {trip.preferences || "No preferences added."}
                        </p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Itinerary</CardTitle>
                    <CardDescription>
                        {status === "planned"
                            ? "Your generated travel plan"
                            : "Generate a plan to see your day-by-day itinerary"}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {trip.plan ? (
                        <pre className="overflow-x-auto rounded-lg bg-muted/50 p-4 text-xs leading-relaxed">
                            {JSON.stringify(trip.plan, null, 2)}
                        </pre>
                    ) : (
                        <div className="rounded-lg border border-dashed px-6 py-10 text-center">
                            <Sparkles className="mx-auto mb-3 size-5 text-muted-foreground" />
                            <p className="text-sm font-medium">No plan yet</p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Hit &quot;Generate plan&quot; to build your itinerary with AI.
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Button
                variant="ghost"
                className="self-start"
                nativeButton={false}
                render={<Link href="/dashboard" />}
            >
                ← Back to dashboard
            </Button>
        </div>
    );
}