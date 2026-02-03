"use client";

import Link from "next/link";
import { MapPinOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/site/language-provider";

export default function NotFound() {
    const { t } = useLanguage();

    return (
        <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
            <MapPinOff className="h-16 w-16 text-primary/40 mb-6" />
            <h1 className="text-4xl font-bold tracking-tight mb-2">404</h1>
            <h2 className="text-xl font-semibold text-muted-foreground mb-4">
                {t("coordinatesNotFound")}
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mb-8">
                {t("locationNotFound")}
            </p>
            <div className="flex gap-3">
                <Button asChild>
                    <Link href="/">{t("returnToBaseMap")}</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/#contact">{t("reportIssue")}</Link>
                </Button>
            </div>
            <p className="mt-8 text-xs font-mono text-muted-foreground/50">
                Error: FEATURE_NOT_FOUND | Layer: undefined | EPSG:4326
            </p>
        </main>
    );
}

