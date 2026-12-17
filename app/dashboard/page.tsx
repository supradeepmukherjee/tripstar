import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SignOutButton } from "@/features/auth/components/sign-out-button";
import { requireAuth } from "@/features/auth/actions";

export default async function DashboardPage() {
    const session = await requireAuth();

    return (
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 p-6">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="font-heading text-2xl font-semibold tracking-tight">
                        Your trips
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Welcome back, {session.user.name}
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


        </div>
    );
}