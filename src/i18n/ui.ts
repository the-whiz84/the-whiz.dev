import type { L10n } from './locales';

type UiTree = { readonly [key: string]: L10n | UiTree };

/** Fill `{name}` placeholders in a translated template. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/**
 * Interface copy. Every leaf must carry all locales (checked by `satisfies`).
 * Romanian avoids addressing the reader directly; German uses formal "Sie".
 */
export const ui = {
  nav: {
    overview: { en: 'Overview', ro: 'Prezentare', de: 'Übersicht' },
    primaryLabel: { en: 'Primary', ro: 'Navigare principală', de: 'Hauptnavigation' },
    mobileLabel: { en: 'Mobile navigation', ro: 'Navigare mobilă', de: 'Mobile Navigation' },
    language: { en: 'Language', ro: 'Limbă', de: 'Sprache' },
    back: { en: '← Back to overview', ro: '← Înapoi la prezentare', de: '← Zurück zur Übersicht' },
    backToBooks: { en: '← Back to books', ro: '← Înapoi la cărți', de: '← Zurück zu den Büchern' },
    privacy: {
      en: 'Privacy Policy',
      ro: 'Politica de confidențialitate',
      de: 'Datenschutzerklärung',
    },
  },
  /**
   * Page names, styled as paths. German capitalizes them as titles. The URL
   * slugs are ASCII (`/de/buecher`) and live in `SLUGS` in locales.ts.
   */
  pages: {
    now: { en: '/now', ro: '/acum', de: '/Jetzt' },
    books: { en: '/books', ro: '/cărți', de: '/Bücher' },
    colophon: { en: '/colophon', ro: '/colofon', de: '/Kolophon' },
    privacy: { en: '/privacy', ro: '/confidențialitate', de: '/Datenschutz' },
  },
  theme: {
    toggle: { en: 'Toggle color theme', ro: 'Comutare temă', de: 'Farbschema umschalten' },
    toLight: {
      en: 'Switch to light theme',
      ro: 'Comutare la tema luminoasă',
      de: 'Zum hellen Design wechseln',
    },
    toDark: {
      en: 'Switch to dark theme',
      ro: 'Comutare la tema întunecată',
      de: 'Zum dunklen Design wechseln',
    },
  },
  home: {
    onlineAs: { en: 'Online as', ro: 'Online ca', de: 'Online als' },
    emailCta: { en: 'Email', ro: 'E-mail', de: 'E-Mail' },
    resume: { en: 'Resume.pdf', ro: 'CV.pdf', de: 'Lebenslauf.pdf' },
    summaryLabel: { en: 'Engineering summary', ro: 'Rezumat tehnic', de: 'Technische Übersicht' },
    currently: { en: 'Currently', ro: 'În prezent', de: 'Aktuell' },
    basedIn: { en: 'Based in', ro: 'Bazat în', de: 'Standort' },
    worksWith: { en: 'Works with', ro: 'Lucrează cu', de: 'Arbeitet mit' },
    findMeOn: { en: 'Find me on', ro: 'Prezent pe', de: 'Zu finden auf' },
    olderWork: { en: 'Older work:', ro: 'Proiecte mai vechi:', de: 'Ältere Arbeiten:' },
  },
  sections: {
    github: { en: 'On GitHub', ro: 'Pe GitHub', de: 'Auf GitHub' },
    career: { en: 'Experience', ro: 'Experiență', de: 'Berufserfahrung' },
    repos: { en: 'Projects', ro: 'Proiecte', de: 'Projekte' },
    certs: { en: 'Certifications', ro: 'Certificări', de: 'Zertifizierungen' },
  },
  github: {
    publicRepos: {
      en: 'Public repositories',
      ro: 'Repository-uri publice',
      de: 'Öffentliche Repositorys',
    },
    latestRepo: { en: 'Most recent push', ro: 'Cel mai recent push', de: 'Zuletzt gepusht' },
    pushed: { en: 'pushed', ro: 'actualizat', de: 'gepusht' },
    yearly: {
      en: 'Contributions, last 12 months',
      ro: 'Contribuții în ultimele 12 luni',
      de: 'Beiträge der letzten 12 Monate',
    },
    traceTitle: { en: 'Weekly activity', ro: 'Activitate săptămânală', de: 'Wöchentliche Aktivität' },
    traceLabel: {
      en: 'Explore weekly GitHub activity',
      ro: 'Explorează activitatea săptămânală pe GitHub',
      de: 'Wöchentliche GitHub-Aktivität erkunden',
    },
    unavailable: {
      en: 'Some activity is unavailable. See GitHub for details.',
      ro: 'Unele date lipsesc. Detalii pe GitHub.',
      de: 'Einige Daten fehlen. Details finden Sie auf GitHub.',
    },
    direct: {
      en: 'See my latest activity on GitHub',
      ro: 'Activitatea mea recentă pe GitHub',
      de: 'Meine neuesten Aktivitäten auf GitHub',
    },
    quietWeek: { en: 'quiet week', ro: 'săptămână liniștită', de: 'ruhige Woche' },
    activityIndex: { en: 'activity index', ro: 'indice de activitate', de: 'Aktivitätsindex' },
    recent: { en: 'Recent', ro: 'Recent', de: 'Kürzlich' },
    last52: { en: 'Last 52 Weeks', ro: 'Ultimele 52 de săptămâni', de: 'Letzte 52 Wochen' },
  },
  meta: {
    homeDescription: {
      en: 'HPC & Linux Infrastructure Engineer in Romania. Fifteen years across hardware diagnostics, Okta IAM, RHEL fleet automation, Puppet, and AWS architecture.',
      ro: 'HPC & Linux Infrastructure Engineer în România. Cincisprezece ani de diagnoză hardware, Okta IAM, automatizare a flotelor RHEL, Puppet și arhitectură AWS.',
      de: 'HPC & Linux Infrastructure Engineer in Rumänien. Fünfzehn Jahre Erfahrung in Hardware-Diagnose, Okta IAM, RHEL-Flottenautomatisierung, Puppet und AWS-Architektur.',
    },
    nowDescription: {
      en: 'What Radu Chiriac is currently focused on in infrastructure, study, and off-hours tinkering.',
      ro: 'La ce lucrează Radu Chiriac în prezent: infrastructură, studiu și proiecte din timpul liber.',
      de: 'Woran Radu Chiriac aktuell arbeitet: Infrastruktur, Weiterbildung und Projekte in der Freizeit.',
    },
    nowSubtitle: {
      en: 'Updated {date} · Current focus',
      ro: 'Actualizat {date} · Preocupări actuale',
      de: 'Aktualisiert {date} · Aktueller Fokus',
    },
    booksDescription: {
      en: 'Practical Systems Field Guides by Radu Chiriac: tested Linux operations books with public companion lab repositories.',
      ro: 'Practical Systems Field Guides de Radu Chiriac: cărți testate despre operarea sistemelor Linux, cu repository-uri publice de laboratoare.',
      de: 'Practical Systems Field Guides von Radu Chiriac: getestete Bücher zum Linux-Betrieb mit öffentlichen Begleit-Repositorys.',
    },
    booksSubtitle: {
      en: 'Practical Systems Field Guides · Tested labs in every book',
      ro: 'Practical Systems Field Guides · Laboratoare testate în fiecare carte',
      de: 'Practical Systems Field Guides · Getestete Labs in jedem Buch',
    },
    shdcDescription: {
      en: 'Companion labs, source archive, and errata for Self-Hosting with Docker Compose by Radu Chiriac.',
      ro: 'Laboratoare, arhivă sursă și erată pentru Self-Hosting with Docker Compose de Radu Chiriac.',
      de: 'Begleit-Labs, Quellarchiv und Errata zu Self-Hosting with Docker Compose von Radu Chiriac.',
    },
    shdcSubtitle: {
      en: 'Companion hub · Self-Hosting with Docker Compose',
      ro: 'Resurse însoțitoare · Self-Hosting with Docker Compose',
      de: 'Begleitseite · Self-Hosting with Docker Compose',
    },
    hlsDescription: {
      en: 'Companion labs, source archive, references, and errata for Hardening Linux Servers by Radu Chiriac.',
      ro: 'Laboratoare, arhivă sursă, referințe și erată pentru Hardening Linux Servers de Radu Chiriac.',
      de: 'Begleit-Labs, Quellarchiv, Quellenverzeichnis und Errata zu Hardening Linux Servers von Radu Chiriac.',
    },
    hlsSubtitle: {
      en: 'Companion hub · Hardening Linux Servers',
      ro: 'Resurse însoțitoare · Hardening Linux Servers',
      de: 'Begleitseite · Hardening Linux Servers',
    },
    colophonDescription: {
      en: 'How the-whiz.dev is designed, built, typeset, and hosted.',
      ro: 'Cum este proiectat, construit, tipografiat și găzduit the-whiz.dev.',
      de: 'Wie the-whiz.dev gestaltet, gebaut, gesetzt und gehostet wird.',
    },
    colophonSubtitle: {
      en: 'How {domain} is built and served',
      ro: 'Cum este construit și servit {domain}',
      de: 'Wie {domain} gebaut und ausgeliefert wird',
    },
    privacyDescription: {
      en: 'Privacy policy for the-whiz.dev: no advertising cookies, no personal tracking, cookieless Vercel Speed Insights performance telemetry.',
      ro: 'Politica de confidențialitate pentru the-whiz.dev: fără cookie-uri publicitare, fără urmărire personală, telemetrie de performanță Vercel Speed Insights fără cookie-uri.',
      de: 'Datenschutzerklärung für the-whiz.dev: keine Werbe-Cookies, kein personenbezogenes Tracking, cookielose Performance-Telemetrie über Vercel Speed Insights.',
    },
    privacySubtitle: {
      en: 'Short, accurate disclosure',
      ro: 'Pe scurt și exact',
      de: 'Kurz und präzise',
    },
  },
  books: {
    copy: { en: 'Copy', ro: 'Copiază', de: 'Kopieren' },
    copied: { en: 'Copied', ro: 'Copiat', de: 'Kopiert' },
    manualCopy: {
      en: 'Copy the selected command manually.',
      ro: 'Copiază manual comanda selectată.',
      de: 'Kopieren Sie den markierten Befehl manuell.',
    },
    amazon: {
      en: 'View on Amazon',
      ro: 'Vezi pe Amazon',
      de: 'Auf Amazon ansehen',
    },
    preorder: {
      en: 'Pre-order on Amazon',
      ro: 'Precomandă pe Amazon',
      de: 'Auf Amazon vorbestellen',
    },
    companion: {
      en: 'Labs, archive and errata',
      ro: 'Laboratoare, arhivă și erată',
      de: 'Labs, Archiv und Errata',
    },
  },
  newsletter: {
    label: { en: 'Book Updates', ro: 'Actualizări cărți', de: 'Buch-Updates' },
    description: {
      en: 'Lab errata and new book releases in the series—a few emails a year, no spam. Unsubscribe in one click.',
      ro: 'Erate ale laboratoarelor și lansări noi din serie — câteva e-mailuri pe an, fără spam. Dezabonare printr-un singur clic.',
      de: 'Lab-Errata und neue Buchveröffentlichungen der Reihe – wenige E-Mails pro Jahr, kein Spam. Abmeldung mit einem Klick.',
    },
    emailLabel: { en: 'Email address', ro: 'Adresă de e-mail', de: 'E-Mail-Adresse' },
    placeholder: { en: 'you@example.com', ro: 'nume@exemplu.ro', de: 'name@beispiel.de' },
    submit: { en: 'Subscribe', ro: 'Abonare', de: 'Abonnieren' },
    footnote: {
      en: 'Delivered via Buttondown (double opt-in). Email used only for book updates.',
      ro: 'Livrat prin Buttondown (confirmare dublă). Adresa este folosită exclusiv pentru actualizări despre cărți.',
      de: 'Versand über Buttondown (Double-Opt-in). Ihre E-Mail wird nur für Buch-Updates genutzt.',
    },
  },
  notFound: {
    title: { en: 'Route Not Found', ro: 'Rută inexistentă', de: 'Route nicht gefunden' },
    description: {
      en: 'The requested route does not exist on the-whiz.dev.',
      ro: 'Ruta cerută nu există pe the-whiz.dev.',
      de: 'Die angeforderte Route existiert auf the-whiz.dev nicht.',
    },
    eyebrow: { en: 'Error 404', ro: 'Eroare 404', de: 'Fehler 404' },
    heading: {
      en: 'Nothing mapped at this path.',
      ro: 'Nimic mapat la această adresă.',
      de: 'Unter diesem Pfad ist nichts hinterlegt.',
    },
    body: {
      en: 'The document or endpoint you asked for has moved or never existed. Jump back to one of the pages below.',
      ro: 'Documentul sau endpoint-ul cerut a fost mutat sau nu a existat niciodată. Paginile disponibile sunt mai jos.',
      de: 'Das angeforderte Dokument oder der Endpoint wurde verschoben oder hat nie existiert. Kehren Sie zu einer der Seiten unten zurück.',
    },
    overview: { en: '← Overview', ro: '← Prezentare', de: '← Übersicht' },
  },
} as const satisfies UiTree;
