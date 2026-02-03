"use client";

import { createContext, useContext, useMemo, useState } from "react";

type Language = "en" | "fr";

const translations: Record<Language, Record<string, string>> = {
    en: {
        // Navigation
        home: "Home",
        about: "About",
        experience: "Experience",
        projects: "Projects",
        education: "Education",
        certifications: "Certifications",
        achievement: "Achievement",
        testimonials: "Testimonials",
        stats: "Stats",
        contact: "Contact",
        navigate: "Navigate",

        // Hero Section
        heroSubtitle:
            "Transforming geospatial data into decisions through GeoAI, enterprise GIS, and high-impact web mapping.",
        downloadCV: "Download CV",
        learnMore: "Learn More",
        letsTalk: "Let's Talk",
        letsCollaborate: "Let's collaborate",

        // Section Titles
        spatialProfile: "Spatial Profile",
        technicalCapabilities: "Technical Capabilities",
        gisDeployments: "GIS Deployments",
        fieldOperations: "Field Operations",
        caseStudies: "Case Studies",
        insights: "Insights",
        liveDemo: "Live Demo",
        selectedTraining: "Selected Training & Certifications",
        accomplishments: "Accomplishments",
        geospatialMetrics: "Geospatial Metrics",
        coordinateConnection: "Coordinate Connection",

        // About Section
        aboutYearsExperience: "+ years of experience turning complex spatial data into actionable insights",

        // Stats
        yearsInGIS: "Years in GIS",
        projectsLabel: "Projects",
        certificationsLabel: "Certifications",

        // Contact Section
        contactBlurb:
            "Let's collaborate on geospatial intelligence, utility network modernization, or defense-grade GIS solutions.",
        contactFormIntro:
            "Type your message and hit send—your email app will open with everything ready to deliver.",
        connectLinkedIn: "Connect on LinkedIn",
        sendEmail: "Send email",
        sendMessage: "Send a Message",
        yourName: "Your Name",
        enterYourName: "Enter your name",
        emailAddress: "Email Address",
        message: "Message",
        messagePlaceholder: "Share a bit about your project or question...",
        shareContext: "Share context or timelines if you have them.",
        sendMessageBtn: "Send Message",
        openingEmail: "Opening email...",
        thankYouEmail: "Thanks! Your email app should be open—send it whenever you're ready.",
        fixFields: "Please fix the highlighted fields.",
        validEmail: "Enter a valid email address.",
        includeMessage: "Please include a short message.",

        // Case Studies Page
        portfolioDeepDives: "Portfolio Deep Dives",
        caseStudiesDescription: "Selected engagements where I led end-to-end GIS, GeoAI, and enterprise deployments—highlighting the approach, workflows, and measurable outcomes.",
        backToPortfolio: "Back to Portfolio",
        backToCaseStudies: "Back to Case Studies",
        viewDetails: "View details",
        discussSimilar: "Discuss similar project",
        impactSnapshot: "Impact Snapshot",
        client: "Client",
        readTestimonials: "Read testimonials",
        viewAllProjects: "View all projects",
        viewAllCaseStudies: "View all case studies",
        exploreCase: "Explore case study",
        readInsight: "Read insight",

        // 404 Page
        coordinatesNotFound: "Coordinates Not Found",
        locationNotFound: "The location you're looking for doesn't exist in our spatial database. It may have been moved, deleted, or never existed.",
        returnToBaseMap: "Return to Base Map",
        reportIssue: "Report Issue",

        // Error Page
        somethingWentWrong: "Something went wrong",
        systemMalfunction: "System Malfunction Detected",
        unexpectedError: "An unexpected error occurred while processing your request. Our systems have logged this incident for investigation.",
        tryAgain: "Try Again",
        returnHome: "Return Home",

        // Projects Showcase
        allProjects: "All",
        utilities: "Utilities",
        energy: "Energy",
        environmental: "Environmental",
        research: "Research",
        noProjectsCategory: "No projects in this category yet.",

        // Map Demo
        interactiveGISDemo: "Interactive GIS Demo",
        sampleAOIs: "Sample AOIs from disaster assessment & utility planning work",
        satellite: "Satellite",
        street: "Street",
        projectSites: "PROJECT SITES",

        // Footer
        profile: "Profile",
        allRightsReserved: "All rights reserved.",
    },
    fr: {
        // Navigation
        home: "Accueil",
        about: "À propos",
        experience: "Expérience",
        projects: "Projets",
        education: "Formation",
        certifications: "Certifications",
        achievement: "Réalisations",
        testimonials: "Témoignages",
        stats: "Statistiques",
        contact: "Contact",
        navigate: "Navigation",

        // Hero Section
        heroSubtitle:
            "Transformer les données géospatiales en décisions grâce au GeoIA, aux SIG d'entreprise et aux cartes web à fort impact.",
        downloadCV: "Télécharger le CV",
        learnMore: "En savoir plus",
        letsTalk: "Discutons-en",
        letsCollaborate: "Collaborons",

        // Section Titles
        spatialProfile: "Profil Spatial",
        technicalCapabilities: "Compétences Techniques",
        gisDeployments: "Déploiements SIG",
        fieldOperations: "Opérations de Terrain",
        caseStudies: "Études de Cas",
        insights: "Perspectives",
        liveDemo: "Démonstration en Direct",
        selectedTraining: "Formations & Certifications Sélectionnées",
        accomplishments: "Réalisations",
        geospatialMetrics: "Métriques Géospatiales",
        coordinateConnection: "Connexion par Coordonnées",

        // About Section
        aboutYearsExperience: "+ ans d'expérience dans la transformation de données spatiales complexes en informations exploitables",

        // Stats
        yearsInGIS: "Années en SIG",
        projectsLabel: "Projets",
        certificationsLabel: "Certifications",

        // Contact Section
        contactBlurb:
            "Collaborons sur l'intelligence géospatiale, la modernisation des réseaux électriques ou des solutions SIG de défense.",
        contactFormIntro:
            "Écrivez votre message et cliquez sur envoyer—votre messagerie s'ouvrira avec tout le contenu pré-rempli.",
        connectLinkedIn: "Se connecter sur LinkedIn",
        sendEmail: "Envoyer un e-mail",
        sendMessage: "Envoyer un Message",
        yourName: "Votre Nom",
        enterYourName: "Entrez votre nom",
        emailAddress: "Adresse E-mail",
        message: "Message",
        messagePlaceholder: "Partagez un peu sur votre projet ou question...",
        shareContext: "Partagez le contexte ou les délais si vous en avez.",
        sendMessageBtn: "Envoyer le Message",
        openingEmail: "Ouverture de l'e-mail...",
        thankYouEmail: "Merci! Votre application de messagerie devrait être ouverte—envoyez quand vous êtes prêt.",
        fixFields: "Veuillez corriger les champs en surbrillance.",
        validEmail: "Entrez une adresse e-mail valide.",
        includeMessage: "Veuillez inclure un court message.",

        // Case Studies Page
        portfolioDeepDives: "Analyses de Portfolio",
        caseStudiesDescription: "Missions sélectionnées où j'ai dirigé des déploiements SIG, GeoIA et d'entreprise de bout en bout—mettant en évidence l'approche, les flux de travail et les résultats mesurables.",
        backToPortfolio: "Retour au Portfolio",
        backToCaseStudies: "Retour aux Études de Cas",
        viewDetails: "Voir les détails",
        discussSimilar: "Discuter d'un projet similaire",
        impactSnapshot: "Aperçu de l'Impact",
        client: "Client",
        readTestimonials: "Lire les témoignages",
        viewAllProjects: "Voir tous les projets",
        viewAllCaseStudies: "Voir toutes les études",
        exploreCase: "Explorer l'étude de cas",
        readInsight: "Lire l'analyse",

        // 404 Page
        coordinatesNotFound: "Coordonnées Non Trouvées",
        locationNotFound: "L'emplacement que vous recherchez n'existe pas dans notre base de données spatiale. Il a peut-être été déplacé, supprimé ou n'a jamais existé.",
        returnToBaseMap: "Retour à la Carte de Base",
        reportIssue: "Signaler un Problème",

        // Error Page
        somethingWentWrong: "Une erreur s'est produite",
        systemMalfunction: "Dysfonctionnement Système Détecté",
        unexpectedError: "Une erreur inattendue s'est produite lors du traitement de votre demande. Nos systèmes ont enregistré cet incident pour investigation.",
        tryAgain: "Réessayer",
        returnHome: "Retour à l'Accueil",

        // Projects Showcase
        allProjects: "Tous",
        utilities: "Services Publics",
        energy: "Énergie",
        environmental: "Environnement",
        research: "Recherche",
        noProjectsCategory: "Aucun projet dans cette catégorie pour l'instant.",

        // Map Demo
        interactiveGISDemo: "Démonstration SIG Interactive",
        sampleAOIs: "Exemples de zones d'intérêt issus de l'évaluation des catastrophes et de la planification des services publics",
        satellite: "Satellite",
        street: "Rue",
        projectSites: "SITES DE PROJET",

        // Footer
        profile: "Profil",
        allRightsReserved: "Tous droits réservés.",
    },
};

type LanguageContextValue = {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: keyof typeof translations["en"]) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>("en");

    const value = useMemo<LanguageContextValue>(
        () => ({
            language,
            setLanguage,
            t: (key) => translations[language][key] ?? translations.en[key],
        }),
        [language]
    );

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used within LanguageProvider");
    }
    return context;
}
