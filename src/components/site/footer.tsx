"use client";

import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { EXTERNAL_LINKS } from "@/config/links";
import { useLanguage } from "./language-provider";

export function Footer() {
	const { t } = useLanguage();
	return (
		<footer className="mt-20 border-t">
			<div className="container mx-auto px-4 py-8">
				<div className="flex flex-col items-center gap-6 text-sm text-muted-foreground md:flex-row md:justify-between">
					{/* Copyright & Coordinates */}
					<div className="flex flex-col items-center gap-1 text-center md:items-start md:text-left">
						<p>© {new Date().getFullYear()} Abdulfatai Sanusi. {t("allRightsReserved")}</p>
						<p className="text-xs font-mono text-muted-foreground/60 hidden sm:block">
							WGS 84 / UTM Zone 31N | EPSG:32631
						</p>
					</div>

					{/* Navigation - Hidden on very small screens */}
					<nav className="hidden sm:flex items-center gap-4">
						<Link href="/#about" className="hover:text-foreground transition-colors">{t("profile")}</Link>
						<Link href="/#projects" className="hover:text-foreground transition-colors">{t("projects")}</Link>
						<Link href="/#contact" className="hover:text-foreground transition-colors">{t("contact")}</Link>
					</nav>

					{/* Social Icons */}
					<div className="flex items-center gap-4">
						<a
							href={EXTERNAL_LINKS.linkedin}
							target="_blank"
							rel="noopener noreferrer"
							className="text-muted-foreground hover:text-primary transition-colors p-2"
							aria-label="LinkedIn"
						>
							<Linkedin className="h-5 w-5" />
						</a>
						<a
							href={EXTERNAL_LINKS.github}
							target="_blank"
							rel="noopener noreferrer"
							className="text-muted-foreground hover:text-primary transition-colors p-2"
							aria-label="GitHub"
						>
							<Github className="h-5 w-5" />
						</a>
						<a
							href={`mailto:${EXTERNAL_LINKS.email}`}
							className="text-muted-foreground hover:text-primary transition-colors p-2"
							aria-label="Email"
						>
							<Mail className="h-5 w-5" />
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
}
