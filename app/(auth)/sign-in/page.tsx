import { Suspense } from "react";
import { SignInForm } from "@/features/auth/components/sign-in-form";
import { requireUnAuth } from "@/features/auth/actions";

async function SignInContent() {
    await requireUnAuth();

    return <SignInForm />;
}

export default function SignInPage() {
    return (
        <Suspense fallback={null}>
            <SignInContent />
        </Suspense>
    );
}