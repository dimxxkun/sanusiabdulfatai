"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useLanguage } from "@/components/site/language-provider";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const { t } = useLanguage();

    useEffect(() => {
        // Log the error to an error reporting service
        console.error("Application error:", error);
    }, [error]);

    return (
        <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
            <AlertTriangle className="h-16 w-16 text-destructive/60 mb-6" />
            <h1 className="text-4xl font-bold tracking-tight mb-2">
                {t("somethingWentWrong")}
            </h1>
            <h2 className="text-xl font-semibold text-muted-foreground mb-4">
                {t("systemMalfunction")}
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mb-8">
                {t("unexpectedError")}
            </p>
            <div className="flex gap-3">
                <Button onClick={reset} className="gap-2">
                    <RefreshCw className="h-4 w-4" />
                    {t("tryAgain")}
                </Button>
                <Button asChild variant="outline">
                    <Link href="/">
                        <Home className="h-4 w-4 mr-2" />
                        {t("returnHome")}
                    </Link>
                </Button>
            </div>
            {error.digest && (
                <p className="mt-8 text-xs font-mono text-muted-foreground/50">
                    Error ID: {error.digest}
                </p>
            )}
        </main>
    );
}
