"use client";

import Link from "next/link";
import {
    ArrowRight,
    Building2,
    CalendarDays,
    MapPin,
    Plane,
    Plus,
    Sparkles,
    Wallet,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { TripPlan, TripStatus } from "@/features/trip/types";

export type DashboardTrip = {
    id: string;
    origin: string;
    destination: string;
    startDate: string;
    days: number;
    budget: number;
    preferences: string | null;
    status: string;
    plan: TripPlan | null;
    createdAt: Date | string | null;
};

type TripDashboardProps = {
    trips: DashboardTrip[];
};

function formatDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

function getPlanPreview(plan: TripPlan | null) {
    if (!plan || typeof plan !== "object") {
        return null;
    }

    const record = plan as Record<string, unknown>;
    const flight =
        record.flight && typeof record.flight === "object"
            ? (record.flight as Record<string, unknown>)
            : null;
    const hotel =
        record.hotel && typeof record.hotel === "object"
            ? (record.hotel as Record<string, unknown>)
            : null;

    return {
        summary: typeof record.summary === "string" ? record.summary : null,
        dayCount: Array.isArray(record.days) ? record.days.length : 0,
        airline: typeof flight?.airline === "string" ? flight.airline : null,
        hotelName: typeof hotel?.name === "string" ? hotel.name : null,
    };
}

function StatusBadge({ status }: { status: TripStatus }) {
    const isPlanned = status === "planned";

    return (
        <Badge variant={isPlanned ? "default" : "secondary"}>
            {isPlanned ? (
                <>
                    <Sparkles />
                    Planned
                </>
            ) : (
                <>
                    <MapPin />
                    Draft
                </>
            )}
        </Badge>
    );
}

function TripCard({ trip }: { trip: DashboardTrip }) {
    const status = trip.status as TripStatus;
    const isPlanned = status === "planned";
    const preview = getPlanPreview(trip.plan);

    return (
        <Link href={`/plan/${trip.id}`} className="group block h-full">
            <Card
                className={
                    isPlanned
                        ? "h-full border-l-4 border-l-primary transition-colors hover:bg-muted/30"
                        : "h-full border border-dashed transition-colors hover:bg-muted/20"
                }
            >
                <CardHeader className="gap-3">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                            <CardTitle className="truncate text-base leading-snug">
                                {trip.origin} → {trip.destination}
                            </CardTitle>
                            <CardDescription className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                <span className="inline-flex items-center gap-1">
                                    <CalendarDays className="size-3.5" />
                                    {formatDate(trip.startDate)}
                                </span>
                                <span>
                                    {trip.days} {trip.days === 1 ? "day" : "days"}
                                </span>
                            </CardDescription>
                        </div>
                        <StatusBadge status={status} />
                    </div>
                </CardHeader>

                <CardContent className="flex h-full flex-col gap-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Wallet className="size-3.5 shrink-0" />
                        <span>${trip.budget.toLocaleString()} budget</span>
                    </div>

                    {isPlanned && preview?.summary ? (
                        <div className="space-y-3">
                            <p className="line-clamp-2 text-sm leading-relaxed text-foreground/90">
                                {preview.summary}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {preview.airline ? (
                                    <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs">
                                        <Plane className="size-3" />
                                        {preview.airline}
                                    </span>
                                ) : null}
                                {preview.hotelName ? (
                                    <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs">
                                        <Building2 className="size-3" />
                                        {preview.hotelName}
                                    </span>
                                ) : null}
                                {preview.dayCount > 0 ? (
                                    <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs">
                                        <CalendarDays className="size-3" />
                                        {preview.dayCount} itinerary days
                                    </span>
                                ) : null}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-lg bg-muted/40 px-3 py-3 text-sm">
                            <p className="font-medium">Ready to plan</p>
                            <p className="mt-1 text-muted-foreground">
                                {trip.preferences
                                    ? `"${trip.preferences.slice(0, 80)}${trip.preferences.length > 80 ? "…" : ""}"`
                                    : "Open this trip to generate your AI itinerary."}
                            </p>
                        </div>
                    )}

                    <div className="mt-auto flex items-center gap-1 text-sm font-medium text-primary">
                        {isPlanned ? "View itinerary" : "Continue planning"}
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}

function TripGrid({ trips }: { trips: DashboardTrip[] }) {
    if (!trips.length) {
        return (
            <Empty className="border">
                <EmptyHeader>
                    <EmptyMedia variant="icon">
                        <MapPin />
                    </EmptyMedia>
                    <EmptyTitle>No trips in this view</EmptyTitle>
                    <EmptyDescription>
                        Try another tab or plan a new trip to get started.
                    </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                    <Button nativeButton={false} render={<Link href="/plan/new" />}>
                        <Plus data-icon="inline-start" />
                        Plan New Trip
                    </Button>
                </EmptyContent>
            </Empty>
        );
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
            ))}
        </div>
    );
}

function StatCard({
    label,
    value,
    hint,
}: {
    label: string;
    value: number;
    hint: string;
}) {
    return (
        <Card>
            <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="mt-1 font-heading text-3xl font-semibold tracking-tight">
                    {value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
            </CardContent>
        </Card>
    );
}

export function TripDashboard({ trips }: TripDashboardProps) {
    const plannedTrips = trips.filter((trip) => trip.status === "planned");
    const draftTrips = trips.filter((trip) => trip.status !== "planned");

    if (!trips.length) {
        return (
            <Empty className="border border-dashed py-16">
                <EmptyHeader>
                    <EmptyMedia variant="icon">
                        <MapPin />
                    </EmptyMedia>
                    <EmptyTitle>No trips yet</EmptyTitle>
                    <EmptyDescription>
                        Plan your first adventure with TripMind and your AI itinerary will
                        show up here.
                    </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                    <Button nativeButton={false} render={<Link href="/plan/new" />}>
                        <Plus data-icon="inline-start" />
                        Plan New Trip
                    </Button>
                </EmptyContent>
            </Empty>
        );
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-3">
                <StatCard
                    label="Total trips"
                    value={trips.length}
                    hint="All saved itineraries"
                />
                <StatCard
                    label="Planned"
                    value={plannedTrips.length}
                    hint="Trips with generated itineraries"
                />
                <StatCard
                    label="Drafts"
                    value={draftTrips.length}
                    hint="Waiting for AI planning"
                />
            </div>

            <Tabs defaultValue="all">
                <TabsList>
                    <TabsTrigger value="all">All ({trips.length})</TabsTrigger>
                    <TabsTrigger value="planned">
                        Planned ({plannedTrips.length})
                    </TabsTrigger>
                    <TabsTrigger value="drafts">Drafts ({draftTrips.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="mt-4">
                    <TripGrid trips={trips} />
                </TabsContent>
                <TabsContent value="planned" className="mt-4">
                    <TripGrid trips={plannedTrips} />
                </TabsContent>
                <TabsContent value="drafts" className="mt-4">
                    <TripGrid trips={draftTrips} />
                </TabsContent>
            </Tabs>
        </div>
    );
}