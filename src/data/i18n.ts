import { IMAGES } from './riioData';
import { ExpertiseSlug, Language, PageRoute, ProjectKey } from '../types';

export interface LocalizedExpertise {
  id: ExpertiseSlug;
  index: string;
  kicker: string;
  shortTitle: string;
  fullTitle: string;
  shortDesc: string;
  longDesc: string;
  applications: string[];
  image: string;
  imageAlt: string;
  imageOnLeft: boolean;
}

export interface LocalizedProject {
  key: ProjectKey;
  index: string;
  filterCategory: 'industriel' | 'equipement';
  homeTag: string;
  portfolioTag: string;
  detailCategory: string;
  shortLocation: string;
  fullLocation: string;
  homeTitle: string;
  portfolioTitle: string;
  detailTitle: string;
  switchLabel: string;
  shortDesc: string;
  portfolioDesc: string;
  detailText: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  relatedKey: ProjectKey;
  relatedTitle: string;
  schematicLabels: string[];
  schematicAriaLabel: string;
}

export interface TranslationContent {
  metaDescription: string;
  pageTitles: Record<PageRoute, string>;
  nav: {
    items: { route: PageRoute; label: string }[];
    cta: string;
    openMenu: string;
    closeMenu: string;
    homeAriaLabel: string;
    mainNavAria: string;
    mobileNavAria: string;
    languageLabel: string;
  };
  footer: {
    description: string;
    locationFull: string;
    locationShort: string;
    navHeading: string;
    expertisesHeading: string;
    contactHeading: string;
    languageHeading: string;
    copyright: string;
    backToTop: string;
  };
  home: {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    heroRefLabel: string;
    heroDisciplinesLabel: string;
    heroDisciplinesValue: string;
    heroMethodLabel: string;
    heroMethodValue: string;
    heroImageAlt: string;
    heroImageFallback: string;
    introKicker: string;
    introTitle: string;
    introText: string;
    introPillars: { num: string; title: string }[];
    expertisesKicker: string;
    expertisesTitle: string;
    expertisesAllLink: string;
    expertiseCardAction: string;
    projectsKicker: string;
    projectsTitle: string;
    projectsAllLink: string;
    projectCaption: string;
    projectAction: string;
    bimKicker: string;
    bimTitle: string;
    bimText: string;
    bimPillars: { num: string; label: string }[];
    bimImageAlt: string;
    bimImageFallback: string;
    processKicker: string;
    processTitle: string;
    processSteps: { index: string; title: string; desc: string }[];
    finalCtaKicker: string;
    finalCtaTitle: string;
    finalCtaText: string;
    finalCtaButton: string;
  };
  about: {
    kicker: string;
    title: string;
    subtitle: string;
    studioImageAlt: string;
    studioImageFallback: string;
    presentationKicker: string;
    presentationTitle: string;
    presentationText: string;
    visionKicker: string;
    visionTitle: string;
    visionText: string;
    approachKicker: string;
    approachTitle: string;
    approachSteps: { index: string; title: string; desc: string }[];
    valuesKicker: string;
    valuesTitle: string;
    valuesList: { index: string; title: string; desc: string }[];
    ctaTitle: string;
    ctaText: string;
    ctaExpertises: string;
    ctaContact: string;
  };
  expertisesPage: {
    kicker: string;
    title: string;
    applicationsHeading: string;
    ctaButton: string;
    items: LocalizedExpertise[];
  };
  projectsPage: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAriaLabel: string;
    filters: { id: 'all' | 'industriel' | 'equipement'; label: string }[];
    caption: string;
    actionButton: string;
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
  };
  projectDetailPage: {
    backToProjects: string;
    caption: string;
    overviewKicker: string;
    overviewTitle: string;
    highlightsTitle: string;
    schematicKicker: string;
    schematicTitle: string;
    methodNoteTitle: string;
    methodNoteText: string;
    relatedKicker: string;
    relatedButton: string;
    consultButton: string;
  };
  contactPage: {
    kicker: string;
    title: string;
    subtitle: string;
    officialTitle: string;
    phonesLabel: string;
    emailLabel: string;
    locationLabel: string;
    locationValue: string;
    websiteLabel: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      nameError: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailError: string;
      phoneLabel: string;
      phonePlaceholder: string;
      phoneError: string;
      typeLabel: string;
      typeError: string;
      messageLabel: string;
      messagePlaceholder: string;
      messageError: string;
    };
    projectTypes: { value: string; label: string }[];
    submitErrorBanner: string;
    successTitlePrefix: string;
    successBodyPrefix: string;
    successBodyMiddle: string;
    openMailButton: string;
    newRequestButton: string;
    submitButton: string;
    mailSubjectPrefix: string;
    mailLabels: {
      name: string;
      company: string;
      companyEmpty: string;
      email: string;
      phone: string;
      domain: string;
      message: string;
    };
  };
  motto: string;
  mottoPlain: string;
  projects: Record<ProjectKey, LocalizedProject>;
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  fr: {
    metaDescription:
      "RIIO ENGINEERING est un bureau d'études techniques (BET) basé à Bordj El Bahri, Alger, spécialisé en bâtiment, génie civil, structures et conception BIM.",
    pageTitles: {
      accueil: "Accueil — RIIO ENGINEERING | Bureau d'Études Techniques",
      'a-propos': "À propos — RIIO ENGINEERING | Bureau d'Études Techniques",
      expertises: "Nos expertises — RIIO ENGINEERING | Bureau d'Études Techniques",
      projets: "Nos projets — RIIO ENGINEERING | Bureau d'Études Techniques",
      'detail-projet': "Détail du projet — RIIO ENGINEERING | Bureau d'Études Techniques",
      contact: "Contact — RIIO ENGINEERING | Bureau d'Études Techniques",
    },
    nav: {
      items: [
        { route: 'accueil', label: 'Accueil' },
        { route: 'a-propos', label: 'À propos' },
        { route: 'expertises', label: 'Nos expertises' },
        { route: 'projets', label: 'Nos projets' },
        { route: 'contact', label: 'Contact' },
      ],
      cta: 'Demander un devis',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      homeAriaLabel: 'RIIO ENGINEERING — Accueil',
      mainNavAria: 'Navigation principale',
      mobileNavAria: 'Navigation mobile',
      languageLabel: 'Langue',
    },
    footer: {
      description:
        "Bureau d'études techniques spécialisé dans le bâtiment et les travaux publics. Ensemble, nous construisons un monde meilleur.",
      locationFull: 'Bordj El Bahri, Alger, Algérie',
      locationShort: 'Bordj El Bahri, Alger',
      navHeading: 'Navigation',
      expertisesHeading: 'Expertises',
      contactHeading: 'Coordonnées',
      languageHeading: 'Langue',
      copyright: '© 2026 RIIO ENGINEERING. Tous droits réservés.',
      backToTop: 'Haut de page',
    },
    home: {
      heroKicker: "BUREAU D'ÉTUDES TECHNIQUES · BORDJ EL BAHRI, ALGER",
      heroTitle: 'Donner forme à vos projets. Avec précision.',
      heroSubtitle:
        "RIIO ENGINEERING accompagne vos projets de construction à travers des études techniques performantes, une expertise multidisciplinaire et une approche orientée vers l'innovation.",
      heroCtaPrimary: 'Découvrir nos expertises',
      heroCtaSecondary: 'Nos réalisations',
      heroRefLabel: 'REF. BET — DZ 2020',
      heroDisciplinesLabel: 'DISCIPLINES',
      heroDisciplinesValue: 'Bâtiment & TP',
      heroMethodLabel: 'MÉTHODOLOGIE',
      heroMethodValue: 'Approche BIM',
      heroImageAlt: 'Structure architecturale et charpente métallique moderne',
      heroImageFallback: 'Structure architecturale RIIO ENGINEERING',
      introKicker: "01 / BUREAU D'ÉTUDES TECHNIQUES",
      introTitle: "L'ingénierie au service de vos ambitions.",
      introText:
        "RIIO ENGINEERING est un bureau d'études techniques spécialisé dans le bâtiment et les travaux publics. Notre équipe accompagne les maîtres d'ouvrage dans la conception et le développement de projets de construction, en associant expertise technique, réflexion architecturale et optimisation fonctionnelle.",
      introPillars: [
        { num: '01', title: 'Précision technique' },
        { num: '02', title: 'Approche multidisciplinaire' },
        { num: '03', title: 'Innovation et performance' },
      ],
      expertisesKicker: '02 / NOS EXPERTISES',
      expertisesTitle: 'Des compétences techniques au cœur de chaque projet.',
      expertisesAllLink: 'Toutes nos expertises',
      expertiseCardAction: "Découvrir l'expertise",
      projectsKicker: '03 / RÉALISATIONS DOCUMENTÉES',
      projectsTitle: 'Nos projets, notre savoir-faire.',
      projectsAllLink: 'Voir le portfolio',
      projectCaption: 'Visuel architectural conceptuel',
      projectAction: 'Voir le projet',
      bimKicker: '04 / MÉTHODOLOGIE BIM',
      bimTitle: 'Une conception intelligente. Une meilleure maîtrise du projet.',
      bimText:
        "Grâce à la conception BIM, RIIO ENGINEERING met l'accent sur la précision des plans, la coordination entre les différents corps d'état, la fiabilité des quantitatifs et l'optimisation des ressources.",
      bimPillars: [
        { num: '01', label: 'Précision des plans' },
        { num: '02', label: 'Coordination multidisciplinaire' },
        { num: '03', label: 'Quantitatifs fiables' },
        { num: '04', label: 'Optimisation des matériaux' },
      ],
      bimImageAlt: 'Plans techniques, maquettes structurelles et conception BIM',
      bimImageFallback: 'Conception BIM & Maquettes Structurelles',
      processKicker: "05 / MÉTHODE D'ACCOMPAGNEMENT",
      processTitle: "De l'idée à la réalisation.",
      processSteps: [
        {
          index: '01',
          title: 'Analyse du besoin',
          desc: "Compréhension des objectifs fonctionnels, des contraintes du site et du programme du maître d'ouvrage.",
        },
        {
          index: '02',
          title: 'Études et conception',
          desc: 'Élaboration des notes de calcul, dimensionnement structurel et plans techniques détaillés.',
        },
        {
          index: '03',
          title: 'Coordination technique',
          desc: "Mise en cohérence de l'architecture, des structures et des corps d'état techniques.",
        },
        {
          index: '04',
          title: 'Accompagnement du projet',
          desc: "Suivi technique et appui continu pour garantir la conformité et la maîtrise de l'ouvrage.",
        },
      ],
      finalCtaKicker: 'CONTACT DIRECT',
      finalCtaTitle: 'Vous avez un projet en préparation ?',
      finalCtaText:
        'Échangeons sur vos besoins et identifions les solutions techniques adaptées à votre projet.',
      finalCtaButton: 'Parlons de votre projet',
    },
    about: {
      kicker: 'À PROPOS · FONDÉ EN 2020',
      title: 'Une expertise technique au service de vos projets.',
      subtitle: "Bureau d'Études Techniques (BET) basé à Bordj El Bahri, Alger, Algérie.",
      studioImageAlt: "Espace de travail d'ingénierie et d'études architecturales RIIO ENGINEERING",
      studioImageFallback: "Bureau d'Études Techniques RIIO ENGINEERING",
      presentationKicker: '01 / IDENTITÉ',
      presentationTitle: 'Notre Présentation',
      presentationText:
        "RIIO ENGINEERING est un bureau d'études techniques basé à Bordj El Bahri, Alger. Spécialisé dans le domaine du bâtiment et des travaux publics, notre bureau réunit des compétences en ingénierie et en architecture pour accompagner des projets de construction de différentes envergures.",
      visionKicker: '02 / ORIENTATION',
      visionTitle: 'Notre Vision',
      visionText:
        'Contribuer au développement de projets de construction durables, fonctionnels et techniquement maîtrisés.',
      approachKicker: '03 / MÉTHODOLOGIE',
      approachTitle: 'Notre Approche',
      approachSteps: [
        {
          index: '01',
          title: 'Analyse des besoins',
          desc: 'Recueil des exigences techniques, fonctionnelles et réglementaires du projet.',
        },
        {
          index: '02',
          title: 'Études techniques',
          desc: 'Calculs de structures, modélisation et production des dossiers techniques.',
        },
        {
          index: '03',
          title: 'Réflexion architecturale',
          desc: 'Intégration harmonieuse des contraintes structurelles et de la qualité spatiale.',
        },
        {
          index: '04',
          title: 'Coordination des disciplines',
          desc: 'Alignement continu entre gros œuvre, charpente et lots techniques.',
        },
        {
          index: '05',
          title: 'Solutions optimisées',
          desc: "Recherche d'efficience constructive et de maîtrise des matériaux.",
        },
      ],
      valuesKicker: '04 / ENGAGEMENTS',
      valuesTitle: 'Nos Valeurs',
      valuesList: [
        {
          index: '01',
          title: 'Responsabilité',
          desc: 'Engagement rigoureux sur la qualité et la fiabilité de chaque étude livrée.',
        },
        {
          index: '02',
          title: 'Réactivité',
          desc: 'Disponibilité et suivi attentif tout au long du développement du projet.',
        },
        {
          index: '03',
          title: 'Professionnalisme',
          desc: "Méthode structurée et respect strict des standards d'ingénierie.",
        },
        {
          index: '04',
          title: 'Innovation',
          desc: 'Intégration des outils numériques et de la démarche BIM dans la conception.',
        },
        {
          index: '05',
          title: 'Précision',
          desc: 'Attention portée au détail technique, aux plans et aux quantitatifs.',
        },
      ],
      ctaTitle: "Vous souhaitez échanger avec notre bureau d'études ?",
      ctaText: "Découvrez nos domaines d'intervention ou contactez-nous directement.",
      ctaExpertises: 'Nos expertises',
      ctaContact: 'Nous contacter',
    },
    expertisesPage: {
      kicker: 'NOS EXPERTISES',
      title: 'Des solutions techniques pour chaque dimension de votre projet.',
      applicationsHeading: 'Applications typiques',
      ctaButton: 'Discuter de votre projet',
      items: [
        {
          id: 'beton-arme',
          index: '01',
          kicker: '01 / STRUCTURE',
          shortTitle: 'Béton Armé',
          fullTitle: 'Études en Béton Armé',
          shortDesc: 'Études et conception des structures en béton armé.',
          longDesc:
            "RIIO ENGINEERING réalise les études et la conception des structures en béton armé pour les bâtiments et ouvrages techniques. Notre approche vise la stabilité structurelle, la clarté des plans d'exécution et l'optimisation des ratios de ferraillage et de béton.",
          applications: [
            "Bâtiments d'habitation et équipements publics",
            'Établissements scolaires et petite enfance',
            'Fondations, dallages et infrastructures',
            'Plans de coffrage et de ferraillage',
          ],
          image: IMAGES.expertiseConcrete,
          imageAlt: 'Structure architecturale en béton armé',
          imageOnLeft: true,
        },
        {
          id: 'charpente-metallique',
          index: '02',
          kicker: '02 / STRUCTURE',
          shortTitle: 'Charpente Métallique',
          fullTitle: 'Charpente Métallique',
          shortDesc: 'Études et conception de structures métalliques.',
          longDesc:
            "Conception et dimensionnement de structures métalliques adaptées aux portées importantes et aux usages industriels ou commerciaux. Nous étudions la géométrie des portiques, les assemblages et l'intégration des mezzanines techniques.",
          applications: [
            'Hangars industriels et ateliers techniques',
            'Entrepôts logistiques et mezzanines de stockage',
            'Bâtiments commerciaux à grande portée',
            "Plans d'ensemble et détails d'assemblage",
          ],
          image: IMAGES.expertiseSteel,
          imageAlt: 'Structure industrielle en charpente métallique',
          imageOnLeft: false,
        },
        {
          id: 'geotechnique',
          index: '03',
          kicker: '03 / SOL & FONDATIONS',
          shortTitle: 'Géotechnique',
          fullTitle: 'Géotechnique',
          shortDesc: 'Études techniques liées aux caractéristiques du sol.',
          longDesc:
            "Études techniques liées aux caractéristiques du sol et à l'interaction sol-structure. L'analyse des données géotechniques permet d'adapter le système de fondations aux contraintes réelles du terrain d'implantation.",
          applications: [
            'Interprétation des caractéristiques du sol',
            'Orientation des choix de fondations',
            'Ouvrages de soutènement et terrassements',
            'Adaptation structurelle au site',
          ],
          image: IMAGES.expertiseGeotech,
          imageAlt: 'Travaux de fondation et étude géotechnique de sol',
          imageOnLeft: true,
        },
        {
          id: 'expertise-technique',
          index: '04',
          kicker: '04 / DIAGNOSTIC & ANALYSE',
          shortTitle: 'Expertise Technique',
          fullTitle: 'Expertise Technique',
          shortDesc: 'Analyses et expertises techniques des ouvrages.',
          longDesc:
            'Analyses et expertises techniques des ouvrages existants ou en cours de développement. Nous intervenons pour évaluer le comportement structurel, identifier les contraintes techniques et formuler des recommandations pragmatiques.',
          applications: [
            "Analyse technique d'ouvrages existants",
            'Vérification de cohérence structurelle',
            'Appui à la décision pour la réhabilitation',
            "Rapports d'évaluation technique",
          ],
          image: IMAGES.bimEngineering,
          imageAlt: 'Analyse technique et vérification de plans structurels',
          imageOnLeft: false,
        },
        {
          id: 'corps-etat-techniques',
          index: '05',
          kicker: '05 / COORDINATION',
          shortTitle: "Corps d'État Techniques",
          fullTitle: "Corps d'État Techniques",
          shortDesc: 'Études et coordination des différents lots techniques.',
          longDesc:
            "Études et coordination des différents lots techniques afin d'assurer la compatibilité entre l'architecture, la structure porteuse et les réseaux du bâtiment. Une coordination rigoureuse limite les interférences en phase chantier.",
          applications: [
            'Synthèse et coordination des lots techniques',
            'Intégration des réseaux dans la structure',
            'Cohérence des réservations et passages',
            'Coordination BIM multidisciplinaire',
          ],
          image: IMAGES.heroArchitecture,
          imageAlt: "Coordination des corps d'état techniques dans un bâtiment moderne",
          imageOnLeft: true,
        },
        {
          id: 'consulting',
          index: '06',
          kicker: '06 / ACCOMPAGNEMENT',
          shortTitle: 'Consulting',
          fullTitle: 'Consulting',
          shortDesc: 'Conseil et accompagnement technique des projets.',
          longDesc:
            "Conseil et accompagnement technique des projets auprès des maîtres d'ouvrage publics et privés. Nous apportons un regard d'ingénierie indépendant pour sécuriser les choix constructifs dès l'amont.",
          applications: [
            "Assistance technique à la maîtrise d'ouvrage",
            'Analyse comparative de variantes structurelles',
            'Optimisation fonctionnelle des programmes',
            "Revue technique des dossiers d'études",
          ],
          image: IMAGES.aboutStudio,
          imageAlt: "Réunion de conseil et d'accompagnement technique",
          imageOnLeft: false,
        },
      ],
    },
    projectsPage: {
      kicker: "PORTFOLIO D'INGÉNIERIE",
      title: 'Des études concrètes. Des solutions maîtrisées.',
      subtitle:
        'Sélection de projets documentés étudiés par RIIO ENGINEERING. Les visuels présentés illustrent la typologie architecturale et structurelle de chaque ouvrage.',
      filterAriaLabel: 'Filtrer les projets par catégorie',
      filters: [
        { id: 'all', label: 'Tous les projets (2)' },
        { id: 'industriel', label: 'Industriel · Charpente Métallique (1)' },
        { id: 'equipement', label: 'Équipement · Béton Armé R+1 (1)' },
      ],
      caption: 'Visuel architectural conceptuel',
      actionButton: 'Voir le détail du projet',
      ctaTitle: 'Un projet industriel ou tertiaire à étudier ?',
      ctaText: 'Présentez-nous votre programme pour recevoir une orientation technique adaptée.',
      ctaButton: 'Demander un devis',
    },
    projectDetailPage: {
      backToProjects: 'Retour aux projets',
      caption: "Visuel architectural conceptuel — illustration de la typologie d'ouvrage",
      overviewKicker: '01 / PRÉSENTATION DU PROJET',
      overviewTitle: 'Description technique',
      highlightsTitle: 'CARACTÉRISTIQUES DOCUMENTÉES',
      schematicKicker: '02 / SCHÉMA STRUCTUREL CONCEPTUEL',
      schematicTitle: 'Principe constructif et organisation spatiale',
      methodNoteTitle: 'NOTE MÉTHODOLOGIQUE',
      methodNoteText:
        "Schéma de principe illustrant la configuration structurelle documentée du projet. Les plans d'exécution complets sont produits sous environnement BIM.",
      relatedKicker: 'AUTRE RÉALISATION DOCUMENTÉE',
      relatedButton: 'Consulter ce projet',
      consultButton: 'Demander une consultation',
    },
    contactPage: {
      kicker: "CONTACT & DEMANDE D'ÉTUDE",
      title: 'Parlons de votre prochain projet.',
      subtitle:
        "Vous recherchez un bureau d'études pour vous accompagner dans votre projet ? Contactez notre équipe pour échanger sur vos besoins.",
      officialTitle: 'COORDONNÉES OFFICIELLES',
      phonesLabel: 'Téléphones',
      emailLabel: 'Adresse e-mail',
      locationLabel: 'Localisation',
      locationValue: 'Bordj El Bahri, Alger, Algérie',
      websiteLabel: 'SITE OFFICIEL',
      formTitle: 'Formulaire de demande',
      formSubtitle:
        'Renseignez les éléments ci-dessous pour préparer votre prise de contact technique.',
      fields: {
        nameLabel: 'Nom et prénom *',
        namePlaceholder: 'Votre nom complet',
        nameError: 'Veuillez indiquer votre nom et prénom.',
        companyLabel: 'Entreprise',
        companyPlaceholder: 'Nom de votre organisme ou société',
        emailLabel: 'Adresse e-mail *',
        emailPlaceholder: 'nom@exemple.dz',
        emailError: 'Veuillez saisir une adresse e-mail valide.',
        phoneLabel: 'Numéro de téléphone *',
        phonePlaceholder: '+213 ...',
        phoneError: 'Veuillez saisir un numéro de téléphone.',
        typeLabel: 'Type de projet *',
        typeError: 'Veuillez sélectionner un type de projet.',
        messageLabel: 'Votre message *',
        messagePlaceholder:
          "Décrivez brièvement la nature de votre projet, sa localisation et vos besoins d'études...",
        messageError: 'Veuillez décrire votre demande.',
      },
      projectTypes: [
        { value: '', label: "Sélectionnez un domaine d'étude" },
        { value: 'beton-arme', label: 'Béton armé' },
        { value: 'charpente-metallique', label: 'Charpente métallique' },
        { value: 'geotechnique', label: 'Géotechnique' },
        { value: 'expertise-technique', label: 'Expertise technique' },
        { value: 'corps-etat-techniques', label: "Corps d'état techniques" },
        { value: 'consulting', label: 'Consulting' },
        { value: 'autre', label: 'Autre' },
      ],
      submitErrorBanner: "Veuillez vérifier les champs obligatoires marqués d'un astérisque.",
      successTitlePrefix: 'Demande enregistrée',
      successBodyPrefix: 'Votre dossier de prise de contact pour',
      successBodyMiddle:
        'est prêt. Vous pouvez le transmettre directement par e-mail ou nous appeler au',
      openMailButton: 'Ouvrir dans la messagerie',
      newRequestButton: 'Nouvelle demande',
      submitButton: 'Envoyer ma demande',
      mailSubjectPrefix: "Demande d'étude",
      mailLabels: {
        name: 'Nom',
        company: 'Entreprise',
        companyEmpty: 'Non précisée',
        email: 'E-mail',
        phone: 'Téléphone',
        domain: 'Domaine',
        message: 'Message',
      },
    },
    motto: '« Ensemble, nous construisons un monde meilleur. »',
    mottoPlain: 'Ensemble, nous construisons un monde meilleur.',
    projects: {
      hangar: {
        key: 'hangar',
        index: '01',
        filterCategory: 'industriel',
        homeTag: 'PROJET 01 · CHARPENTE MÉTALLIQUE',
        portfolioTag: 'PROJET INDUSTRIEL · CHARPENTE MÉTALLIQUE',
        detailCategory: 'CHARPENTE MÉTALLIQUE · PROJET INDUSTRIEL',
        shortLocation: 'CONSTANTINE',
        fullLocation: 'Constantine, Algérie',
        homeTitle: 'Hangar Industriel — Constantine',
        portfolioTitle: 'Hangar en Charpente Métallique — Constantine',
        detailTitle: 'Hangar Industriel — Constantine',
        switchLabel: '01 · Hangar Industriel — Constantine',
        shortDesc:
          "Étude d'un hangar en charpente métallique destiné à l'entretien et à la maintenance de véhicules, intégrant plusieurs espaces fonctionnels et une mezzanine de stockage.",
        portfolioDesc:
          "Étude d'un hangar en charpente métallique destiné à l'entretien et à la maintenance de véhicules, intégrant un atelier mécanique, une zone de tôlerie, une zone de lavage, une mezzanine de stockage et un parking extérieur de plus de 20 places.",
        detailText:
          "La conception structurelle s'articule autour d'une ossature en charpente métallique optimisée pour dégager des zones d'intervention mécanique libres d'obstacles, tout en intégrant une mezzanine dédiée au stockage et des accès extérieurs organisés.",
        highlights: [
          'Atelier mécanique',
          'Zone de tôlerie',
          'Zone de lavage',
          'Mezzanine de stockage',
          'Parking extérieur de plus de 20 places',
        ],
        image: IMAGES.projectHangar,
        imageAlt:
          "Visualisation architecturale conceptuelle d'un hangar industriel en charpente métallique à Constantine",
        relatedKey: 'creche',
        relatedTitle: 'Crèche R+1 — Rahmania, Alger',
        schematicLabels: ['ATELIER MÉCANIQUE & TÔLERIE', 'MEZZANINE DE STOCKAGE'],
        schematicAriaLabel: 'Schéma conceptuel de portique métallique avec mezzanine',
      },
      creche: {
        key: 'creche',
        index: '02',
        filterCategory: 'equipement',
        homeTag: 'PROJET 02 · BÂTIMENT R+1',
        portfolioTag: 'ÉQUIPEMENT · CONFIGURATION R+1',
        detailCategory: 'BÂTIMENT · ÉQUIPEMENT PETITE ENFANCE',
        shortLocation: 'RAHMANIA, ALGER',
        fullLocation: 'Rahmania, Alger, Algérie',
        homeTitle: 'Crèche — Rahmania, Alger',
        portfolioTitle: "Étude d'une Crèche R+1 — Rahmania, Alger",
        detailTitle: 'Crèche — Rahmania, Alger',
        switchLabel: '02 · Crèche R+1 — Rahmania, Alger',
        shortDesc:
          "Étude d'un établissement destiné à l'accueil de la petite enfance, conçu sur deux niveaux.",
        portfolioDesc:
          "Étude d'un établissement destiné à l'accueil de la petite enfance conçu sur deux niveaux (R+1), pour une surface annoncée de 515 m² et une capacité de plus de 200 enfants. Projet présenté comme approuvé et validé par le CTC.",
        detailText:
          "Le projet développe une organisation fonctionnelle sur deux niveaux (R+1) adaptée à l'accueil collectif de la petite enfance, avec une validation technique présentée comme approuvée par le CTC.",
        highlights: [
          'Configuration R+1',
          'Surface annoncée : 515 m²',
          'Capacité annoncée : plus de 200 enfants',
          'Approuvé et validé par le CTC',
        ],
        image: IMAGES.projectCreche,
        imageAlt: "Visualisation architecturale conceptuelle d'une crèche R+1 à Rahmania, Alger",
        relatedKey: 'hangar',
        relatedTitle: 'Hangar Industriel — Constantine',
        schematicLabels: ['RDC — ACCUEIL PETITE ENFANCE', 'ÉTAGE R+1 · SURFACE TOTALE 515 M²'],
        schematicAriaLabel: "Schéma conceptuel d'élévation R+1",
      },
    },
  },
  ar: {
    metaDescription:
      'RIIO ENGINEERING مكتب دراسات تقنية مقره برج البحري، الجزائر العاصمة، متخصص في البناء والهندسة المدنية والهياكل والتصميم بنظام BIM.',
    pageTitles: {
      accueil: 'الرئيسية — RIIO ENGINEERING | مكتب الدراسات التقنية',
      'a-propos': 'من نحن — RIIO ENGINEERING | مكتب الدراسات التقنية',
      expertises: 'مجالات خبرتنا — RIIO ENGINEERING | مكتب الدراسات التقنية',
      projets: 'مشاريعنا — RIIO ENGINEERING | مكتب الدراسات التقنية',
      'detail-projet': 'تفاصيل المشروع — RIIO ENGINEERING | مكتب الدراسات التقنية',
      contact: 'اتصل بنا — RIIO ENGINEERING | مكتب الدراسات التقنية',
    },
    nav: {
      items: [
        { route: 'accueil', label: 'الرئيسية' },
        { route: 'a-propos', label: 'من نحن' },
        { route: 'expertises', label: 'مجالات خبرتنا' },
        { route: 'projets', label: 'مشاريعنا' },
        { route: 'contact', label: 'اتصل بنا' },
      ],
      cta: 'طلب عرض سعر',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      homeAriaLabel: 'RIIO ENGINEERING — الرئيسية',
      mainNavAria: 'التنقل الرئيسي',
      mobileNavAria: 'التنقل عبر الهاتف',
      languageLabel: 'اللغة',
    },
    footer: {
      description:
        'مكتب دراسات تقنية متخصص في البناء والأشغال العمومية. معاً، نبني عالماً أفضل.',
      locationFull: 'برج البحري، الجزائر العاصمة، الجزائر',
      locationShort: 'برج البحري، الجزائر العاصمة',
      navHeading: 'التصفح',
      expertisesHeading: 'الخبرات',
      contactHeading: 'بيانات الاتصال',
      languageHeading: 'اللغة',
      copyright: '© 2026 RIIO ENGINEERING. جميع الحقوق محفوظة.',
      backToTop: 'العودة إلى الأعلى',
    },
    home: {
      heroKicker: 'مكتب دراسات تقنية · برج البحري، الجزائر العاصمة',
      heroTitle: 'تشكيل مشاريعكم. بدقة هندسية.',
      heroSubtitle:
        'ترافق RIIO ENGINEERING مشاريع البناء الخاصة بكم عبر دراسات تقنية عالية الأداء، وخبرة متعددة التخصصات، ونهج موجه نحو الابتكار.',
      heroCtaPrimary: 'اكتشف مجالات خبرتنا',
      heroCtaSecondary: 'إنجازاتنا',
      heroRefLabel: 'المرجع BET — الجزائر 2020',
      heroDisciplinesLabel: 'التخصصات',
      heroDisciplinesValue: 'البناء والأشغال العمومية',
      heroMethodLabel: 'المنهجية',
      heroMethodValue: 'مقاربة BIM',
      heroImageAlt: 'هيكل معماري وإنشاءات معدنية حديثة',
      heroImageFallback: 'الهندسة المعمارية RIIO ENGINEERING',
      introKicker: '01 / مكتب الدراسات التقنية',
      introTitle: 'الهندسة في خدمة طموحاتكم.',
      introText:
        'RIIO ENGINEERING هو مكتب دراسات تقنية متخصص في مجال البناء والأشغال العمومية. يرافق فريقنا أصحاب المشاريع في تصميم وتطوير مشاريع البناء، من خلال الجمع بين الخبرة التقنية، الرؤية المعمارية، والتحسين الوظيفي.',
      introPillars: [
        { num: '01', title: 'الدقة التقنية' },
        { num: '02', title: 'مقاربة متعددة التخصصات' },
        { num: '03', title: 'الابتكار والأداء' },
      ],
      expertisesKicker: '02 / مجالات خبرتنا',
      expertisesTitle: 'كفاءات تقنية في صميم كل مشروع.',
      expertisesAllLink: 'جميع مجالات الخبرة',
      expertiseCardAction: 'اكتشف التخصص',
      projectsKicker: '03 / إنجازات موثقة',
      projectsTitle: 'مشاريعنا، خبرتنا العملية.',
      projectsAllLink: 'عرض سجل المشاريع',
      projectCaption: 'تصور معماري مفاهيمي',
      projectAction: 'عرض المشروع',
      bimKicker: '04 / منهجية BIM',
      bimTitle: 'تصميم ذكي. تحكم أفضل في المشروع.',
      bimText:
        'بفضل التصميم بنظام BIM، تركز RIIO ENGINEERING على دقة المخططات، والتنسيق بين مختلف الحصص التقنية، وموثوقية الكشوف الكمية، وترشيد استغلال الموارد.',
      bimPillars: [
        { num: '01', label: 'دقة المخططات' },
        { num: '02', label: 'التنسيق متعدد التخصصات' },
        { num: '03', label: 'كشوف كمية موثوقة' },
        { num: '04', label: 'تحسين استغلال المواد' },
      ],
      bimImageAlt: 'مخططات تقنية ونماذج إنشائية وتصميم BIM',
      bimImageFallback: 'التصميم بنظام BIM والنماذج الإنشائية',
      processKicker: '05 / منهجية المرافقة',
      processTitle: 'من الفكرة إلى الإنجاز.',
      processSteps: [
        {
          index: '01',
          title: 'تحليل الاحتياج',
          desc: 'فهم الأهداف الوظيفية، وقيود الموقع، وبرنامج صاحب المشروع.',
        },
        {
          index: '02',
          title: 'الدراسات والتصميم',
          desc: 'إعداد مذكرات الحساب، وحساب الأبعاد الإنشائية، والمخططات التقنية المفصلة.',
        },
        {
          index: '03',
          title: 'التنسيق التقني',
          desc: 'تحقيق الانسجام بين الهندسة المعمارية، والهياكل الإنشائية، والحصص التقنية.',
        },
        {
          index: '04',
          title: 'مرافقة المشروع',
          desc: 'المتابعة التقنية والدعم المستمر لضمان المطابقة والتحكم في جودة التنفيذ.',
        },
      ],
      finalCtaKicker: 'اتصال مباشر',
      finalCtaTitle: 'هل لديكم مشروع قيد التحضير؟',
      finalCtaText: 'لنتبادل الآراء حول احتياجاتكم ونحدد الحلول التقنية الأنسب لمشروعكم.',
      finalCtaButton: 'لنتحدث عن مشروعكم',
    },
    about: {
      kicker: 'من نحن · تأسس سنة 2020',
      title: 'خبرة تقنية في خدمة مشاريعكم.',
      subtitle: 'مكتب دراسات تقنية (BET) مقره برج البحري، الجزائر العاصمة، الجزائر.',
      studioImageAlt: 'فضاء عمل الهندسة والدراسات المعمارية RIIO ENGINEERING',
      studioImageFallback: 'مكتب الدراسات التقنية RIIO ENGINEERING',
      presentationKicker: '01 / الهوية',
      presentationTitle: 'تقديم المكتب',
      presentationText:
        'RIIO ENGINEERING مكتب دراسات تقنية مقره برج البحري، الجزائر العاصمة. متخصص في مجال البناء والأشغال العمومية، ويجمع مكتبنا بين كفاءات الهندسة والعمارة لمرافقة مشاريع البناء بمختلف أحجامها.',
      visionKicker: '02 / التوجه',
      visionTitle: 'رؤيتنا',
      visionText: 'المساهمة في تطوير مشاريع بناء مستدامة، وظيفية، ومتحكم فيها تقنياً.',
      approachKicker: '03 / المنهجية',
      approachTitle: 'مقاربتنا',
      approachSteps: [
        {
          index: '01',
          title: 'تحليل الاحتياجات',
          desc: 'جمع المتطلبات التقنية والوظيفية والتنظيمية للمشروع.',
        },
        {
          index: '02',
          title: 'الدراسات التقنية',
          desc: 'حسابات الهياكل، والنمذجة، وإعداد الملفات التقنية.',
        },
        {
          index: '03',
          title: 'الرؤية المعمارية',
          desc: 'الدمج المتناغم بين المتطلبات الإنشائية وجودة الفضاءات.',
        },
        {
          index: '04',
          title: 'تنسيق التخصصات',
          desc: 'مواءمة مستمرة بين الأشغال الكبرى، والهياكل المعدنية، والحصص التقنية.',
        },
        {
          index: '05',
          title: 'حلول محسنة',
          desc: 'البحث عن الكفاءة الإنشائية وترشيد استخدام المواد.',
        },
      ],
      valuesKicker: '04 / الالتزامات',
      valuesTitle: 'قيمنا',
      valuesList: [
        {
          index: '01',
          title: 'المسؤولية',
          desc: 'التزام صارم بجودة وموثوقية كل دراسة يتم تسليمها.',
        },
        {
          index: '02',
          title: 'سرعة الاستجابة',
          desc: 'جاهزية ومتابعة دقيقة طوال مراحل تطوير المشروع.',
        },
        {
          index: '03',
          title: 'الاحترافية',
          desc: 'منهجية منظمة واحترام تام لمعايير الهندسة.',
        },
        {
          index: '04',
          title: 'الابتكار',
          desc: 'اعتماد الأدوات الرقمية ومقاربة BIM في التصميم.',
        },
        {
          index: '05',
          title: 'الدقة',
          desc: 'عناية فائقة بالتفاصيل التقنية والمخططات والكشوف الكمية.',
        },
      ],
      ctaTitle: 'هل ترغبون في التواصل مع مكتب الدراسات لدينا؟',
      ctaText: 'اكتشفوا مجالات تدخلنا أو تواصلوا معنا مباشرة.',
      ctaExpertises: 'مجالات خبرتنا',
      ctaContact: 'اتصل بنا',
    },
    expertisesPage: {
      kicker: 'مجالات خبرتنا',
      title: 'حلول تقنية لكل بُعد من أبعاد مشروعكم.',
      applicationsHeading: 'التطبيقات النموذجية',
      ctaButton: 'مناقشة مشروعكم',
      items: [
        {
          id: 'beton-arme',
          index: '01',
          kicker: '01 / الهيكل الإنشائي',
          shortTitle: 'الخرسانة المسلحة',
          fullTitle: 'دراسات الخرسانة المسلحة',
          shortDesc: 'دراسات وتصميم الهياكل بالخرسانة المسلحة.',
          longDesc:
            'تنجز RIIO ENGINEERING دراسات وتصميم هياكل الخرسانة المسلحة للمباني والمنشآت التقنية. تهدف مقاربتنا إلى ضمان الاستقرار الإنشائي، ووضوح مخططات التنفيذ، وتحسين نسب التسليح والخرسانة.',
          applications: [
            'المباني السكنية والتجهيزات العمومية',
            'المؤسسات التعليمية ورياض الأطفال',
            'الأساسات، البلاطات، والبنى التحتية',
            'مخططات القولبة والتسليح',
          ],
          image: IMAGES.expertiseConcrete,
          imageAlt: 'هيكل معماري من الخرسانة المسلحة',
          imageOnLeft: true,
        },
        {
          id: 'charpente-metallique',
          index: '02',
          kicker: '02 / الهيكل الإنشائي',
          shortTitle: 'الهياكل المعدنية',
          fullTitle: 'الهياكل المعدنية',
          shortDesc: 'دراسات وتصميم الهياكل والإنشاءات المعدنية.',
          longDesc:
            'تصميم وحساب أبعاد الهياكل المعدنية الملائمة للفضاءات الواسعة والاستخدامات الصناعية أو التجارية. ندرس هندسة الإطارات المعدنية، والوصلات، وإدماج طوابق الميزانين التقنية.',
          applications: [
            'المستودعات الصناعية والورش التقنية',
            'مخازن اللوجستيك وميزانين التخزين',
            'المباني التجارية ذات الفضاءات الواسعة',
            'المخططات الشاملة وتفاصيل الوصلات',
          ],
          image: IMAGES.expertiseSteel,
          imageAlt: 'منشأة صناعية بالهياكل المعدنية',
          imageOnLeft: false,
        },
        {
          id: 'geotechnique',
          index: '03',
          kicker: '03 / التربة والأساسات',
          shortTitle: 'الجيوتقنية',
          fullTitle: 'الدراسات الجيوتقنية',
          shortDesc: 'دراسات تقنية مرتبطة بخصائص التربة.',
          longDesc:
            'دراسات تقنية متعلقة بخصائص التربة وتفاعل التربة مع الهيكل. يتيح تحليل المعطيات الجيوتقنية تكييف نظام الأساسات مع القيود الفعلية لأرضية المشروع.',
          applications: [
            'تفسير وتحليل خصائص التربة',
            'توجيه خيارات الأساسات المناسبة',
            'منشآت السند وأشغال الحفر والردم',
            'ملاءمة الهيكل لطبيعة الموقع',
          ],
          image: IMAGES.expertiseGeotech,
          imageAlt: 'أشغال الأساسات والدراسة الجيوتقنية للتربة',
          imageOnLeft: true,
        },
        {
          id: 'expertise-technique',
          index: '04',
          kicker: '04 / التشخيص والتحليل',
          shortTitle: 'الخبرة التقنية',
          fullTitle: 'الخبرة التقنية',
          shortDesc: 'تحليلات وخبرات تقنية للمنشآت.',
          longDesc:
            'تحليلات وخبرات تقنية للمنشآت القائمة أو قيد التطوير. نتدخل لتقييم السلوك الإنشائي، وتحديد الإكراهات التقنية، وتقديم توصيات عملية.',
          applications: [
            'التحليل التقني للمنشآت القائمة',
            'التحقق من التناسق الإنشائي',
            'المساعدة في اتخاذ القرار لإعادة التأهيل',
            'تقارير التقييم التقني',
          ],
          image: IMAGES.bimEngineering,
          imageAlt: 'التحليل التقني ومراجعة المخططات الإنشائية',
          imageOnLeft: false,
        },
        {
          id: 'corps-etat-techniques',
          index: '05',
          kicker: '05 / التنسيق',
          shortTitle: 'الأشغال التقنية الثانوية',
          fullTitle: 'الأشغال التقنية الثانوية',
          shortDesc: 'دراسات وتنسيق مختلف الحصص التقنية.',
          longDesc:
            'دراسات وتنسيق مختلف الحصص التقنية لضمان التوافق بين الهندسة المعمارية والهيكل الحامل وشبكات المبنى. يحد التنسيق الصارم من التداخلات أثناء مرحلة التنفيذ في الورشة.',
          applications: [
            'التركيب والتنسيق بين الحصص التقنية',
            'إدماج الشبكات داخل الهيكل الإنشائي',
            'تناسق الفتحات ومسارات التمديدات',
            'التنسيق متعدد التخصصات بنظام BIM',
          ],
          image: IMAGES.heroArchitecture,
          imageAlt: 'تنسيق الحصص التقنية في مبنى حديث',
          imageOnLeft: true,
        },
        {
          id: 'consulting',
          index: '06',
          kicker: '06 / المرافقة',
          shortTitle: 'الاستشارات الهندسية',
          fullTitle: 'الاستشارات الهندسية',
          shortDesc: 'الاستشارة والمرافقة التقنية للمشاريع.',
          longDesc:
            'الاستشارة والمرافقة التقنية للمشاريع لفائدة أصحاب المشاريع العموميين والخواص. نقدم رؤية هندسية مستقلة لتأمين الخيارات الإنشائية منذ المراحل الأولى.',
          applications: [
            'المساعدة التقنية لصاحب المشروع',
            'التحليل المقارن للبدائل الإنشائية',
            'التحسين الوظيفي لبرامج المشاريع',
            'المراجعة التقنية لملفات الدراسات',
          ],
          image: IMAGES.aboutStudio,
          imageAlt: 'اجتماع استشاري ومرافقة تقنية',
          imageOnLeft: false,
        },
      ],
    },
    projectsPage: {
      kicker: 'ملف المشاريع الهندسية',
      title: 'دراسات ملموسة. حلول محكمة.',
      subtitle:
        'مختارات من المشاريع الموثقة التي درستها RIIO ENGINEERING. توضح الصور المعروضة الطابع المعماري والإنشائي لكل منشأة.',
      filterAriaLabel: 'تصفية المشاريع حسب الفئة',
      filters: [
        { id: 'all', label: 'جميع المشاريع (2)' },
        { id: 'industriel', label: 'صناعي · هياكل معدنية (1)' },
        { id: 'equipement', label: 'تجهيز · خرسانة مسلحة R+1 (1)' },
      ],
      caption: 'تصور معماري مفاهيمي',
      actionButton: 'عرض تفاصيل المشروع',
      ctaTitle: 'هل لديكم مشروع صناعي أو خدماتي للدراسة؟',
      ctaText: 'اعرضوا علينا برنامج مشروعكم للحصول على توجيه تقني ملائم.',
      ctaButton: 'طلب عرض سعر',
    },
    projectDetailPage: {
      backToProjects: 'العودة إلى المشاريع',
      caption: 'تصور معماري مفاهيمي — توضيح للنمط الإنشائي للمشروع',
      overviewKicker: '01 / تقديم المشروع',
      overviewTitle: 'الوصف التقني',
      highlightsTitle: 'الخصائص الموثقة',
      schematicKicker: '02 / المخطط الإنشائي المفاهيمي',
      schematicTitle: 'المبدأ الإنشائي والتنظيم الفضائي',
      methodNoteTitle: 'ملاحظة منهجية',
      methodNoteText:
        'رسم مبدئي يوضح التشكيلة الإنشائية الموثقة للمشروع. يتم إعداد مخططات التنفيذ الكاملة ضمن بيئة BIM.',
      relatedKicker: 'إنجاز آخر موثق',
      relatedButton: 'الاطلاع على هذا المشروع',
      consultButton: 'طلب استشارة',
    },
    contactPage: {
      kicker: 'التواصل وطلب دراسة',
      title: 'لنتحدث عن مشروعكم القادم.',
      subtitle:
        'هل تبحثون عن مكتب دراسات لمرافقتكم في مشروعكم؟ تواصلوا مع فريقنا لمناقشة احتياجاتكم.',
      officialTitle: 'بيانات الاتصال الرسمية',
      phonesLabel: 'أرقام الهاتف',
      emailLabel: 'البريد الإلكتروني',
      locationLabel: 'الموقع',
      locationValue: 'برج البحري، الجزائر العاصمة، الجزائر',
      websiteLabel: 'الموقع الرسمي',
      formTitle: 'استمارة الطلب',
      formSubtitle: 'املأوا البيانات أدناه للتحضير للتواصل التقني مع فريقنا.',
      fields: {
        nameLabel: 'الاسم واللقب *',
        namePlaceholder: 'الاسم الكامل',
        nameError: 'يرجى إدخال الاسم واللقب.',
        companyLabel: 'المؤسسة / الشركة',
        companyPlaceholder: 'اسم المؤسسة أو الشركة',
        emailLabel: 'البريد الإلكتروني *',
        emailPlaceholder: 'name@example.dz',
        emailError: 'يرجى إدخال بريد إلكتروني صحيح.',
        phoneLabel: 'رقم الهاتف *',
        phonePlaceholder: '+213 ...',
        phoneError: 'يرجى إدخال رقم الهاتف.',
        typeLabel: 'نوع المشروع *',
        typeError: 'يرجى اختيار نوع المشروع.',
        messageLabel: 'رسالتكم *',
        messagePlaceholder: 'صفوا بإيجاز طبيعة مشروعكم، وموقعه، واحتياجاتكم للدراسة...',
        messageError: 'يرجى وصف طلبكم.',
      },
      projectTypes: [
        { value: '', label: 'اختر مجال الدراسة' },
        { value: 'beton-arme', label: 'الخرسانة المسلحة' },
        { value: 'charpente-metallique', label: 'الهياكل المعدنية' },
        { value: 'geotechnique', label: 'الجيوتقنية' },
        { value: 'expertise-technique', label: 'الخبرة التقنية' },
        { value: 'corps-etat-techniques', label: 'الأشغال التقنية الثانوية' },
        { value: 'consulting', label: 'الاستشارات الهندسية' },
        { value: 'autre', label: 'أخرى' },
      ],
      submitErrorBanner: 'يرجى التحقق من الحقول الإلزامية المميزة بعلامة النجمة (*).',
      successTitlePrefix: 'تم تسجيل الطلب',
      successBodyPrefix: 'ملف التواصل الخاص بكم حول',
      successBodyMiddle: 'جاهز. يمكنكم إرساله مباشرة عبر البريد الإلكتروني أو الاتصال بنا على الرقم',
      openMailButton: 'فتح في تطبيق البريد',
      newRequestButton: 'طلب جديد',
      submitButton: 'إرسال طلبي',
      mailSubjectPrefix: 'طلب دراسة',
      mailLabels: {
        name: 'الاسم',
        company: 'المؤسسة',
        companyEmpty: 'غير محددة',
        email: 'البريد الإلكتروني',
        phone: 'الهاتف',
        domain: 'المجال',
        message: 'الرسالة',
      },
    },
    motto: '« معاً، نبني عالماً أفضل. »',
    mottoPlain: 'معاً، نبني عالماً أفضل.',
    projects: {
      hangar: {
        key: 'hangar',
        index: '01',
        filterCategory: 'industriel',
        homeTag: 'المشروع 01 · هياكل معدنية',
        portfolioTag: 'مشروع صناعي · هياكل معدنية',
        detailCategory: 'هياكل معدنية · مشروع صناعي',
        shortLocation: 'قسنطينة',
        fullLocation: 'قسنطينة، الجزائر',
        homeTitle: 'مرأب صناعي — قسنطينة',
        portfolioTitle: 'مرأب بالهياكل المعدنية — قسنطينة',
        detailTitle: 'مرأب صناعي — قسنطينة',
        switchLabel: '01 · مرأب صناعي — قسنطينة',
        shortDesc:
          'دراسة مرأب بالهياكل المعدنية مخصص لصيانة وإصلاح المركبات، يضم عدة فضاءات وظيفية وطابق ميزانين للتخزين.',
        portfolioDesc:
          'دراسة مرأب بالهياكل المعدنية مخصص لصيانة وإصلاح المركبات، يضم ورشة ميكانيك، ومنطقة سمكرة، ومنطقة غسيل، وطابق ميزانين للتخزين، وموقف سيارات خارجي يتسع لأكثر من 20 مركبة.',
        detailText:
          'يرتكز التصميم الإنشائي على هيكل معدني محسن لتوفير مساحات تدخل ميكانيكي خالية من العوائق، مع دمج طابق ميزانين مخصص للتخزين وتنظيم المداخل الخارجية.',
        highlights: [
          'ورشة ميكانيك',
          'منطقة سمكرة',
          'منطقة غسيل',
          'طابق ميزانين للتخزين',
          'موقف سيارات خارجي لأكثر من 20 مركبة',
        ],
        image: IMAGES.projectHangar,
        imageAlt: 'تصور معماري مفاهيمي لمرأب صناعي بالهياكل المعدنية في قسنطينة',
        relatedKey: 'creche',
        relatedTitle: 'روضة أطفال R+1 — الرحمانية، الجزائر العاصمة',
        schematicLabels: ['ورشة الميكانيك والسمكرة', 'طابق ميزانين للتخزين'],
        schematicAriaLabel: 'مخطط مفاهيمي لإطار معدني مع طابق ميزانين',
      },
      creche: {
        key: 'creche',
        index: '02',
        filterCategory: 'equipement',
        homeTag: 'المشروع 02 · مبنى R+1',
        portfolioTag: 'تجهيز · طابق أرضي + طابق أول (R+1)',
        detailCategory: 'مبنى · تجهيز للطفولة المبكرة',
        shortLocation: 'الرحمانية، الجزائر العاصمة',
        fullLocation: 'الرحمانية، الجزائر العاصمة، الجزائر',
        homeTitle: 'روضة أطفال — الرحمانية، الجزائر العاصمة',
        portfolioTitle: 'دراسة روضة أطفال R+1 — الرحمانية، الجزائر العاصمة',
        detailTitle: 'روضة أطفال — الرحمانية، الجزائر العاصمة',
        switchLabel: '02 · روضة أطفال R+1 — الرحمانية، الجزائر',
        shortDesc: 'دراسة مؤسسة مخصصة لاستقبال الطفولة المبكرة، مصممة على مستويين.',
        portfolioDesc:
          'دراسة مؤسسة مخصصة لاستقبال الطفولة المبكرة مصممة على مستويين (R+1)، بمساحة معلنة تبلغ 515 م² وطاقة استيعاب تتجاوز 200 طفل. مشروع مصادق ومعتمد من طرف هيئة الرقابة التقنية للبناء (CTC).',
        detailText:
          'يعتمد المشروع تنظيماً وظيفياً على مستويين (R+1) ملائماً للاستقبال الجماعي للطفولة المبكرة، مع مصادقة تقنية معتمدة من طرف هيئة الرقابة التقنية للبناء (CTC).',
        highlights: [
          'تكوين من طابقين (R+1)',
          'المساحة المعلنة: 515 م²',
          'طاقة الاستيعاب المعلنة: أكثر من 200 طفل',
          'مصادق ومعتمد من طرف هيئة CTC',
        ],
        image: IMAGES.projectCreche,
        imageAlt: 'تصور معماري مفاهيمي لروضة أطفال R+1 بالرحمانية، الجزائر العاصمة',
        relatedKey: 'hangar',
        relatedTitle: 'مرأب صناعي — قسنطينة',
        schematicLabels: [
          'الطابق الأرضي — استقبال الطفولة المبكرة',
          'الطابق الأول R+1 · المساحة الإجمالية 515 م²',
        ],
        schematicAriaLabel: 'مخطط مفاهيمي لواجهة مبنى R+1',
      },
    },
  },
};
