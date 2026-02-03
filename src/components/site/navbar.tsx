"use client";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import React from "react";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "./language-switcher";
import { EXTERNAL_LINKS } from "@/config/links";
import { useLanguage } from "./language-provider";

export function Navbar() {
    const [activeSection, setActiveSection] = useState("/#home");
    const { t } = useLanguage();

    // Navigation items with translation keys
    const NAV_ITEMS = [
        { href: "/#home", labelKey: "home" },
        { href: "/#about", labelKey: "about" },
        { href: "/#experience", labelKey: "experience" },
        { href: "/#projects", labelKey: "projects" },
        { href: "/#education", labelKey: "education" },
        { href: "/#certifications", labelKey: "certifications" },
        { href: "/#achievement", labelKey: "achievement" },
        { href: "/#testimonials", labelKey: "testimonials" },
        { href: "/#stats", labelKey: "stats" },
        { href: "/#contact", labelKey: "contact" },
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(`/#${entry.target.id}`);
                    }
                });
            },
            {
                rootMargin: "-40% 0px -50% 0px",
                threshold: 0.1,
            }
        );

        NAV_ITEMS.forEach((item) => {
            const el = document.querySelector(item.href.replace("/", ""));
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-14 items-center justify-between px-4">
                <Link href="/" className="font-semibold">
                    <span className="bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
                        Abdulfatai
                    </span>
                </Link>
                <nav className="hidden items-center gap-6 text-sm md:flex">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "transition-colors",
                                activeSection === item.href
                                    ? "text-primary font-semibold"
                                    : "text-foreground/70 hover:text-foreground"
                            )}
                        >
                            {t(item.labelKey)}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-2">
                    <a
                        href={EXTERNAL_LINKS.cv}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden md:inline-flex"
                    >
                        <Button size="sm" variant="secondary">
                            {t("downloadCV")}
                        </Button>
                    </a>
                    <LanguageSwitcher />
                    <ThemeToggle />
                </div>
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon" aria-label="Open menu">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <SheetHeader>
                                <SheetTitle>{t("navigate")}</SheetTitle>
                            </SheetHeader>
                            <div className="mt-6 grid gap-2">
                                {NAV_ITEMS.map((item) => (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground",
                                            activeSection === item.href ? "bg-accent/40 font-medium" : ""
                                        )}
                                    >
                                        {t(item.labelKey)}
                                    </a>
                                ))}
                                <a
                                    href={EXTERNAL_LINKS.cv}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                                >
                                    {t("downloadCV")}
                                </a>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
