// Bilingual content for the portfolio website
// All content is structured with both 'en' (English) and 'fr' (French) versions

export type Language = 'en' | 'fr';

// About Section
export const aboutContent = {
    en: {
        intro: "I'm a Geospatial & Remote Sensing Specialist and GeoDev with",
        yearsExp: "years of experience turning complex spatial data into actionable insights. I build custom GIS applications, deploy enterprise GIS solutions, and apply advanced techniques in GeoAI, satellite imagery analysis, utility network optimization, and infrastructure monitoring. Skilled in the full ESRI tool stack, QGIS, Python/ArcPy, database management, and full-stack web GIS, I deliver scalable, high-impact geospatial solutions.",
        versatility: "My versatility has allowed me to work across diverse sectors, including Environmental Management, Power & Utilities, Real Estate, Urban Planning, and Defense & Security. By adapting geospatial solutions to each domain, I help organizations optimize operations, support decision-making, and unlock the full potential of their spatial data.",
    },
    fr: {
        intro: "Je suis un Spécialiste en Géospatial et Télédétection et GeoDev avec",
        yearsExp: "ans d'expérience dans la transformation de données spatiales complexes en informations exploitables. Je développe des applications SIG personnalisées, déploie des solutions SIG d'entreprise et applique des techniques avancées en GeoIA, analyse d'imagerie satellite, optimisation des réseaux de distribution et surveillance des infrastructures. Compétent dans la suite complète d'outils ESRI, QGIS, Python/ArcPy, gestion de bases de données et SIG web full-stack, je livre des solutions géospatiales évolutives et à fort impact.",
        versatility: "Ma polyvalence m'a permis de travailler dans divers secteurs, notamment la Gestion Environnementale, l'Énergie et les Services Publics, l'Immobilier, l'Urbanisme et la Défense & Sécurité. En adaptant les solutions géospatiales à chaque domaine, j'aide les organisations à optimiser leurs opérations, soutenir la prise de décision et exploiter pleinement le potentiel de leurs données spatiales.",
    },
};

