import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/features/auth/actions";

export default async function Home() {
  const user = await getCurrentUser();

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 p-4">
      <h1 className="text-3xl font-semibold">TripMind</h1>
      {user ? (
        <Button nativeButton={false} render={<Link href="/dashboard" />}>Go to Dashboard</Button>
      ) : (
        <Button nativeButton={false} render={<Link href="/sign-in" />}>Continue with Google</Button>
      )}
    </div>
  );
}