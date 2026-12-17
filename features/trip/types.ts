export type TripStatus = "draft" | "planned";

export type TripPlan = Record<string, unknown>;

export type Trip = {
    id: string;
    userId: string;
    origin: string;
    destination: string;
    startDate: string;
    days: number;
    budget: number;
    preferences: string | null;
    status: TripStatus;
    plan: TripPlan | null;
    createdAt: Date | null;
};