// Competence Cards
export const competenceCards = {
    en: [
        {
            title: "GIS & Remote Sensing",
            items: [
                "Advanced spatial analysis with ArcGIS Pro, ArcMap & QGIS",
                "Cloud-based analysis using Google Earth Engine",
                "Enterprise GIS deployment (Esri Portal, Server, ArcGIS Online)",
                "Geospatial data standards (GeoJSON, KML, Shapefile, GeoPackage)",
                "OGC web services (WMS, WFS, WCS) & GeoServer configuration",
            ],
        },
        {
            title: "GeoAI Applications",
            items: [
                "Deep learning for water body detection & change analysis",
                "Automated building footprint extraction from imagery",
                "Training data generation & image chip preparation",
                "Land Use/Land Cover (LULC) classification & modeling",
                "Object detection (vehicles, structures) with CNN models",
            ],
        },
        {
            title: "Image Processing",
            items: [
                "Multi-spectral & SAR imagery processing (ESA SNAP, ENVI)",
                "Radiometric & geometric corrections",
                "Advanced feature extraction & spectral indices (NDVI, NDWI)",
                "Supervised & unsupervised classification workflows",
                "Change detection & time-series analysis",
            ],
        },
        {
            title: "Database Management",
            items: [
                "Enterprise geodatabase design & implementation",
                "Spatial database management with PostGIS & PostgreSQL",
                "Data quality assurance, validation & topology rules",
                "ETL workflows & data integration pipelines",
                "Database optimization & spatial indexing",
            ],
        },
        {
            title: "Utility Network & Assets",
            items: [
                "Utility network modeling & tracing operations",
                "Network topology validation & connectivity analysis",
                "Asset lifecycle management & inspection workflows",
                "Route optimization & service area analysis",
                "Field data collection with GPS & Survey123",
            ],
        },
        {
            title: "Automation & Scripting",
            items: [
                "Python automation with ArcPy & ArcGIS API",
                "Model Builder workflows for complex geoprocessing",
                "Custom geospatial tools & add-ins development",
                "Batch processing & scheduled task automation",
                "REST API integration & web scraping for spatial data",
            ],
        },
        {
            title: "Esri Apps Creation",
            items: [
                "Configurable web apps with Instant Apps & Web AppBuilder",
                "Interactive storytelling with ArcGIS StoryMaps",
                "Real-time monitoring dashboards & Operations Dashboard",
                "Custom experiences with Experience Builder",
                "Survey design & field data collection (Survey123)",
            ],
        },
        {
            title: "GIS in Power Systems",
            items: [
                "Electric distribution network analysis & modeling",
                "Customer-to-transformer assignment & load balancing",
                "Feeder tracing, protective device coordination",
                "Power outage analysis & restoration planning",
                "Single-line diagram generation & visualization",
                "Network reliability metrics & performance analysis",
            ],
        },
        {
            title: "Cloud & Web GIS",
            items: [
                "OGC web services deployment (WMS, WFS, WCS, WMTS, WPS)",
                "ArcGIS Enterprise & Portal administration",
                "Web mapping with ArcGIS JS API & Leaflet/MapLibre",
                "Full-stack GIS development (React, Node.js, PostGIS)",
                "Cloud infrastructure (AWS, Azure) for GIS workloads",
            ],
        },
        {
            title: "GIS in Defense",
            items: [
                "Tactical mapping and terrain analysis",
                "Mission planning and route optimization",
                "Intelligence gathering and spatial analysis",
                "Asset tracking and logistics support",
                "Threat assessment and security perimeter mapping",
                "Surveillance and reconnaissance support",
            ],
        },
        {
            title: "Soft Skills",
            items: [
                "Cross-functional collaboration & stakeholder engagement",
                "Large-scale geospatial dataset management",
                "Technical documentation & knowledge transfer",
                "Agile project management & sprint delivery",
                "Training & mentoring junior GIS analysts",
            ],
        },
    ],
    fr: [
        {
            title: "SIG et Télédétection",
            items: [
                "Analyse spatiale avancée avec ArcGIS Pro, ArcMap et QGIS",
                "Analyse cloud avec Google Earth Engine",
                "Déploiement SIG d'entreprise (Esri Portal, Server, ArcGIS Online)",
                "Standards de données géospatiales (GeoJSON, KML, Shapefile, GeoPackage)",
                "Services web OGC (WMS, WFS, WCS) et configuration GeoServer",
            ],
        },
        {
            title: "Applications GeoIA",
            items: [
                "Apprentissage profond pour la détection des plans d'eau et l'analyse des changements",
                "Extraction automatisée d'empreintes de bâtiments à partir d'images",
                "Génération de données d'entraînement et préparation de tuiles d'images",
                "Classification et modélisation de l'occupation du sol (LULC)",
                "Détection d'objets (véhicules, structures) avec des modèles CNN",
            ],
        },
        {
            title: "Traitement d'Images",
            items: [
                "Traitement d'images multispectrales et SAR (ESA SNAP, ENVI)",
                "Corrections radiométriques et géométriques",
                "Extraction de caractéristiques avancées et indices spectraux (NDVI, NDWI)",
                "Flux de classification supervisée et non supervisée",
                "Détection de changements et analyse de séries temporelles",
            ],
        },
        {
            title: "Gestion de Bases de Données",
            items: [
                "Conception et implémentation de géodatabases d'entreprise",
                "Gestion de bases de données spatiales avec PostGIS et PostgreSQL",
                "Assurance qualité des données, validation et règles de topologie",
                "Flux ETL et pipelines d'intégration de données",
                "Optimisation de bases de données et indexation spatiale",
            ],
        },
        {
            title: "Réseaux et Actifs de Distribution",
            items: [
                "Modélisation de réseaux de distribution et opérations de traçage",
                "Validation de topologie réseau et analyse de connectivité",
                "Gestion du cycle de vie des actifs et flux d'inspection",
                "Optimisation des itinéraires et analyse des zones de service",
                "Collecte de données terrain avec GPS et Survey123",
            ],
        },
        {
            title: "Automatisation et Scripts",
            items: [
                "Automatisation Python avec ArcPy et API ArcGIS",
                "Flux Model Builder pour géotraitements complexes",
                "Développement d'outils géospatiaux personnalisés et add-ins",
                "Traitement par lots et automatisation de tâches planifiées",
                "Intégration API REST et web scraping pour données spatiales",
            ],
        },
        {
            title: "Création d'Applications Esri",
            items: [
                "Applications web configurables avec Instant Apps et Web AppBuilder",
                "Narration interactive avec ArcGIS StoryMaps",
                "Tableaux de bord de surveillance en temps réel et Operations Dashboard",
                "Expériences personnalisées avec Experience Builder",
                "Conception d'enquêtes et collecte de données terrain (Survey123)",
            ],
        },
        {
            title: "SIG pour Réseaux Électriques",
            items: [
                "Analyse et modélisation de réseaux de distribution électrique",
                "Affectation client-transformateur et équilibrage de charge",
                "Traçage de feeders, coordination des dispositifs de protection",
                "Analyse des pannes d'électricité et planification de la restauration",
                "Génération et visualisation de schémas unifilaires",
                "Métriques de fiabilité réseau et analyse de performance",
            ],
        },
        {
            title: "SIG Cloud et Web",
            items: [
                "Déploiement de services web OGC (WMS, WFS, WCS, WMTS, WPS)",
                "Administration ArcGIS Enterprise et Portal",
                "Cartographie web avec API ArcGIS JS et Leaflet/MapLibre",
                "Développement SIG full-stack (React, Node.js, PostGIS)",
                "Infrastructure cloud (AWS, Azure) pour charges de travail SIG",
            ],
        },
        {
            title: "SIG pour la Défense",
            items: [
                "Cartographie tactique et analyse de terrain",
                "Planification de missions et optimisation d'itinéraires",
                "Collecte de renseignements et analyse spatiale",
                "Suivi des actifs et support logistique",
                "Évaluation des menaces et cartographie des périmètres de sécurité",
                "Support de surveillance et de reconnaissance",
            ],
        },
        {
            title: "Compétences Transversales",
            items: [
                "Collaboration transversale et engagement des parties prenantes",
                "Gestion de jeux de données géospatiales à grande échelle",
                "Documentation technique et transfert de connaissances",
                "Gestion de projet agile et livraisons en sprints",
                "Formation et mentorat d'analystes SIG juniors",
            ],
        },
    ],
};

