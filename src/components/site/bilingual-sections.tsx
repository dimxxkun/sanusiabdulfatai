"use client";

import { useLanguage } from "@/components/site/language-provider";
import { Map, Satellite, Layers, Database, Network, Code, Globe, Shield, Users, Trophy, Star, Crown, ExternalLink } from "lucide-react";
import { CompetenceCard } from "@/components/site/competence-card";
import { Timeline } from "@/components/site/timeline";
import { Counter } from "@/components/site/counter";
import { StatsGrid } from "@/components/site/stats-grid";
import {
    aboutContent,
    competenceCards,
    experienceItems,
    educationItems,
    caseStudiesSection,
    statsContent,
    insightsContent,
    accomplishmentsContent,
    certificationsContent,
} from "@/data/content";

// About Section Component
export function AboutSection() {
    const { language } = useLanguage();
    const content = aboutContent[language];

    return (
        <div className="space-y-4 text-muted-foreground">
            <p>
                {content.intro}{" "}
                <span className="font-medium text-foreground"><Counter to={5} />+</span>{" "}
                {content.yearsExp}
            </p>
            <p>{content.versatility}</p>
        </div>
    );
}

// Competence Cards Grid Component
export function CompetenceCardsGrid() {
    const { language } = useLanguage();
    const cards = competenceCards[language];

    const icons = [
        <Map className="h-5 w-5" key="map" />,
        <Satellite className="h-5 w-5" key="satellite" />,
        <Layers className="h-5 w-5" key="layers" />,
        <Database className="h-5 w-5" key="database" />,
        <Network className="h-5 w-5" key="network" />,
        <Code className="h-5 w-5" key="code" />,
        <Globe className="h-5 w-5" key="globe" />,
        <Network className="h-5 w-5" key="network2" />,
        <Globe className="h-5 w-5" key="globe2" />,
        <Shield className="h-5 w-5" key="shield" />,
        <Users className="h-5 w-5" key="users" />,
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, index) => (
                <CompetenceCard
                    key={card.title}
                    title={card.title}
                    icon={icons[index] || <Map className="h-5 w-5" />}
                    items={card.items}
                />
            ))}
        </div>
    );
}

// Experience Timeline Component
export function ExperienceTimeline() {
    const { language } = useLanguage();
    const items = experienceItems[language];

    return <Timeline items={items} />;
}

// Education Timeline Component
export function EducationTimeline() {
    const { language } = useLanguage();
    const items = educationItems[language];

    return <Timeline items={items} />;
}

// Case Studies Section Text Component
export function CaseStudiesDescription() {
    const { language } = useLanguage();
    const content = caseStudiesSection[language];

    return (
        <p className="text-sm text-muted-foreground">
            {content.description}
        </p>
    );
}

// Case Studies Button Text Component
export function CaseStudiesExploreText() {
    const { language } = useLanguage();
    return <>{caseStudiesSection[language].exploreCase}</>;
}

// Case Studies View All Text Component  
export function CaseStudiesViewAllText() {
    const { language } = useLanguage();
    return <>{caseStudiesSection[language].viewAll}</>;
}

// Stats Section Component with bilingual labels
export function StatsSection() {
    const { language } = useLanguage();
    const content = statsContent[language];

    return (
        <StatsGrid
            stats={[
                { value: (<span><Counter to={5} />+</span>), label: content.yearsInGIS },
                { value: (<span><Counter to={20} />+</span>), label: content.projects },
                { value: (<span><Counter to={10} />+</span>), label: content.certifications },
            ]}
        />
    );
}

// Insights Read Button Text Component
export function InsightsReadText() {
    const { language } = useLanguage();
    const content = insightsContent[language];
    return <>{content.readInsight}</>;
}

