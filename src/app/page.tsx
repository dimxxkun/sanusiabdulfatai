import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import dynamic from "next/dynamic";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Section } from "@/components/site/section";
import { ProjectsShowcase } from "@/components/site/projects-showcase";
import { Footer } from "@/components/site/footer";
import { ContactForm } from "@/components/site/contact-form";
import { Download, ChevronDown, ExternalLink, Linkedin, Mail } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { BackgroundGIS } from "@/components/site/background-gis";
import { caseStudies } from "@/data/case-studies";
import { TransText } from "@/components/site/translation";
import { ScrollToTop } from "@/components/site/scroll-to-top";
import { CoordinateLabel } from "@/components/site/coordinate-label";
import { CompassRose } from "@/components/site/compass-rose";
import { CursorGlow } from "@/components/site/cursor-glow";
import { EXTERNAL_LINKS, INSIGHT_LINKS } from "@/config/links";
import {
  AboutSection,
  CompetenceCardsGrid,
  ExperienceTimeline,
  EducationTimeline,
  CaseStudiesDescription,
  CaseStudiesExploreText,
  CaseStudiesViewAllText,
  StatsSection,
  CertificationsSection,
  AccomplishmentsSection,
} from "@/components/site/bilingual-sections";

// Lazy load below-the-fold components for better performance
const TestimonialCarousel = dynamic(() => import("@/components/site/testimonial-carousel").then(mod => ({ default: mod.TestimonialCarousel })), {
  loading: () => <div className="h-96 animate-pulse bg-muted/20 rounded-lg" />,
  ssr: true
});

const MapDemo = dynamic(() => import("@/components/site/map-demo").then(mod => ({ default: mod.MapDemo })), {
  loading: () => <div className="h-96 animate-pulse bg-muted/20 rounded-lg" />
});


const HEADLINE =
  "Geospatial & Remote Sensing Specialist | GeoDev & GeoAI Innovator | Utility Networks & Defense GIS | Esri YSA ’25 (3rd Place)";