// Experience Items
export const experienceItems = {
    en: [
        {
            title: "Geospatial Specialist",
            subtitle: "Proforce Galaxies Limited (Space & Satellite Technology) • Aug 2025 – Present",
            badge: "Satellite & Defense GIS",
            points: [
                "Process and analyze satellite imagery (SAR, multispectral, optical) to deliver actionable geospatial intelligence for security and surveillance operations",
                "Design GIS workflows enabling Satellite Data-as-a-Service (SDaaS) for homeland security, border monitoring, and infrastructure protection",
                "Build interactive dashboards and web maps using ArcGIS Pro and Esri Enterprise, delivering geospatial solutions across web, desktop, and mobile platforms",
                "Collaborate with development teams to integrate real-time geospatial data into client applications, optimizing decision-making workflows",
                "Define geospatial parameters for satellite mission tasking including coverage areas, temporal frequency, and spatial resolution requirements",
                "Automate analysis pipelines using Python and ArcPy, improving processing efficiency and scalability for high-volume satellite datasets",
                "Implement data validation frameworks ensuring accuracy and integrity for critical defense applications",
                "Apply GeoAI techniques for automated feature extraction including water detection, building footprints, and vehicle identification",
            ],
        },
        {
            title: "GIS Analyst",
            subtitle: "Ibadan Electricity Distribution Company (IBEDC) • Jul 2024 – Jun 2025",
            badge: "Utility Network GIS",
            points: [
                "Managed enterprise geospatial database for electrical distribution assets across 5 business hubs in Osun State, including transformers, feeders, poles, and substations",
                "Designed and optimized Injection Substation (ISS) service area boundaries to support energy planning, load distribution analysis, and operational efficiency",
                "Developed customer-to-transformer linking workflows enabling accurate load management, billing accuracy, and network capacity planning",
                "Conducted field verification campaigns using GPS technology, ensuring spatial accuracy and data integrity of 1,000+ network assets",
                "Automated routine GIS workflows with Model Builder and ArcPy, reducing processing time by 60% and improving dataset consistency",
                "Built interactive dashboards, web maps, and Experience Builder applications for utility engineers using ArcGIS Enterprise platform",
                "Led technical training programs for interns and cross-functional staff, enhancing organizational GIS capability and adoption",
                "Supported critical operations including fault tracing, transformer load balancing, outage tracking, and feeder performance analysis through advanced spatial analysis",
                "Integrated field-collected data with enterprise GIS infrastructure, enabling seamless cross-departmental access and data-driven decision-making",
            ],
        },
        {
            title: "Freelance GIS Analyst",
            subtitle: "Upwork & Fiverr (Remote) • 2023 – Present",
            badge: "Multi-Domain GIS",
            points: [
                "Delivered utility infrastructure mapping projects using ArcGIS Pro, including customer locations, power poles, and transformer networks for distribution planning",
                "Processed LiDAR and radar imagery to generate high-resolution terrain models and perform advanced feature extraction",
                "Created DEM-based 3D terrain visualizations and elevation profiles for construction planning and site suitability analysis",
                "Produced land-use change detection maps supporting environmental conservation initiatives and regulatory compliance",
                "Developed interactive 3D urban models for public engagement and project approval processes in municipal planning projects",
                "Performed agricultural suitability analysis integrating soil data, vegetation indices (NDVI/EVI), climate variables, and topographic factors",
                "Generated flood risk and vulnerability assessments to support disaster preparedness and emergency response planning",
                "Automated geospatial data processing workflows using Python and ArcPy, improving project delivery efficiency by 40%",
                "Consulted on Enterprise GIS architecture and Decision Support Systems (DSS) implementation for scalable geospatial solutions",
                "Designed and delivered technical training programs on GIS software, spatial analysis methodologies, and best practices for diverse client teams",
            ],
        },
        {
            title: "GIS Intern",
            subtitle: "Ibadan Electricity Distribution Company (IBEDC) • Jan 2022 – Jul 2022",
            badge: "Foundation & Capacity Building",
            points: [
                "Contributed to foundational geospatial initiatives at IBEDC prior to formal GIS unit establishment, supporting Network Planning & Design operations",
                "Maintained Distribution Substation System (DSS) database using MS Excel and ArcGIS, ensuring data accuracy for infrastructure planning",
                "Performed weekly spatial data updates and map edits for transformers, feeders, and service routes across distribution network",
                "Conducted route length calculations and distance measurements to support infrastructure assessments and capital planning decisions",
                "Provided spatial data support to engineering and planning teams, fulfilling ad-hoc mapping requests and data queries",
                "Trained peer interns on fundamental GIS tools and workflows, building early internal capacity for spatial analysis within the organization",
                "Demonstrated initiative by independently exploring GIS capabilities and establishing preliminary geospatial workflows that informed future departmental processes",
            ],
        },
        {
            title: "Geospatial Analyst",
            subtitle: "Geotechnics Service Limited • Feb 2020 – Jan 2022",
            badge: "Environmental & Infrastructure GIS",
            points: [
                "Launched professional GIS career supporting multi-domain projects across environmental monitoring, urban development, and infrastructure planning using GIS, GPS, and remote sensing technologies",
                "Performed geospatial analysis revealing critical spatial patterns, trends, and relationships to support evidence-based decision-making for diverse client requirements",
                "Processed satellite imagery and remote sensing datasets to monitor environmental changes, land-use patterns, and ecosystem health for impact assessments",
                "Produced high-quality cartographic outputs, geo-visualizations, and technical reports for client presentations, regulatory compliance, and strategic planning",
                "Implemented GIS infrastructure including data conversion, digitization, scanning workflows, and enterprise spatial database development",
                "Supported Environmental Impact Assessments (EIA), environmental audits, sensitivity mapping, and waste disposal site selection using advanced geospatial analysis",
                "Collaborated with engineering teams on telecom transmitter site selection leveraging satellite data analysis and spatial suitability modeling",
                "Delivered comprehensive GIS training programs to clients and junior staff, building organizational capacity and promoting geospatial literacy",
                "Managed complete project lifecycles from requirements gathering through solution design, execution, quality assurance, and final client delivery",
            ],
        },
    ],
    fr: [
        {
            title: "Spécialiste Géospatial",
            subtitle: "Proforce Galaxies Limited (Technologie Spatiale et Satellite) • Août 2025 – Présent",
            badge: "SIG Satellite et Défense",
            points: [
                "Traitement et analyse d'images satellites (SAR, multispectral, optique) pour fournir du renseignement géospatial exploitable pour les opérations de sécurité et de surveillance",
                "Conception de flux de travail SIG permettant le Satellite Data-as-a-Service (SDaaS) pour la sécurité intérieure, la surveillance des frontières et la protection des infrastructures",
                "Création de tableaux de bord interactifs et de cartes web avec ArcGIS Pro et Esri Enterprise, livrant des solutions géospatiales sur web, bureau et mobile",
                "Collaboration avec les équipes de développement pour intégrer des données géospatiales en temps réel dans les applications clients, optimisant les flux de prise de décision",
                "Définition des paramètres géospatiaux pour les missions satellites incluant les zones de couverture, la fréquence temporelle et les exigences de résolution spatiale",
                "Automatisation des pipelines d'analyse avec Python et ArcPy, améliorant l'efficacité de traitement et l'évolutivité pour les grands volumes de données satellites",
                "Implémentation de cadres de validation des données garantissant l'exactitude et l'intégrité pour les applications de défense critiques",
                "Application de techniques GeoIA pour l'extraction automatisée de caractéristiques incluant la détection de l'eau, les empreintes de bâtiments et l'identification de véhicules",
            ],
        },
        {
            title: "Analyste SIG",
            subtitle: "Ibadan Electricity Distribution Company (IBEDC) • Juil. 2024 – Juin 2025",
            badge: "SIG Réseaux de Distribution",
            points: [
                "Gestion de la base de données géospatiale d'entreprise pour les actifs de distribution électrique dans 5 centres d'affaires de l'État d'Osun, incluant transformateurs, feeders, poteaux et sous-stations",
                "Conception et optimisation des limites de zones de service des sous-stations d'injection (ISS) pour soutenir la planification énergétique, l'analyse de distribution de charge et l'efficacité opérationnelle",
                "Développement de flux de liaison client-transformateur permettant une gestion précise de la charge, l'exactitude de la facturation et la planification de capacité réseau",
                "Réalisation de campagnes de vérification terrain utilisant la technologie GPS, assurant la précision spatiale et l'intégrité des données de plus de 1 000 actifs réseau",
                "Automatisation des flux SIG routiniers avec Model Builder et ArcPy, réduisant le temps de traitement de 60% et améliorant la cohérence des jeux de données",
                "Construction de tableaux de bord interactifs, cartes web et applications Experience Builder pour les ingénieurs de distribution utilisant la plateforme ArcGIS Enterprise",
                "Direction de programmes de formation technique pour les stagiaires et le personnel interfonctionnel, améliorant la capacité SIG organisationnelle et l'adoption",
                "Support aux opérations critiques incluant le traçage de pannes, l'équilibrage de charge des transformateurs, le suivi des pannes et l'analyse de performance des feeders par analyse spatiale avancée",
                "Intégration des données collectées sur le terrain avec l'infrastructure SIG d'entreprise, permettant un accès inter-départemental fluide et une prise de décision basée sur les données",
            ],
        },
        {
            title: "Analyste SIG Freelance",
            subtitle: "Upwork & Fiverr (Télétravail) • 2023 – Présent",
            badge: "SIG Multi-Domaines",
            points: [
                "Livraison de projets de cartographie d'infrastructure de distribution avec ArcGIS Pro, incluant localisation clients, poteaux électriques et réseaux de transformateurs pour la planification de distribution",
                "Traitement d'images LiDAR et radar pour générer des modèles de terrain haute résolution et effectuer l'extraction de caractéristiques avancée",
                "Création de visualisations 3D de terrain basées sur MNT et profils d'élévation pour la planification de construction et l'analyse d'aptitude des sites",
                "Production de cartes de détection de changement d'occupation du sol soutenant les initiatives de conservation environnementale et la conformité réglementaire",
                "Développement de modèles urbains 3D interactifs pour l'engagement public et les processus d'approbation de projets dans les projets d'urbanisme municipal",
                "Analyse d'aptitude agricole intégrant données de sol, indices de végétation (NDVI/EVI), variables climatiques et facteurs topographiques",
                "Génération d'évaluations de risques d'inondation et de vulnérabilité pour soutenir la préparation aux catastrophes et la planification des interventions d'urgence",
                "Automatisation des flux de traitement de données géospatiales avec Python et ArcPy, améliorant l'efficacité de livraison de projet de 40%",
                "Consultation sur l'architecture SIG d'entreprise et l'implémentation de Systèmes d'Aide à la Décision (SAD) pour des solutions géospatiales évolutives",
                "Conception et livraison de programmes de formation technique sur les logiciels SIG, méthodologies d'analyse spatiale et meilleures pratiques pour diverses équipes clients",
            ],
        },
        {
            title: "Stagiaire SIG",
            subtitle: "Ibadan Electricity Distribution Company (IBEDC) • Janv. 2022 – Juil. 2022",
            badge: "Fondation et Renforcement des Capacités",
            points: [
                "Contribution aux initiatives géospatiales fondatrices à IBEDC avant l'établissement formel de l'unité SIG, soutenant les opérations de Planification et Conception Réseau",
                "Maintenance de la base de données du système de sous-station de distribution (DSS) avec MS Excel et ArcGIS, assurant l'exactitude des données pour la planification d'infrastructure",
                "Réalisation de mises à jour hebdomadaires de données spatiales et d'éditions de cartes pour transformateurs, feeders et itinéraires de service sur le réseau de distribution",
                "Calculs de longueur d'itinéraire et mesures de distance pour soutenir les évaluations d'infrastructure et les décisions de planification d'investissement",
                "Support de données spatiales aux équipes d'ingénierie et de planification, répondant aux demandes de cartographie ponctuelles et aux requêtes de données",
                "Formation des stagiaires pairs sur les outils SIG fondamentaux et les flux de travail, construisant une capacité interne précoce pour l'analyse spatiale au sein de l'organisation",
                "Démonstration d'initiative en explorant indépendamment les capacités SIG et en établissant des flux géospatiaux préliminaires qui ont informé les processus départementaux futurs",
            ],
        },
        {
            title: "Analyste Géospatial",
            subtitle: "Geotechnics Service Limited • Fév. 2020 – Janv. 2022",
            badge: "SIG Environnement et Infrastructure",
            points: [
                "Lancement de carrière professionnelle SIG soutenant des projets multi-domaines en surveillance environnementale, développement urbain et planification d'infrastructure avec SIG, GPS et technologies de télédétection",
                "Analyse géospatiale révélant des patterns spatiaux critiques, tendances et relations pour soutenir la prise de décision basée sur les preuves pour des exigences clients diverses",
                "Traitement d'images satellites et de jeux de données de télédétection pour surveiller les changements environnementaux, les patterns d'occupation du sol et la santé des écosystèmes pour les évaluations d'impact",
                "Production de sorties cartographiques de haute qualité, géo-visualisations et rapports techniques pour les présentations clients, la conformité réglementaire et la planification stratégique",
                "Implémentation d'infrastructure SIG incluant conversion de données, numérisation, flux de numérisation et développement de bases de données spatiales d'entreprise",
                "Support aux Études d'Impact Environnemental (EIE), audits environnementaux, cartographie de sensibilité et sélection de sites d'élimination des déchets par analyse géospatiale avancée",
                "Collaboration avec les équipes d'ingénierie sur la sélection de sites d'émetteurs télécom en utilisant l'analyse de données satellites et la modélisation d'aptitude spatiale",
                "Livraison de programmes complets de formation SIG aux clients et au personnel junior, renforçant la capacité organisationnelle et promouvant la littératie géospatiale",
                "Gestion de cycles de vie de projets complets de la collecte des exigences à la conception de solution, exécution, assurance qualité et livraison finale au client",
            ],
        },
    ],
};