// Accomplishments Section Component
export function AccomplishmentsSection() {
    const { language } = useLanguage();
    const content = accomplishmentsContent[language];

    return (
        <div className="space-y-6">
            {/* 2025 Accomplishments */}
            <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">{content.year2025}</h3>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                        <Trophy className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-500" />
                        <span>
                            <a href="https://drive.google.com/file/d/1gmPYWFR4LAZfWsKnB6PmxPduCMdYtSwf/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                                <strong>{content.thirdPlace}</strong>{content.esriYoungScholars} <ExternalLink className="h-3 w-3" />
                            </a>
                        </span>
                    </li>
                    <li className="flex items-start gap-2">
                        <Star className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500" />
                        <span>
                            <a href="https://drive.google.com/file/d/1dHUa2hUyP_6cglY2TkeILRxRHdzWRysf/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                                {content.shortlistedFinalist} <ExternalLink className="h-3 w-3" />
                            </a>
                        </span>
                    </li>
                </ul>
            </div>

            {/* 2024 Accomplishments */}
            <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">{content.year2024}</h3>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                        <Crown className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-500" />
                        <span>{content.chessWinner}</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}

// Certifications Section Component
export function CertificationsSection() {
    const { language } = useLanguage();
    const content = certificationsContent[language];

    return (
        <div className="space-y-6">
            {/* 2025 Certifications - Grouped by Source */}
            <div>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-foreground">2025</h3>

                {/* NASA Certifications */}
                <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium text-primary/80 uppercase tracking-wide">{content.nasa}</span>
                        <div className="flex-1 h-px bg-border/40" />
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground pl-3">
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                            <a href="https://drive.google.com/file/d/1ci-IKuKiK3GK5YygWQgqHpdiwNfuV6Wa/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                                {content.hyperspectral} <ExternalLink className="h-3 w-3" />
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Esri Certifications */}
                <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium text-primary/80 uppercase tracking-wide">{content.esri}</span>
                        <div className="flex-1 h-px bg-border/40" />
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground pl-3">
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                            <a href="https://drive.google.com/file/d/1kIkOQBa05_tJrfB530xYTRCTGlZIF_lZ/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                                {content.usersConference} <ExternalLink className="h-3 w-3" />
                            </a>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                            <a href="https://drive.google.com/file/d/1MFsQM1KbTLa8FXNosa-CtPfekv7Add9E/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                                {content.spatialAnalysis} <ExternalLink className="h-3 w-3" />
                            </a>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                            <a href="https://drive.google.com/file/d/1VuGYZ9b_QPDkXosabu2lddXhjeT5Rdix/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                                {content.climateAction} <ExternalLink className="h-3 w-3" />
                            </a>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                            <a href="https://drive.google.com/file/d/1MFsQM1KbTLa8FXNosa-CtPfekv7Add9E/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                                {content.modernGeoApps} <ExternalLink className="h-3 w-3" />
                            </a>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                            <a href="https://www.esri.com/training/catalog/67a2388c892ceda507accec9/power-datadriven-decisions-with-arcgis-dashboards/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                                {content.dashboards} <ExternalLink className="h-3 w-3" />
                            </a>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                            <a href="https://www.esri.com/training/catalog/6791143fdc6bc2001a949d0c/designing-gis-applications-with-accessibility/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                                {content.accessibility} <ExternalLink className="h-3 w-3" />
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Quantic Certifications */}
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium text-primary/80 uppercase tracking-wide">{content.quantic}</span>
                        <div className="flex-1 h-px bg-border/40" />
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground pl-3">
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                            <a href="https://drive.google.com/file/d/1jqd3DRKz8iLtF0Lpw808frYojfUfdZVt/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                                {content.decisionMaking} <ExternalLink className="h-3 w-3" />
                            </a>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                            <a href="https://drive.google.com/file/d/1TLyKp_6m3CeOD5EhcTfykqXl1ExeuTpC/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                                {content.biInAction} <ExternalLink className="h-3 w-3" />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* 2024-2023 Certifications */}
            <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">2024 - 2023</h3>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                        <span className="mt-1">•</span>
                        <span>{content.advancedDiploma}</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-1">•</span>
                        <span>{content.representingWorld}</span>
                    </li>
                </ul>
            </div>

            {/* 2022 Certifications */}
            <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">2022</h3>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                        <span className="mt-1">•</span>
                        <span>{content.dataQuality}</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