const INSIGHTS = [
  {
    title: "Designing Resilient Utility Network Models",
    summary: "Lessons learned from building multi-hub IBEDC distribution models, plus tips for enforcing connectivity rules in ArcGIS Enterprise.",
    link: INSIGHT_LINKS.utilityNetworks,
    date: "Coming Soon",
    category: "Utilities",
  },
  {
    title: "GeoAI for Rapid Disaster Assessment",
    summary: "Framework for combining SAR, multispectral imagery, and change detection for faster response in oil-spill and flood scenarios.",
    link: INSIGHT_LINKS.geoaiDisaster,
    date: "Coming Soon",
    category: "GeoAI",
  },
  {
    title: "Modernizing Field Data Collection Playbooks",
    summary: "How Survey123, ArcGIS Field Maps, and QA automations reduced enumeration errors across 5 IBEDC business hubs.",
    link: INSIGHT_LINKS.fieldDataCollection,
    date: "Coming Soon",
    category: "Field Ops",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sanusi Abdulfatai Oyewunmi",
  jobTitle: "Geospatial & Remote Sensing Specialist",
  email: EXTERNAL_LINKS.email,
  url: EXTERNAL_LINKS.portfolioUrl,
  sameAs: [
    EXTERNAL_LINKS.linkedin,
    EXTERNAL_LINKS.github,
  ],
  worksFor: {
    "@type": "Organization",
    name: "Proforce Galaxies Limited",
  },
  knowsAbout: [
    "GIS",
    "Remote sensing",
    "Utility network modeling",
    "GeoAI",
    "ArcGIS Enterprise",
  ],
};

export default function Home() {
  return (
    <main className="bg-background">
      {/* Skip to content link for accessibility */}
      <a href="#about" className="skip-to-content">
        Skip to content
      </a>

      <Script
        id="structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(structuredData)}
      </Script>
      {/* Hero */}
      <section id="home" className="scroll-mt-24">
        <div className="relative overflow-hidden contour-bg">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,theme(colors.primary/20),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,theme(colors.primary/25),transparent_55%)]" />
          <div className="coordinate-grid pointer-events-none absolute inset-0 -z-10 opacity-30" />
          {/* Coordinate Label */}
          <CoordinateLabel className="absolute top-4 right-4 md:top-6 md:right-6" />
          <BackgroundGIS />
          <div className="container mx-auto max-w-6xl px-6 py-20 md:py-36 min-h-[calc(100vh-56px)] flex items-center">
            <div className="grid items-center gap-12 md:gap-16 md:grid-cols-[1.2fr_.8fr]">
              <div className="order-2 md:order-1">
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-7xl">
                  <span className="block">Abdulfatai</span>
                  <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Sanusi</span>
                </h1>
                <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">{HEADLINE}</p>
                <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
                  <TransText
                    token="heroSubtitle"
                    fallback="Transforming geospatial data into decisions through GeoAI, enterprise GIS, and high-impact web mapping."
                  />
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a
                    href={EXTERNAL_LINKS.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                  >
                    <Download className="h-4 w-4" />
                    <TransText token="downloadCV" fallback="Download CV" />
                  </a>
                  <a href="#about" className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium hover:bg-accent">
                    <TransText token="learnMore" fallback="Learn More" />
                    <ChevronDown className="h-4 w-4" />
                  </a>
                  <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-foreground/10 px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-foreground/20 dark:bg-white/10 dark:text-white">
                    <TransText token="letsTalk" fallback="Let&apos;s Talk" />
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <div className="flex justify-center md:justify-end order-1 md:order-2">
                <div className="relative h-48 w-48 sm:h-56 sm:w-56 md:h-80 md:w-80 overflow-hidden rounded-full ring-1 ring-border shadow-[0_0_40px_-24px_theme(colors.primary/25)]">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-white/30 to-transparent opacity-70 blur-3xl dark:from-primary/50 dark:via-primary/10" />
                  <div className="absolute inset-[6%] rounded-full border border-white/60 dark:border-white/10" />
                  <Image
                    src="/mypic.png"
                    alt="Abdulfatai Sanusi"
                    fill
                    className="relative z-10 object-cover"
                    sizes="(max-width: 768px) 192px, 320px"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sections with placeholders to be filled by you */}
      <Section id="about" title="Spatial Profile" className="section-panel-1 section-topglow">
        <AboutSection />
      </Section>

      <Section id="competence" title="Technical Capabilities" className="section-panel-2 section-topglow">
        <CompetenceCardsGrid />
      </Section>

      <Section id="experience" title="Experience" className="section-panel-2 section-topglow">
        <ExperienceTimeline />
      </Section>

      <Section id="projects" title="GIS Deployments" className="section-panel-1 section-topglow">
        <ProjectsShowcase />
      </Section>

      <Section id="case-studies" title="Field Operations" className="section-panel-2 section-topglow">
        <div className="space-y-6">
          <CaseStudiesDescription />
          <div className="grid gap-4 md:grid-cols-2">
            {caseStudies.slice(0, 2).map((study) => (
              <Card key={study.slug} className="border-border/50 bg-card/60 backdrop-blur-sm">
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline">{study.period}</Badge>
                    <span>•</span>
                    <span>{study.client}</span>
                  </div>
                  <h3 className="text-xl font-semibold">{study.title}</h3>
                  <p className="text-sm text-muted-foreground">{study.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {study.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                  <Button asChild variant="link" className="px-0 text-primary">
                    <Link href={`/case-studies/${study.slug}`} className="inline-flex items-center gap-2">
                      <CaseStudiesExploreText /> <ExternalLink className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div>
            <Button asChild variant="outline">
              <Link href="/case-studies"><CaseStudiesViewAllText /></Link>
            </Button>
          </div>
        </div>
      </Section>

      <Section id="insights" title="Insights" className="section-panel-2 section-topglow">
        <div className="grid gap-4 md:grid-cols-3">
          {INSIGHTS.map((insight) => (
            <Card key={insight.title} className="border-border/50 bg-card/60 backdrop-blur-sm transition hover:-translate-y-1 hover:border-primary/40">
              <CardContent className="space-y-3 p-5">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <Badge variant="outline" className="text-[11px]">{insight.category}</Badge>
                  <span>{insight.date}</span>
                </div>
                <h3 className="text-lg font-semibold">{insight.title}</h3>
                <p className="text-sm text-muted-foreground">{insight.summary}</p>
                <Button asChild variant="link" className="px-0 text-primary">
                  <a href={insight.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm">
                    Read insight <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="demo" title="Live Demo" className="section-panel-1 section-topglow">
        <MapDemo />
      </Section>

      <Section id="education" title="Education" className="section-panel-2 section-topglow">
        <EducationTimeline />
      </Section>

      <Section id="certifications" title="Selected Training & Certifications" className="section-panel-1 section-topglow">
        <CertificationsSection />
      </Section>

      <Section id="achievement" title="Accomplishments" className="section-panel-2 section-topglow">
        <AccomplishmentsSection />
      </Section>

      <Section id="testimonials" title="Testimonials" className="section-panel-1 section-topglow">
        <TestimonialCarousel />
      </Section>

      <Section id="stats" title="Geospatial Metrics" className="section-panel-2 section-topglow">
        <StatsSection />
      </Section>

      <Section id="contact" title="Coordinate Connection" className="section-panel-1 section-topglow">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="border-border/50 bg-card/60 backdrop-blur">
            <CardContent className="space-y-6 p-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  <TransText
                    token="contactBlurb"
                    fallback="Let’s collaborate on geospatial intelligence, utility network modernization, or defense-grade GIS solutions."
                  />{" "}
                  Reach out via LinkedIn,
                  open your mail client with one tap, or drop a quick note through the form.
                </p>
                <p className="text-xs text-muted-foreground">
                  Prefer email? Click the mail icon and your email app will launch with everything ready to send.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  className="flex-1 justify-center gap-3 bg-[#0A66C2] text-white hover:bg-[#0956a3]"
                >
                  <a
                    href="https://www.linkedin.com/in/abdulfatai-sanusi-26b320372/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Connect on LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                    <TransText token="connectLinkedIn" fallback="Connect on LinkedIn" />
                  </a>
                </Button>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      asChild
                      variant="outline"
                      size="icon"
                      className="h-12 w-12 rounded-full border-border/70"
                    >
                      <a
                        href="mailto:work.abdulfatai@gmail.com"
                        aria-label="Email Abdulfatai Sanusi"
                      >
                        <Mail className="h-5 w-5" />
                        <span className="sr-only">Send email</span>
                      </a>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">Opens your email app</TooltipContent>
                </Tooltip>
              </div>
              <p className="text-xs text-muted-foreground">
                The mail icon keeps your address private—click it and your default email client opens with my address prefilled.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/60 backdrop-blur">
            <CardContent className="space-y-4 p-6">
              <div>
                <h3 className="text-lg font-semibold">Send a Message</h3>
                <p className="text-sm text-muted-foreground">
                  <TransText
                    token="contactFormIntro"
                    fallback="Type your message and hit send—your email app will open with everything ready to deliver."
                  />
                </p>
              </div>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </Section>
      <Footer />

      {/* Compass Rose */}
      <CompassRose />

      {/* Coordinate Tooltip - Homepage only */}
      <CursorGlow />

      {/* Scroll to Top */}
      <ScrollToTop />
    </main >
  );
}