// Education Items
export const educationItems = {
    en: [
        {
            title: "MSc. in Geo-Information Science (Discontinued)",
            subtitle: "University of Ibadan, Oyo State, Nigeria • 2025 – Aug 2025",
            badge: "Advanced GIS",
            points: [
                "Discontinued to pursue professional opportunity as Geospatial Specialist at Proforce Galaxies Limited",
            ],
        },
        {
            title: "B.Tech. in Remote Sensing & Geoscience Information System",
            subtitle: "Federal University of Technology, Akure (FUTA), Ondo State, Nigeria • 2018 – 2024",
            badge: "Second Class Upper (Hons)",
            points: [
                "Graduated with Second Class Upper Division honors",
                "Specialized in remote sensing, GIS, and geospatial information systems",
            ],
        },
        {
            title: "West African Examinations Council (WAEC)",
            subtitle: "Seed of Life College, Ibadan • 2017",
            badge: "Sciences",
            points: ["Science track with focus on mathematics and sciences"],
        },
    ],
    fr: [
        {
            title: "Master en Sciences de la Géo-Information (Interrompu)",
            subtitle: "Université d'Ibadan, État d'Oyo, Nigeria • 2025 – Août 2025",
            badge: "SIG Avancé",
            points: [
                "Interrompu pour saisir une opportunité professionnelle comme Spécialiste Géospatial chez Proforce Galaxies Limited",
            ],
        },
        {
            title: "B.Tech. en Télédétection et Systèmes d'Information Géoscientifique",
            subtitle: "Université Fédérale de Technologie, Akure (FUTA), État d'Ondo, Nigeria • 2018 – 2024",
            badge: "Mention Bien (Hons)",
            points: [
                "Diplômé avec mention Bien",
                "Spécialisation en télédétection, SIG et systèmes d'information géospatiale",
            ],
        },
        {
            title: "Conseil des Examens de l'Afrique de l'Ouest (WAEC)",
            subtitle: "Seed of Life College, Ibadan • 2017",
            badge: "Sciences",
            points: ["Filière scientifique avec focus sur les mathématiques et les sciences"],
        },
    ],
};

