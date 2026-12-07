import { ExpertiseSlug, ProjectKey } from '../types';

export const IMAGES = {
  logo: '/assets/aistudio/327277798_3407458309576664_2656511558645996402_n_88f47643.png',
  heroArchitecture:
    'https://lh3.googleusercontent.com/aida/ALJJyrCgbmaueTSOsbnZqUhjm3Wxwrx-t_0YjaeFLEx-DeNUeS-4BxS_ZoAUJ1POX_CYF-FkCO3C7DKUiZgYcLiWXNwv_2EARnvS0xl95-xTBHFk52lntg860MuKGEdFyQDz_1xiyPrTvtSD1FQNf2-AC3i4i0x48xCnm_cGMOn8DulUXjc1OVjkfFhkopTDXCwwxGETx5Z5PdhYWeyk4gLaao5_dIHYvOcEndhb_DP2X0zUv-ipx3Kem7b5DvyH',
  projectHangar:
    'https://lh3.googleusercontent.com/aida/ALJJyrCMcy-yK8w_PXkKsR8KEHe1UiKPKzWMG61qKlXc2vxXlPJRJ7kvPTtXt7QppfFzDEnmq7Wo64zCPPRfNc1qJaiD8dMeStn3BTX3G5MF1hrTbZSuLopd0l7aGV6v_eJ-ylCMqXVNMqkDPruqZr2gCRr9IrRePZXh9QQaMaWRb2NAWwqxSouoqVdO3I1T71P-WdjRLu1QiaBkIIWM3EM4yAhIdNle9IXsanLZs1JZcfWdqMQEFpiSsuG3fLpxt1cai9c',
  projectCreche:
    'https://lh3.googleusercontent.com/aida/ALJJyrAiairUUHxFjufPSFAI93-mFvszWTIHME2naMRVftrwQAoxDBxjdnd0AcR_AKsmBigFlg8ccjKSxCNCV17f9Zgmc0R4GNGCxbxV3tWe-VvO5iNkDgZOgStFxDrG8TYSitMGnyrzEzJWnfV_CJfQR-K7LWbUXiTXI0GsPuqXOBSMHcvYgkdvcdGfK4jw-ur5hA5_0uQmMIqJlqbRbsnCikmUeMeb5qA5AfSiGEhm_zVRE3hZ07eET9I0ZKBt3xw2g4o',
  bimEngineering:
    'https://lh3.googleusercontent.com/aida/ALJJyrC6PP3ysWan6YHxjtjtBN0SqAmKOEBZ5so1Wzw6-sAqc3OfrPsS7RZt0EJS6kHw2ZGip_GftvPDIesVtXnlO7BGLCWPIoACE4xfEGv6KzNPQ4BYs1I1zzzYlZcuRrQUMqTLaGAKYpMO51n85P99mSVj37dZvEC_GHCJqt-FALmBO615iBqMv2ZcyusqUTjXu3Pw9IMiAcF-K9AVzVIirluEb5S2uUpPf46bdzYWa-WfpZ2AEiRvBTc1_g',
  aboutStudio:
    'https://lh3.googleusercontent.com/aida/ALJJyrDF6rxVTF2zP_knop6k_-qJ92Cg5xZod0zRW6oe_9bxSDvkzHc46nOa4DMEnPvp9wTYCnxu9p9hDoh3-kn1GqsTX6l8XCjwYr9RK9OYy5NnE63vWdYYbZypAVYq-jG3uggo-7fq6lRtx5lKLT0hiobA8lvn29QtFyPfv37AnY7S75pdmSLr83wwuxbEW7tBfd6YFxwCv854nkHOOWTMy6XpEFGzdwWBrQAdCsuLhZPBdp-dt461',
  expertiseConcrete:
    'https://lh3.googleusercontent.com/aida/ALJJyrA6QSjFB5wqK8U57007F82oHA2K5ReEshrSqVqnPS1c9ZeOOh2e37FhWkkPeUHmurhuFJWBA1xfwM3FIZZNOir-SIAqY1lPbU3M_F5-mHoFZxf_Y5-bDXsK44JXkiyPVxJxACi3JGigJw-p96iBVp6ibvQd3JE6REOmBF4QsAc2-txU8MH22VY2Mftp2PLVEgwsClx4vVDEOq_uDLwBCMFhVyLboyrZfBLftk9yDLiV-c9hFZLeVyvJtyyDlw',
  expertiseSteel:
    'https://lh3.googleusercontent.com/aida/ALJJyrDtk64EiUNiiiegHqd2FqtLfqVe3rjP03ZSfdUov1xdk7iCuy21jB0C3oG_WGo-hcrRoK7sRz2coTbz__oCrPea3F6Fs9R3FlCczBYFN-yx_-D2_18dFpW7aL2NGaVIV_dRe6dddZD4GS4AW_o61oYX_6o5jqTF7FhTiz-2mYMnWDtf5pTZLyxAHbQDS_EHMpFImk0Ut1VkrEqn8KnrfMCRYV9CI1or4zcC6mFXQtisCK22xjXdCO6hFA',
  expertiseGeotech:
    'https://lh3.googleusercontent.com/aida/ALJJyrDPVZb8O7BGGvwserlemMUB0z96fBlpEFq1PSMexFWccXwffj5DTO3pZR3uxm9mrs1tY1UANhnC34ftaVmDuA9-vpTr3-p9ibtTdO2UviNE9-867XWGCI6GG_bDfNpB0mzFX-u_JkvqKtbj4zNkWAvkx5tbelD3qve_OqYIZy5KEu4H25eAwjXtH4rEqjreSbBDhkn-zoRodxvOb56ObDZKMDqPeqcqoQGC7h67ujN_y9d06eKF5WjX1w2Z',
} as const;

export const COMPANY_INFO = {
  name: 'RIIO ENGINEERING',
  shortName: 'RIIO',
  tagline: 'ENGINEERING',
  motto: '« Ensemble, nous construisons un monde meilleur. »',
  mottoPlain: 'Ensemble, nous construisons un monde meilleur.',
  foundedYear: '2020',
  phones: [
    { display: '+213 551 94 38 76', href: 'tel:+213551943876' },
    { display: '+213 790 16 95 17', href: 'tel:+213790169517' },
  ],
  email: 'riioengineering@gmail.com',
  locationFull: 'Bordj El Bahri, Alger, Algérie',
  locationShort: 'Bordj El Bahri, Alger',
  website: 'www.riio-engineering.com',
} as const;

export interface ExpertiseItem {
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

export const EXPERTISES: ExpertiseItem[] = [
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
];

export interface ProjectItem {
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
}

export const PROJECTS: Record<ProjectKey, ProjectItem> = {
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
    imageAlt: "Visualisation architecturale conceptuelle d'un hangar industriel en charpente métallique à Constantine",
    relatedKey: 'creche',
    relatedTitle: 'Crèche R+1 — Rahmania, Alger',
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
  },
};

export const APPROACH_STEPS = [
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
];

export const VALUES_LIST = [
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
];

export const HOME_PROCESS_STEPS = [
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
];
