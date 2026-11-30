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
    privacy: { en: 'Privacy', ro: 'Confidențialitate', de: 'Datenschutz' },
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
  palette: {
    open: {
      en: 'Open quick jump palette',
      ro: 'Deschidere paletă de salt rapid',
      de: 'Schnellsprung-Palette öffnen',
    },
    title: { en: 'Quick Jump (⌘K)', ro: 'Salt rapid (⌘K)', de: 'Schnellsprung (⌘K)' },
    close: { en: 'ESC to close', ro: 'ESC pentru închidere', de: 'ESC zum Schließen' },
    placeholder: {
      en: 'Filter routes or actions...',
      ro: 'Filtrare pagini sau acțiuni...',
      de: 'Seiten oder Aktionen filtern...',
    },
    filterLabel: { en: 'Filter commands', ro: 'Filtrare comenzi', de: 'Befehle filtern' },
    listLabel: { en: 'Commands', ro: 'Comenzi', de: 'Befehle' },
    goTo: { en: 'Go to {page}', ro: 'Salt la {page}', de: '{page} öffnen' },
    email: { en: 'Email {email}', ro: 'E-mail către {email}', de: 'E-Mail an {email}' },
    resume: {
      en: 'Open Resume.pdf',
      ro: 'Deschidere CV.pdf',
      de: 'Lebenslauf.pdf öffnen',
    },
    theme: {
      en: 'Toggle Light / Dark theme',
      ro: 'Comutare temă luminoasă / întunecată',
      de: 'Hell-/Dunkelmodus umschalten',
    },
    social: { en: 'Open {name}', ro: 'Deschidere {name}', de: '{name} öffnen' },
    language: {
      en: 'Switch language: {language}',
      ro: 'Schimbare limbă: {language}',
      de: 'Sprache wechseln: {language}',
    },
  },
  home: {
    onlineAs: { en: 'Online as', ro: 'Online ca', de: 'Online als' },
    emailCta: { en: 'Email', ro: 'E-mail', de: 'E-Mail' },
    resume: { en: 'Resume.pdf', ro: 'CV.pdf', de: 'Lebenslauf.pdf' },
    summaryLabel: { en: 'Engineering summary', ro: 'Rezumat tehnic', de: 'Technische Übersicht' },
    currentRole: { en: 'Current Role', ro: 'Rol actual', de: 'Aktuelle Rolle' },
    location: { en: 'Location', ro: 'Locație', de: 'Standort' },
    certifications: { en: 'Certifications', ro: 'Certificări', de: 'Zertifizierungen' },
    coreStack: { en: 'Core Stack', ro: 'Stack principal', de: 'Kern-Stack' },
    profiles: { en: 'Profiles', ro: 'Profiluri', de: 'Profile' },
    portfolioArchive: {
      en: 'PORTFOLIO ARCHIVE:',
      ro: 'ARHIVĂ PORTOFOLIU:',
      de: 'PORTFOLIO-ARCHIV:',
    },
  },
  sections: {
    github: { en: 'GitHub Activity', ro: 'Activitate GitHub', de: 'GitHub-Aktivität' },
    stack: { en: 'Infrastructure Stack', ro: 'Stack de infrastructură', de: 'Infrastruktur-Stack' },
    career: {
      en: 'Career Lineage (15+ Yrs)',
      ro: 'Parcurs profesional (15+ ani)',
      de: 'Beruflicher Werdegang (15+ Jahre)',
    },
    repos: {
      en: 'Public Repos & Archive',
      ro: 'Repository-uri publice & arhivă',
      de: 'Öffentliche Repos & Archiv',
    },
    certs: {
      en: 'Verified Certifications',
      ro: 'Certificări verificate',
      de: 'Verifizierte Zertifizierungen',
    },
  },
  stack: {
    hint: {
      en: 'Select a layer to inspect',
      ro: 'Click pe un strat pentru detalii',
      de: 'Wählen Sie eine Ebene für Details',
    },
    tablistLabel: {
      en: 'Infrastructure layers',
      ro: 'Straturi de infrastructură',
      de: 'Infrastruktur-Ebenen',
    },
    proof: { en: 'Stack & Proof', ro: 'Stack & dovezi', de: 'Stack & Nachweise' },
  },
  github: {
    live: { en: 'Live', ro: 'Live', de: 'Live' },
    snapshot: { en: 'Snapshot', ro: 'Instantaneu', de: 'Snapshot' },
    syncing: { en: 'Syncing', ro: 'Sincronizare', de: 'Synchronisierung' },
    publicRepos: { en: 'Public Repos', ro: 'Repo-uri publice', de: 'Öffentliche Repos' },
    latestRepo: {
      en: 'Latest Updated Repo',
      ro: 'Ultimul repo actualizat',
      de: 'Zuletzt aktualisiertes Repo',
    },
    pushed: { en: 'pushed', ro: 'actualizat', de: 'gepusht' },
    yearly: { en: '12-Month Activity', ro: 'Activitate 12 luni', de: 'Aktivität (12 Monate)' },
    contributions: {
      en: 'contributions · 52-week trace',
      ro: 'contribuții · ultimele 52 de săptămâni',
      de: 'Beiträge · 52-Wochen-Verlauf',
    },
    traceTitle: {
      en: '52-Week Activity Trace',
      ro: 'Activitate pe 52 de săptămâni',
      de: '52-Wochen-Aktivitätsverlauf',
    },
    traceLabel: {
      en: '52-week GitHub contribution trace totaling {n} contributions',
      ro: 'Activitate GitHub pe 52 de săptămâni, în total {n} contribuții',
      de: 'GitHub-Beitragsverlauf über 52 Wochen mit insgesamt {n} Beiträgen',
    },
    hover: {
      en: 'Hover a week bar to inspect',
      ro: 'Hover pe o bară pentru detalii',
      de: 'Fahren Sie über einen Wochenbalken',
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
  notFound: {
    title: { en: 'Route Not Found', ro: 'Rută inexistentă', de: 'Route nicht gefunden' },
    description: {
      en: 'The requested route does not exist on the-whiz.dev.',
      ro: 'Ruta cerută nu există pe the-whiz.dev.',
      de: 'Die angeforderte Route existiert auf the-whiz.dev nicht.',
    },
    eyebrow: {
      en: 'ERR 404 // ROUTE NOT FOUND',
      ro: 'ERR 404 // RUTĂ INEXISTENTĂ',
      de: 'ERR 404 // ROUTE NICHT GEFUNDEN',
    },
    heading: {
      en: 'Nothing mapped at this path.',
      ro: 'Nimic mapat la această adresă.',
      de: 'Unter diesem Pfad ist nichts hinterlegt.',
    },
    bodyBefore: {
      en: 'The document or endpoint you asked for has moved or never existed. Jump back to a known page or press ',
      ro: 'Documentul sau endpoint-ul cerut a fost mutat sau nu a existat niciodată. Întoarcere la o pagină cunoscută sau ',
      de: 'Das angeforderte Dokument oder der Endpoint wurde verschoben oder hat nie existiert. Kehren Sie zu einer bekannten Seite zurück oder drücken Sie ',
    },
    bodyAfter: {
      en: ' to search routes.',
      ro: ' pentru căutarea rutelor.',
      de: ', um Routen zu durchsuchen.',
    },
    overview: { en: '← Overview', ro: '← Prezentare', de: '← Übersicht' },
  },
} as const satisfies UiTree;