// Case Studies Section Description
export const caseStudiesSection = {
    en: {
        description: "Deep dives into complex deployments where I owned discovery, architecture, implementation, and change management.",
        exploreCase: "Explore case study",
        viewAll: "View all case studies",
    },
    fr: {
        description: "Analyses approfondies de déploiements complexes où j'ai dirigé la découverte, l'architecture, l'implémentation et la gestion du changement.",
        exploreCase: "Explorer l'étude de cas",
        viewAll: "Voir toutes les études de cas",
    },
};

// Insights Section
export const insightsSection = {
    en: {
        readInsight: "Read insight",
    },
    fr: {
        readInsight: "Lire l'analyse",
    },
};

// Stats Section
export const statsContent = {
    en: {
        yearsInGIS: "Years in GIS",
        projects: "Projects",
        certifications: "Certifications",
        stat1Desc: "Training organizations & implementing scalable GIS solutions",
        stat2Desc: "Utility, defense, environmental & urban planning domains",
        stat3Desc: "Esri, NASA ARSET, Google & specialized GIS tracks",
    },
    fr: {
        yearsInGIS: "Années en SIG",
        projects: "Projets",
        certifications: "Certifications",
        stat1Desc: "Formation d'organisations et implémentation de solutions SIG évolutives",
        stat2Desc: "Domaines des services publics, défense, environnement et urbanisme",
        stat3Desc: "Esri, NASA ARSET, Google et parcours SIG spécialisés",
    },
};

