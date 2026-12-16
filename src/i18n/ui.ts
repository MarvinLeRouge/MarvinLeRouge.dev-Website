import type { SpelledOutWords } from '../scripts/email-reveal';
import type { LogCategory } from '../content/log-schema';
import type { Locale } from './locales';

/** Text with inline emphasis, rendered by the RichText component. */
export type RichText = readonly (string | { readonly strong: string } | { readonly em: string })[];

interface HomeStrings {
  readonly warningTape: string;
  readonly jobTitle: string;
  readonly zone: string;
  readonly pitch: RichText;
  readonly warningLabel: string;
  readonly warningIntro: RichText;
  readonly warningEffects: RichText;
  readonly warningOutro: string;
  readonly githubLink: string;
  readonly linkedinLink: string;
  /** Text introducing the contact address. */
  readonly emailPrefix: string;
  /** Separator words of the address shown when JavaScript is off. */
  readonly emailWords: SpelledOutWords;
  readonly footerSite: string;
  readonly footerHarm: string;
  readonly footerDeadCodeBefore: string;
  readonly footerDeadCodeStruck: string;
  readonly footerDeadCodeAfter: string;
}

/** Texts of the projects index, and of the links leading to it. */
interface ProjectsStrings {
  /** Accessible name of the site navigation in the banner of the inner pages. */
  readonly navLabel: string;
  /** Label of the links to the index (homepage, sheet banner). */
  readonly link: string;
  readonly title: string;
  readonly intro: string;
  readonly description: string;
}

/** One shared practice, with a public repository showing it. */
interface Practice {
  readonly title: string;
  readonly text: string;
  readonly example: { readonly repo: string; readonly url: string };
}

/** Texts of the cross-project practices page, and of the links leading to it. */
interface PracticesStrings {
  /** Label of the link in the banner of the inner pages. */
  readonly link: string;
  readonly title: string;
  readonly intro: string;
  readonly description: string;
  /** Label before the example repository of a practice. */
  readonly exampleLabel: string;
  readonly items: readonly Practice[];
}

/** Texts of the Engineering Log pages, and of the links leading to them. */
interface LogStrings {
  /** Label of the link in the banner of the inner pages. */
  readonly link: string;
  readonly title: string;
  readonly intro: string;
  readonly description: string;
  readonly categories: Readonly<Record<LogCategory, string>>;
  /** Label before the projects of a post, punctuation included. */
  readonly projects: string;
  readonly sources: string;
  /** Heading of the posts listed at the end of a project sheet. */
  readonly related: string;
}

/** Labels of the project sheet pages. */
interface SheetStrings {
  /** Accessible name of the view tabs. */
  readonly viewSwitcherLabel: string;
  readonly recruiterView: string;
  readonly leadDevView: string;
  /** Link from the screenshot to its full size version, and close button of the dialog. */
  readonly fullScreenshot: string;
  readonly closeScreenshot: string;
  /** Label of the latest notable change, shown under the tagline, punctuation included. */
  readonly lastAction: string;
  readonly problem: string;
  readonly built: string;
  readonly result: string;
  readonly stack: string;
  readonly keywords: string;
  readonly repo: string;
  readonly adrs: string;
  readonly demo: string;
  /** Shown on draft sheets, which only exist in development. */
  readonly draftNotice: string;
}

/** Document metadata, for search engines and link previews. */
export interface PageMeta {
  readonly title: string;
  readonly description: string;
  /** Text alternative of the link preview image. */
  readonly imageAlt: string;
}

interface UiStrings {
  /** Accessible name of the language switcher. */
  readonly languageSwitcherLabel: string;
  /** Native name of the language, shown to visitors switching to it. */
  readonly languageName: string;
  readonly homeMeta: PageMeta;
  readonly home: HomeStrings;
  readonly projects: ProjectsStrings;
  readonly practices: PracticesStrings;
  readonly log: LogStrings;
  readonly sheet: SheetStrings;
}

