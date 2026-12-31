/* ==========================================================================
   HYPERDOC CONFIG — edit your personal, job and media settings here.

   This is the single place to update:
   - profile details, social links and asset paths
   - project repository / live-demo URLs
   - the Sofrecom Maroc IA-28 announcement extract (Target Job branch)
   - the cover letter: French primary version + optional English version
   - the three video URLs and video scripts

   Target opportunity: Sofrecom Maroc (Orange Group) — Stage PFE 2027,
   subject IA-28 "Assistant IA pour les Achats et les Astreintes".

   Tips
   - Leave a project link as "" to hide it; it is never invented for you.
   - For videos, paste any of these into `youtubeUrl`:
       https://www.youtube.com/watch?v=VIDEO_ID
       https://youtu.be/VIDEO_ID
       https://www.youtube.com/embed/VIDEO_ID
     or set `embedUrl` directly for a non-YouTube embed.
   - Paths are relative to index.html so the site works under a GitHub
     repository sub-path (e.g. https://username.github.io/repo/).
   ========================================================================== */
window.HYPERDOC_CONFIG = {
  /* ---------------------------------------------------------------- Profile */
  profile: {
    name: 'Abd Latif NABGHA',
    initials: 'AN',
    title: 'Software Engineering Student | Java Backend Developer | AI Integration Enthusiast',
    school: 'ENSET Mohammedia',
    location: 'Morocco',
    locationFull: 'Mohammedia, Morocco',
    availability: 'Open to PFE 2027 · Java & AI',
    photo: 'public/assets/profile.jpg',        // replace this file with your photo
    cv: 'public/assets/Abdlatif_NABGHA_en.pdf',
    cvFileName: 'Abdlatif_NABGHA_en.pdf',
    email: 'abdelatif.nabgha06@gmail.com',
    phone: '+212 605 425 898',
    github: 'https://github.com/abdlatif-nabgha',
    linkedin: 'https://www.linkedin.com/in/abd-latif-nabgha-254319290/',
    portfolio: '' // optional; add a URL here if you want it displayed in Contact
  },

  /* ---------------------------------------------------------- Project links */
  // Repository and live-demo URLs. Leave a value as "" to hide that button.
  // Only https:// URLs are rendered — nothing is invented automatically.
  projectLinks: {
    banking: { repo: 'https://github.com/Abdlatif-nabgha/banking-App-Microservice', demo: '' },
    book: { repo: 'https://github.com/Abdlatif-nabgha/book-social-network', demo: '' }
  },

  /* ---------------------------------------------------- Video section (3) */
  // Paste a link in `youtubeUrl` — the field accepts YouTube links
  // (watch, youtu.be, shorts, live, embed) OR a Google Drive share link
  // (https://drive.google.com/file/d/FILE_ID/view?usp=sharing, shared as
  // "Anyone with the link — Viewer"). Links play inline inside the page.
  // A direct embed URL (e.g. Vimeo) can also go in `embedUrl`.
  // Until then, an elegant placeholder is shown automatically on the site.
  // The third entry (id: 'hyperdoc') also renders on the home page.
  videos: [
    {
      id: 'video-resume',
      title: 'Video Resume',
      duration: '≤ 1 minute',
      icon: 'user',
      accent: '#5b9cff',
      rgb: '91,156,255',
      description: 'A one-minute introduction: who I am, what I build with Java and Spring AI, and the PFE 2027 internship I am seeking.',
      youtubeUrl: '',   // <-- paste the Video Resume link here
      embedUrl: '',
      placeholderHint: 'The one-minute video resume is being recorded — check back soon.',
      script: `Hello, I'm Abd Latif NABGHA, a final-year Software Engineering and Distributed Computer Systems student at ENSET Mohammedia, and a Java backend developer with a strong interest in AI integration. I'm looking for a PFE 2027 internship where I can combine Java and Spring Boot development with applied AI — such as subject IA-28, "Assistant IA pour les Achats et les Astreintes", at Sofrecom Maroc.

During my internship at SILIAD, I developed modules for CarSys, a multi-tenant B2B SaaS car rental platform already in production, using NestJS, Next.js, React, TypeScript and PostgreSQL.

My top three hard skills are Java backend development with Spring Boot, AI integration with Spring AI and MCP servers, and full-stack development with Angular and PostgreSQL. My top three soft skills are ownership, adaptability and clear communication. I also built a Distributed Digital Banking Platform with an AI assistant, where Spring AI and MCP servers are integrated into a secure microservices platform.

I would be glad to bring this mindset and these skills to Sofrecom Maroc. Thank you for watching.`
    },
    {
      id: 'project-pitch',
      title: 'Project Pitch',
      duration: '≤ 3 minutes',
      icon: 'rocket',
      accent: '#fb7185',
      rgb: '251,113,133',
      description: 'A three-minute pitch of my Distributed Digital Banking Platform & AI Assistant — my main project for the IA-28 subject.',
      youtubeUrl: '',   // <-- paste the Project Pitch link here
      embedUrl: '',
      placeholderHint: 'The three-minute project pitch is being recorded — check back soon.',
      script: `[PROBLEM]
Building a reliable digital banking platform means coordinating many services — customers, accounts, transactions and notifications — without losing consistency when something fails. Tightly coupled systems are difficult to secure, scale and evolve.

[SOLUTION]
To address this, I designed a Distributed Digital Banking Platform with an AI Assistant. The platform is built around seven Spring Boot microservices: Customer, Account, Transaction, Notification, AI Chatbot, API Gateway, and Config and Discovery. I applied Hexagonal Architecture and Domain-Driven Design, with a separate PostgreSQL database per service and Flyway migrations. For consistency across services, I implemented the Saga Pattern with compensating transactions, an @Idempotent AOP annotation based on SHA-256 hashing, and Resilience4j circuit breakers on OpenFeign calls. Services communicate through event-driven messaging with Apache Kafka in KRaft mode. Security is handled with Keycloak, OAuth 2.0, OpenID Connect and JWT. The platform also includes an AI assistant built with Spring AI and Model Context Protocol servers.

[BENEFITS AND IMPACT]
The result is a modular platform where each service owns its data and can evolve independently. The Saga and idempotency mechanisms make multi-step operations safer, circuit breakers contain failures, and event-driven communication keeps services decoupled. The AI assistant adds a natural-language layer on top of banking data and operations through MCP servers. The notification service is compiled to a GraalVM Native Image, and the platform uses Virtual Threads and Caffeine caching for efficiency.

[PROOF AND DEMONSTRATION]
I validated the core logic with JUnit 5 and Mockito, and deployed the platform with Docker and Kubernetes on AWS. The microservices, database migrations, messaging, security and AI assistant are all implemented as part of the project.

[RISKS AND MITIGATION]
Distributed systems introduce real risks. Partial failures are handled with the Saga Pattern, compensating transactions and circuit breakers. Duplicate requests are addressed through idempotency keys and SHA-256 hashing. Security risks are mitigated with Keycloak, OAuth 2.0, OIDC and role-based access. Service boundaries and domain complexity are managed through Hexagonal Architecture and Domain-Driven Design.

[CONCLUSION]
This project reflects how I approach software: reliable services, clear boundaries, secure communication and practical AI integration. I am looking for a PFE 2027 internship where I can apply this mindset to real products — particularly the IA-28 subject at Sofrecom Maroc, an AI assistant for purchasing and on-call processes, where this experience with Spring AI, MCP servers and secure microservices would be directly relevant. Thank you.`
    },
    {
      id: 'hyperdoc',
      title: 'Hyperdoc Presentation',
      duration: '≤ 1 minute',
      icon: 'video',
      accent: '#818cf8',
      rgb: '129,140,248',
      description: 'A one-minute walkthrough of this Hyperdoc and the sections it contains. This video is also embedded on the home page.',
      youtubeUrl: '',   // <-- paste the Hyperdoc Presentation link here
      embedUrl: '',
      placeholderHint: 'The one-minute Hyperdoc walkthrough is being recorded — check back soon.',
      highlights: [
        'About Me', 'Education', 'Technical Skills', 'Professional Experience',
        'Personal Projects', 'Languages', 'Career Goals', 'Target Job',
        'Cover Letter', 'Videos'
      ],
      script: ''
    }
  ],

  /* --------------------------------------------------------- Cover letter */
  // Two complete versions: French (primary, shown first) and English (optional).
  // Edit the subject, greeting, paragraphs and closing of each language below.
  // The rendered letters, the language tabs and both copy buttons use this data.
  coverLetter: {
    primary: 'fr',
    fr: {
      label: 'Français',
      badge: 'Version principale',
      documentTitle: 'Lettre de motivation',
      subject: 'Candidature au stage PFE 2027 — Sujet IA-28 : « Assistant IA pour les Achats et les Astreintes »',
      greeting: 'Madame, Monsieur,',
      paragraphs: [
        "Je vous adresse ma candidature pour le stage PFE 2027 de six mois intitulé « Assistant IA pour les Achats et les Astreintes » (sujet IA-28), basé à Casablanca. Étudiant en dernière année d'ingénierie en logiciel et systèmes informatiques distribués à l'ENSET Mohammedia, je souhaite mettre mes compétences en développement backend Java et en intégration d'IA au service d'un projet concret d'IA appliquée aux processus métier de Sofrecom Maroc.",
        "Le sujet IA-28 m'intéresse particulièrement pour son ancrage dans les processus métier de l'entreprise. Je n'ai pas encore eu l'occasion de travailler sur des systèmes d'achats ou de gestion des astreintes ; en revanche, je comprends les enjeux d'un assistant IA en environnement d'entreprise : s'appuyer sur des données et des outils métier fiables, exposer des services clairs et sécurisés, et s'intégrer à des applications existantes. C'est précisément ce que j'ai exploré à travers mon projet de plateforme bancaire distribuée avec assistant IA.",
        "Ce projet, développé autour de sept microservices Spring Boot, m'a permis de concevoir un assistant IA avec Spring AI et des serveurs Model Context Protocol (MCP), tout en appliquant l'architecture hexagonale et le Domain-Driven Design. J'y ai aussi utilisé PostgreSQL, des API REST, Apache Kafka pour la communication événementielle, Keycloak pour la sécurité, ainsi que Docker et Kubernetes pour le déploiement. J'ai testé la logique métier avec JUnit 5 et Mockito. Cette expérience m'a montré comment relier un modèle d'IA à des services et à des données métier de manière structurée, testable et sécurisée.",
        "Mes stages m'ont par ailleurs apporté une expérience pratique du développement d'applications et de l'intégration d'API. Chez SILIAD (juillet–août 2026, Casablanca), j'ai développé des modules et maintenu des fonctionnalités de CarSys, une plateforme SaaS B2B de location de voitures en production, avec NestJS, Next.js, React, TypeScript et PostgreSQL ; j'y ai notamment mis en place des feature flags, la génération de contrats PDF avec QR codes et l'automatisation CRON de la facturation, des relances et des suspensions d'abonnement. Chez Tasmim Web (juillet–septembre 2025, Casablanca), j'ai développé une application de gestion hôtelière avec React, Redux Toolkit, Node.js et Express.js, et mis en place son déploiement avec Docker et Kubernetes. Mon projet Book Social Network complète ce parcours avec du développement full-stack Java et Angular, du DDD, l'authentification JWT, PostgreSQL, Terraform, AWS et un pipeline CI/CD Docker et Kubernetes.",
        "Rigoureux, autonome et attaché à la qualité logicielle, je suis motivé par l'idée de contribuer à un assistant IA utile aux équipes de Sofrecom Maroc, d'apprendre leur contexte métier et de grandir aux côtés d'ingénieurs expérimentés. Je serais heureux d'échanger avec vous pour préciser ma motivation et la manière dont mes compétences Java, Spring AI, MCP et Angular peuvent servir le sujet IA-28. Je vous remercie de votre attention."
      ],
      closing: 'Cordialement,',
      signature: 'Abd Latif NABGHA',
      contactLine: 'abdelatif.nabgha06@gmail.com · +212 605 425 898 · github.com/abdlatif-nabgha',
      copyLabel: 'Copier la lettre (FR)',
      copiedLabel: 'Copié !',
      toast: 'Lettre de motivation copiée dans le presse-papiers'
    },
    en: {
      label: 'English',
      badge: 'Optional version',
      documentTitle: 'Cover letter',
      subject: 'Application for the PFE 2027 Internship — Subject IA-28: « Assistant IA pour les Achats et les Astreintes » (AI Assistant for Purchasing and On-Call Duty)',
      greeting: 'Dear Sofrecom Maroc Hiring Team,',
      paragraphs: [
        "I am applying for the six-month PFE 2027 internship « Assistant IA pour les Achats et les Astreintes » (subject IA-28), based in Casablanca. As a final-year Software Engineering and Distributed Computer Systems student at ENSET Mohammedia, I want to apply my Java backend development and AI integration skills to a concrete project focused on AI for enterprise business processes at Sofrecom Maroc.",
        "Subject IA-28 interests me because it is grounded in the company's business processes. I have not yet worked on purchasing or on-call management systems; however, I understand what an enterprise AI assistant requires: dependable business data and tools, clear and secure services, and integration with existing applications. That is exactly what I explored in my Distributed Digital Banking Platform & AI Assistant project.",
        "Built around seven Spring Boot microservices, this project let me design an AI assistant with Spring AI and Model Context Protocol (MCP) servers while applying Hexagonal Architecture and Domain-Driven Design. I also used PostgreSQL, REST APIs, Apache Kafka for event-driven communication, Keycloak for security, and Docker and Kubernetes for deployment, and I tested the business logic with JUnit 5 and Mockito. It showed me how to connect AI models to business services and data in a structured, testable and secure way.",
        "My internships gave me hands-on experience in application development and API integration. At SILIAD (July–August 2026, Casablanca), I developed modules and maintained existing features for CarSys, a production multi-tenant B2B SaaS car rental platform, using NestJS, Next.js, React, TypeScript and PostgreSQL; I implemented feature flags, PDF contract generation with QR codes and CRON automation for recurring billing, reminders and subscription suspensions. At Tasmim Web (July–September 2025, Casablanca), I developed a hotel management application with React, Redux Toolkit, Node.js and Express.js and set up its deployment with Docker and Kubernetes. My Book Social Network project adds full-stack Java and Angular development, DDD, JWT authentication, PostgreSQL, Terraform, AWS and a Docker/Kubernetes CI/CD pipeline.",
        "I am rigorous, autonomous and committed to software quality. I am motivated by the idea of contributing to a useful AI assistant for Sofrecom Maroc's teams, learning their business context and growing alongside experienced engineers. I would welcome the opportunity to discuss how my Java, Spring AI, MCP and Angular skills can serve subject IA-28. Thank you for your time and consideration."
      ],
      closing: 'Sincerely,',
      signature: 'Abd Latif NABGHA',
      contactLine: 'abdelatif.nabgha06@gmail.com · +212 605 425 898 · github.com/abdlatif-nabgha',
      copyLabel: 'Copy Cover Letter (EN)',
      copiedLabel: 'Copied!',
      toast: 'English cover letter copied to clipboard'
    }
  },

  /* ------------------------------------------- Sofrecom Maroc IA-28 target */
  // Only the details explicitly provided in the available announcement are
  // listed here. Do not add invented specifications, architecture or tasks.
  // `url` is the original job posting — it is shown as a button in Target Job.
  // `raw` is the short extract shown inside "Read the available announcement".
  jobAnnouncement: {
    url: 'https://www.linkedin.com/jobs/view/4500023340/',
    raw: `Sofrecom Maroc (Orange Group) — Stage PFE 2027
Subject code: IA-28
Official subject title: Assistant IA pour les Achats et les Astreintes
Location: Casablanca, Morocco
Duration: 6 months
Starting period: January–February 2027
Work arrangement: Hybrid

Technologies explicitly mentioned:
- Java
- Spring AI
- Angular

Original posting:
https://www.linkedin.com/jobs/view/4500023340/`
  }
};