// Accomplishments Section
export const accomplishmentsContent = {
    en: {
        year2025: "2025",
        year2024: "2024",
        thirdPlace: "3rd Place",
        esriYoungScholars: ", Esri Young Scholars Award, Nigeria",
        shortlistedFinalist: "Shortlisted Finalist, Esri Young Scholars Award",
        chessWinner: "Winner, NYSC Chess Inter-Platoon Tournament",
    },
    fr: {
        year2025: "2025",
        year2024: "2024",
        thirdPlace: "3ème Place",
        esriYoungScholars: ", Prix Esri Jeunes Chercheurs, Nigeria",
        shortlistedFinalist: "Finaliste Présélectionné, Prix Esri Jeunes Chercheurs",
        chessWinner: "Vainqueur, Tournoi d'Échecs Inter-Peloton NYSC",
    },
};

// Certifications Section - Course titles (keeping technical names but translating labels)
export const certificationsContent = {
    en: {
        nasa: "NASA ARSET",
        esri: "Esri Training",
        quantic: "Quantic School",
        hyperspectral: "Hyperspectral Data for Land and Coastal Systems",
        usersConference: "Users Conference West Africa",
        spatialAnalysis: "MOOC: Going Places with Spatial Analysis",
        climateAction: "MOOC: GIS for Climate Action",
        modernGeoApps: "MOOC: Make an Impact with Modern Geo Apps",
        dashboards: "Power Data-Driven Decisions with ArcGIS Dashboards",
        accessibility: "Design GIS Applications with Accessibility",
        decisionMaking: "Decision-Making with Analytics",
        biInAction: "Business Intelligence in Action",
        advancedDiploma: "Advanced Diploma in GIS",
        representingWorld: "Representing the Real World in GIS",
        dataQuality: "GIS Data Quality and GPS",
    },
    fr: {
        nasa: "NASA ARSET",
        esri: "Formation Esri",
        quantic: "École Quantic",
        hyperspectral: "Données Hyperspectrales pour Systèmes Terrestres et Côtiers",
        usersConference: "Conférence Utilisateurs Afrique de l'Ouest",
        spatialAnalysis: "MOOC : Aller Loin avec l'Analyse Spatiale",
        climateAction: "MOOC : SIG pour l'Action Climatique",
        modernGeoApps: "MOOC : Créer un Impact avec les Applications Géo Modernes",
        dashboards: "Décisions Basées sur les Données avec ArcGIS Dashboards",
        accessibility: "Concevoir des Applications SIG Accessibles",
        decisionMaking: "Prise de Décision avec l'Analytique",
        biInAction: "L'informatique Décisionnelle en Action",
        advancedDiploma: "Diplôme Avancé en SIG",
        representingWorld: "Représenter le Monde Réel en SIG",
        dataQuality: "Qualité des Données SIG et GPS",
    },
};