/** Every user-facing string of the site, per locale. */
export const UI: Readonly<Record<Locale, UiStrings>> = {
  fr: {
    languageSwitcherLabel: 'Langue',
    languageName: 'Français',
    homeMeta: {
      title: 'Jean Ceugniet, développeur backend / Data Engineer',
      description:
        '15+ ans de backend, et un faible pour les traitements trop lents et les données en désordre. Pipelines de données fiables, Python, SQL. Toulon / Remote.',
      imageAlt: 'MarvinLeRouge, Jean Ceugniet, développeur backend / Data Engineer',
    },
    home: {
      warningTape: 'PERSONNEL AUTORISÉ UNIQUEMENT',
      jobTitle: 'Développeur backend / Data Engineer',
      zone: 'Zone expérimentale',
      pitch: [
        { strong: '15+ ans de backend' },
        ", et un faible pour les traitements trop lents et les données en désordre. J'ai notamment ramené ",
        { strong: 'de plus de 3 minutes à moins de 5 secondes' },
        " un module qu'on croyait cassé, alors qu'il était juste désespérément lent. Je construis des ",
        { strong: 'pipelines de données fiables' },
        ', et je monte en compétences sur la ',
        { strong: 'stack Data Engineering moderne' },
        ' (orchestration, modélisation analytique).',
      ],
      warningLabel: '// ATTENTION',
      warningIntro: [
        'Vous êtes entré dans un ',
        { em: 'environnement de développement actif' },
        '.',
      ],
      warningEffects: [
        'Effets secondaires possibles : ',
        { em: 'logiciels qui fonctionnent' },
        ', ',
        { em: 'architecture propre' },
        ', ',
        { em: 'tests automatisés' },
        ', et une obsession malsaine pour la ',
        { em: 'qualité du code' },
        '.',
      ],
      warningOutro: 'Poursuivez à vos risques et périls',
      githubLink: 'GitHub',
      linkedinLink: 'LinkedIn',
      emailPrefix: 'Écrivez-moi :',
      emailWords: { at: 'arobase', dot: 'point' },
      footerSite: 'marvinlerouge.dev',
      footerHarm: "aucun humain n'a été maltraité pendant la fabrication de cette page",
      footerDeadCodeBefore: 'aucun',
      footerDeadCodeStruck: 'corps',
      footerDeadCodeAfter: 'code mort trouvé.',
    },
    projects: {
      navLabel: 'Navigation du site',
      link: 'Projets',
      title: 'Projets',
      intro:
        'Pour chaque projet, deux lectures : une vue recruteur en 30 secondes, une vue lead dev qui détaille les choix techniques.',
      description:
        'Projets de Jean Ceugniet, développeur backend / Data Engineer : vue recruteur et vue technique pour chacun.',
    },
    practices: {
      link: 'Pratiques',
      title: 'Pratiques',
      intro:
        "Les mêmes standards sur tous mes projets, tenus à jour par des chantiers menés sur l'ensemble des dépôts.",
      description:
        'Pratiques de Jean Ceugniet, développeur backend / Data Engineer : le socle commun à tous les projets.',
      exampleLabel: 'Exemple :',
      items: [
        {
          title: 'Hook pre-commit',
          text: 'Lint, formatage, vérification des types et détection de secrets avant chaque commit.',
          example: {
            repo: 'GeoChallenge-Tracker',
            url: 'https://github.com/MarvinLeRouge/GeoChallenge-Tracker',
          },
        },
        {
          title: 'CI bloquante',
          text: 'Tests et seuil de couverture par partie (backend, frontend), bloquants sur chaque pull request.',
          example: { repo: 'HiveMind', url: 'https://github.com/MarvinLeRouge/HiveMind' },
        },
        {
          title: 'Dépendances',
          text: 'Dependabot sur chaque dépôt, actions GitHub épinglées par empreinte, mises à jour groupées.',
          example: { repo: 'HiveMind', url: 'https://github.com/MarvinLeRouge/HiveMind' },
        },
        {
          title: 'Parité des environnements',
          text: 'Docker Compose et reverse proxy Traefik en local comme en production.',
          example: {
            repo: 'MarvinLeRouge.dev-Website',
            url: 'https://github.com/MarvinLeRouge/MarvinLeRouge.dev-Website',
          },
        },
        {
          title: 'Workflow Git',
          text: 'Branche principale protégée, une tâche par branche et par pull request, Conventional Commits, changelog généré.',
          example: {
            repo: 'MarvinLeRouge.dev-Website',
            url: 'https://github.com/MarvinLeRouge/MarvinLeRouge.dev-Website',
          },
        },
        {
          title: 'Observabilité',
          text: 'Suivi des erreurs et logs structurés sur les applications déployées.',
          example: {
            repo: 'GeoChallenge-Tracker',
            url: 'https://github.com/MarvinLeRouge/GeoChallenge-Tracker',
          },
        },
      ],
    },
    log: {
      link: 'Journal',
      title: "Journal d'ingénierie",
      intro: 'Réalisations, jalons et enseignements tirés de mes projets, datés et sourcés.',
      description:
        "Journal d'ingénierie de Jean Ceugniet, développeur backend / Data Engineer : réalisations, jalons et enseignements tirés des projets.",
      categories: { activity: 'Réalisation', milestone: 'Jalon', insight: 'Enseignement' },
      projects: 'Projets :',
      sources: 'Sources',
      related: 'Publications liées',
    },
    sheet: {
      viewSwitcherLabel: 'Vue de la fiche',
      recruiterView: 'Vue recruteur',
      leadDevView: 'Vue lead dev',
      lastAction: 'Dernière évolution :',
      fullScreenshot: 'Voir la capture en taille réelle',
      closeScreenshot: 'Fermer',
      problem: 'Problème',
      built: 'Ce qui a été construit',
      result: 'Résultat',
      stack: 'Stack',
      keywords: 'Compétences',
      repo: 'Code source sur GitHub',
      adrs: "Décisions d'architecture (ADR)",
      demo: 'Démo',
      draftNotice: 'Brouillon, non publié',
    },
  },
  en: {
    languageSwitcherLabel: 'Language',
    languageName: 'English',
    homeMeta: {
      title: 'Jean Ceugniet, Backend Developer / Data Engineer',
      description:
        '15+ years of backend development, and a soft spot for slow processes and messy data. Reliable data pipelines, Python, SQL. Toulon / Remote.',
      imageAlt: 'MarvinLeRouge, Jean Ceugniet, Backend Developer / Data Engineer',
    },
    home: {
      warningTape: 'AUTHORIZED PERSONNEL ONLY',
      jobTitle: 'Backend Developer / Data Engineer',
      zone: 'Experimental zone',
      pitch: [
        { strong: '15+ years of backend development' },
        ', and a soft spot for slow processes and messy data. Among other things, I took a module thought to be broken, when it was just painfully slow, ',
        { strong: 'from over 3 minutes down to under 5 seconds' },
        '. I build ',
        { strong: 'reliable data pipelines' },
        ", and I'm currently upskilling on the ",
        { strong: 'modern Data Engineering stack' },
        ' (orchestration, analytical modeling).',
      ],
      warningLabel: '// WARNING',
      warningIntro: ['You have entered a ', { em: 'live development environment' }, '.'],
      warningEffects: [
        'Side effects may include: ',
        { em: 'working software' },
        ', ',
        { em: 'clean architecture' },
        ', ',
        { em: 'automated tests' },
        ', and an unhealthy obsession with ',
        { em: 'code quality' },
        '.',
      ],
      warningOutro: 'Proceed at your own risk',
      githubLink: 'GitHub',
      linkedinLink: 'LinkedIn',
      emailPrefix: 'Write to me:',
      emailWords: { at: 'at', dot: 'dot' },
      footerSite: 'marvinlerouge.dev',
      footerHarm: 'no humans were harmed in the making of this page',
      footerDeadCodeBefore: 'no',
      footerDeadCodeStruck: 'remains',
      footerDeadCodeAfter: 'dead code found.',
    },
    projects: {
      navLabel: 'Site navigation',
      link: 'Projects',
      title: 'Projects',
      intro:
        'Two ways to read each project: a 30-second recruiter view, and a lead dev view detailing the technical choices.',
      description:
        'Projects by Jean Ceugniet, Backend Developer / Data Engineer: a recruiter view and a technical view for each.',
    },
    practices: {
      link: 'Practices',
      title: 'Practices',
      intro:
        'The same standards on all my projects, kept up to date by work run across every repository.',
      description:
        'Practices by Jean Ceugniet, Backend Developer / Data Engineer: the baseline shared by every project.',
      exampleLabel: 'Example:',
      items: [
        {
          title: 'Pre-commit hook',
          text: 'Lint, formatting, type checking and secret detection before every commit.',
          example: {
            repo: 'GeoChallenge-Tracker',
            url: 'https://github.com/MarvinLeRouge/GeoChallenge-Tracker',
          },
        },
        {
          title: 'Blocking CI',
          text: 'Tests and a coverage threshold per part (backend, frontend), blocking on every pull request.',
          example: { repo: 'HiveMind', url: 'https://github.com/MarvinLeRouge/HiveMind' },
        },
        {
          title: 'Dependencies',
          text: 'Dependabot on every repository, GitHub Actions pinned by hash, grouped updates.',
          example: { repo: 'HiveMind', url: 'https://github.com/MarvinLeRouge/HiveMind' },
        },
        {
          title: 'Environment parity',
          text: 'Docker Compose and a Traefik reverse proxy, locally as in production.',
          example: {
            repo: 'MarvinLeRouge.dev-Website',
            url: 'https://github.com/MarvinLeRouge/MarvinLeRouge.dev-Website',
          },
        },
        {
          title: 'Git workflow',
          text: 'Protected main branch, one task per branch and per pull request, Conventional Commits, generated changelog.',
          example: {
            repo: 'MarvinLeRouge.dev-Website',
            url: 'https://github.com/MarvinLeRouge/MarvinLeRouge.dev-Website',
          },
        },
        {
          title: 'Observability',
          text: 'Error tracking and structured logs on the deployed applications.',
          example: {
            repo: 'GeoChallenge-Tracker',
            url: 'https://github.com/MarvinLeRouge/GeoChallenge-Tracker',
          },
        },
      ],
    },
    log: {
      link: 'Log',
      title: 'Engineering Log',
      intro: 'Achievements, milestones and lessons from my projects, dated and sourced.',
      description:
        'Engineering Log of Jean Ceugniet, Backend Developer / Data Engineer: achievements, milestones and lessons from the projects.',
      categories: { activity: 'Activity', milestone: 'Milestone', insight: 'Insight' },
      projects: 'Projects:',
      sources: 'Sources',
      related: 'Related posts',
    },
    sheet: {
      viewSwitcherLabel: 'Sheet view',
      recruiterView: 'Recruiter view',
      leadDevView: 'Lead dev view',
      lastAction: 'Latest change:',
      fullScreenshot: 'See the screenshot at full size',
      closeScreenshot: 'Close',
      problem: 'Problem',
      built: 'What was built',
      result: 'Result',
      stack: 'Stack',
      keywords: 'Skills',
      repo: 'Source code on GitHub',
      adrs: 'Architecture decisions (ADR)',
      demo: 'Demo',
      draftNotice: 'Draft, not published',
    },
  },
};
