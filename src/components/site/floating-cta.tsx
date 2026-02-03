"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mail, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/site/language-provider";

export function FloatingCTA() {
    const [isVisible, setIsVisible] = useState(false);
    const { t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 300);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div
            className={cn(
                "fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-2 transition-all duration-300",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            )}
        >
            {/* Full button on larger screens, icon-only on mobile */}
            <Button
                asChild
                className="shadow-lg shadow-primary/20 hidden sm:flex"
                aria-label="Open contact section"
            >
                <Link href="#contact" className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    {t("letsCollaborate")}
                </Link>
            </Button>

            {/* Icon button for mobile */}
            <Button
                asChild
                size="icon"
                className="h-12 w-12 rounded-full shadow-lg shadow-primary/20 sm:hidden"
                aria-label="Open contact section"
            >
                <Link href="#contact">
                    <MessageCircle className="h-5 w-5" />
                </Link>
            </Button>

            <Button
                asChild
                variant="outline"
                size="icon"
                className="h-12 w-12 rounded-full border-border/70 shadow-lg shadow-primary/10"
                aria-label="Email Abdulfatai"
            >
                <a href="mailto:work.abdulfatai@gmail.com">
                    <Mail className="h-5 w-5" />
                </a>
            </Button>
        </div>
    );
}