// Testimonials Section
export const testimonialsLabels = {
    en: {
        reference: "Reference",
        previousTestimonial: "Previous testimonial",
        nextTestimonial: "Next testimonial",
        goToTestimonial: "Go to testimonial",
    },
    fr: {
        reference: "Référence",
        previousTestimonial: "Témoignage précédent",
        nextTestimonial: "Témoignage suivant",
        goToTestimonial: "Aller au témoignage",
    },
};

// Bilingual Testimonials Content
export const testimonialsContent = {
    en: [
        {
            id: 1,
            name: "Akpofure Fakpor Miller",
            role: "Supervisor",
            department: "Department of Remote Sensing & Geoscience Information Systems",
            institution: "The Federal University of Technology, Akure (FUTA)",
            email: "amfakpor@futa.edu.ng",
            highlight: "\"Consistently demonstrated strong competence in GIS and remote sensing.\"",
            logoText: "FUTA",
            content: "I supervised Sanusi Abdulfatai Oyewunmi at FUTA and found him to be highly skilled, disciplined, and technically exceptional. He consistently demonstrated strong competence in GIS, remote sensing, and geospatial analysis, completing his tasks with accuracy and professionalism. I confidently recommend him for any role requiring advanced geospatial expertise.",
        },
        {
            id: 2,
            name: "Aleem Mubarak",
            role: "Lead, Inspection & Quality Assurance",
            department: "Inspection & Quality Assurance",
            institution: "Ibadan Electricity Distribution Company (IBEDC)",
            email: "mubarak.aleem@ibedc.com",
            highlight: "Delivered accurate maps and analysis without needing follow-up.",
            logoText: "IBEDC",
            content: "I worked with Sanusi Abdulfatai Oyewunmi during his time with IBEDC, and he proved to be dependable, hardworking, and technically sound in his GIS work. He supported our inspection and quality assurance activities with accurate maps, clean data, and timely analysis. Sanusi works well with engineers, pays attention to detail, and consistently delivered what was required without needing follow-up. I confidently recommend him for any GIS or geospatial role.",
        },
        {
            id: 3,
            name: "Kelechi Njoku",
            role: "Lead, GIS",
            department: "GIS Department",
            institution: "Ibadan Electricity Distribution Company (IBEDC)",
            email: "Kelechi.Njoku@ibedc.com",
            highlight: "Maintained high-quality GIS databases that supported network planning.",
            logoText: "IBEDC",
            content: "I worked with Sanusi Abdulfatai Oyewunmi at IBEDC and found him to be a skilled and dependable GIS professional. He consistently produced accurate spatial data, maintained high-quality GIS databases, and supported our network planning work effectively. Sanusi is detail-oriented, collaborative, and a quick learner.",
        },
        {
            id: 4,
            name: "Folasade Sanya",
            role: "Chief Technical Officer (CTO)",
            department: "Technical Division",
            institution: "Ibadan Electricity Distribution Company (IBEDC)",
            email: "folasade.sanya@ibedc.com",
            highlight: "Instrumental in establishing enterprise GIS workflows at IBEDC.",
            logoText: "IBEDC",
            content: "Sanusi Abdulfatai Oyewunmi was instrumental in establishing GIS at IBEDC. He pioneered workflows, managed critical spatial data, and developed accurate maps that enhanced our technical operations and decision-making. Sanusi is proactive, highly skilled, and a trusted professional in geospatial analysis.",
        },
        {
            id: 5,
            name: "Brigadier General S.O.G Aremu",
            role: "Commander",
            department: "42 Engineer Brigade",
            institution: "Nigerian Army",
            email: "Available upon request",
            highlight: "Delivered actionable geospatial insight under mission-critical timelines.",
            logoText: "NA",
            content: "Sanusi Abdulfatai Oyewunmi provided exceptional geospatial support to our operations, delivering accurate maps, spatial analysis, and actionable insights that improved planning and situational awareness. He is disciplined, reliable, and highly skilled in GIS and remote sensing applications.",
        },
    ],
    fr: [
        {
            id: 1,
            name: "Akpofure Fakpor Miller",
            role: "Superviseur",
            department: "Département de Télédétection et Systèmes d'Information Géoscientifique",
            institution: "Université Fédérale de Technologie, Akure (FUTA)",
            email: "amfakpor@futa.edu.ng",
            highlight: "\"A constamment démontré une forte compétence en SIG et télédétection.\"",
            logoText: "FUTA",
            content: "J'ai supervisé Sanusi Abdulfatai Oyewunmi à FUTA et l'ai trouvé hautement qualifié, discipliné et techniquement exceptionnel. Il a constamment démontré une forte compétence en SIG, télédétection et analyse géospatiale, accomplissant ses tâches avec précision et professionnalisme. Je le recommande avec confiance pour tout rôle nécessitant une expertise géospatiale avancée.",
        },
        {
            id: 2,
            name: "Aleem Mubarak",
            role: "Responsable, Inspection et Assurance Qualité",
            department: "Inspection et Assurance Qualité",
            institution: "Ibadan Electricity Distribution Company (IBEDC)",
            email: "mubarak.aleem@ibedc.com",
            highlight: "A fourni des cartes et analyses précises sans nécessiter de suivi.",
            logoText: "IBEDC",
            content: "J'ai travaillé avec Sanusi Abdulfatai Oyewunmi pendant son passage à IBEDC, et il s'est avéré fiable, travailleur et techniquement solide dans son travail SIG. Il a soutenu nos activités d'inspection et d'assurance qualité avec des cartes précises, des données propres et des analyses opportunes. Sanusi travaille bien avec les ingénieurs, fait attention aux détails et a toujours livré ce qui était requis sans nécessiter de suivi. Je le recommande avec confiance pour tout rôle SIG ou géospatial.",
        },
        {
            id: 3,
            name: "Kelechi Njoku",
            role: "Responsable SIG",
            department: "Département SIG",
            institution: "Ibadan Electricity Distribution Company (IBEDC)",
            email: "Kelechi.Njoku@ibedc.com",
            highlight: "A maintenu des bases de données SIG de haute qualité soutenant la planification réseau.",
            logoText: "IBEDC",
            content: "J'ai travaillé avec Sanusi Abdulfatai Oyewunmi à IBEDC et l'ai trouvé être un professionnel SIG compétent et fiable. Il a constamment produit des données spatiales précises, maintenu des bases de données SIG de haute qualité et soutenu efficacement notre travail de planification réseau. Sanusi est orienté détail, collaboratif et apprend rapidement.",
        },
        {
            id: 4,
            name: "Folasade Sanya",
            role: "Directrice Technique (CTO)",
            department: "Division Technique",
            institution: "Ibadan Electricity Distribution Company (IBEDC)",
            email: "folasade.sanya@ibedc.com",
            highlight: "Instrumental dans l'établissement des flux de travail SIG d'entreprise à IBEDC.",
            logoText: "IBEDC",
            content: "Sanusi Abdulfatai Oyewunmi a été instrumental dans l'établissement du SIG à IBEDC. Il a pionné les flux de travail, géré des données spatiales critiques et développé des cartes précises qui ont amélioré nos opérations techniques et la prise de décision. Sanusi est proactif, hautement qualifié et un professionnel de confiance en analyse géospatiale.",
        },
        {
            id: 5,
            name: "Général de Brigade S.O.G Aremu",
            role: "Commandant",
            department: "42ème Brigade du Génie",
            institution: "Armée Nigériane",
            email: "Disponible sur demande",
            highlight: "A fourni des insights géospatiaux exploitables dans des délais critiques.",
            logoText: "NA",
            content: "Sanusi Abdulfatai Oyewunmi a fourni un support géospatial exceptionnel à nos opérations, livrant des cartes précises, des analyses spatiales et des insights exploitables qui ont amélioré la planification et la connaissance situationnelle. Il est discipliné, fiable et hautement qualifié dans les applications SIG et de télédétection.",
        },
    ],
};

// Insights Section Button Text
export const insightsContent = {
    en: {
        readInsight: "Read insight",
    },
    fr: {
        readInsight: "Lire l'analyse",
    },
};
