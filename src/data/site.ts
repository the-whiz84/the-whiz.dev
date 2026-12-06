import { BUCHAREST_TIMEZONE } from '../lib/clock';
import { same, type L10n, type RoutePath } from '../i18n/locales';
import { ui } from '../i18n/ui';

export { formatBucharestClock } from '../lib/clock';

// Translations sit next to the English source so an edit to one shows the
// others. Job titles, product names, and book titles stay in English.

export interface SocialLink {
  name: string;
  url: string;
}

export interface NavItem {
  label: L10n;
  href: RoutePath;
}

export interface CareerEntry {
  role: string;
  period: L10n;
  organization: L10n;
  summary: L10n;
}

export interface RepoHighlight {
  name: string;
  description: L10n;
  url: string;
}

export interface ArchiveEntry {
  label: string;
  url: string;
}

export interface Certification {
  issuer: string;
  title: string;
  linkLabel: L10n;
  url: string;
}

export interface SpecEntryLink {
  /** One URL, or one per locale (e.g. Amazon storefronts). */
  href: string | L10n;
  text: L10n;
  suffix?: L10n;
  /** Text rendered before the link, used when an entry carries several links. */
  before?: L10n;
  /** Start this link's text on a new line within the paragraph. */
  newLine?: boolean;
}

export interface SpecEntry {
  label: L10n;
  detail: L10n;
  link?: SpecEntryLink;
  /** Multiple inline links rendered in order after `detail`, in the same paragraph. */
  links?: SpecEntryLink[];
  /** Text rendered after the links; `\n` starts a new line. */
  after?: L10n;
}

export const profile = {
  name: 'Radu Chiriac',
  handle: 'The-Whiz',
  domain: 'the-whiz.dev',
  role: 'HPC & Linux Infrastructure Engineer',
  lead: {
    en: 'I keep the Red Hat Linux servers behind a German carmaker\'s HPC clusters patched, monitored, and running. I started fifteen years ago on a Level 1 support line, then moved through hardware diagnostics and Okta identity support to RHEL automation with Puppet and Icinga. I also write tested, command-level field guides on Linux operations.',
    ro: 'Mă ocup de serverele Red Hat Linux din spatele clusterelor HPC ale unui producător auto german: actualizări, monitorizare și funcționare continuă. Am început acum cincisprezece ani într-un call center de nivel 1, apoi am trecut prin diagnoză hardware și suport Okta pentru identități, până la automatizare RHEL cu Puppet și Icinga. Scriu și ghiduri practice despre operarea sistemelor Linux, cu fiecare comandă testată.',
    de: 'Ich halte die Red-Hat-Linux-Server hinter den HPC-Clustern eines deutschen Automobilherstellers gepatcht, überwacht und am Laufen. Angefangen habe ich vor fünfzehn Jahren im First-Level-Support, danach kamen Hardware-Diagnose und Okta-Identitätssupport, heute RHEL-Automatisierung mit Puppet und Icinga. Außerdem schreibe ich praxisnahe Field Guides zum Linux-Betrieb, in denen jeder Befehl getestet ist.',
  },
  email: 'radu@the-whiz.dev',
  resumeUrl: { en: '/files/Resume.pdf', ro: '/files/CV.pdf', de: '/files/Lebenslauf.pdf' },
  location: { en: 'Sibiu, Romania', ro: 'Sibiu, România', de: 'Sibiu (Hermannstadt), Rumänien' },
  locationUrl: 'https://maps.app.goo.gl/riqMDNYqAJRaxHdr9',
  timezone: BUCHAREST_TIMEZONE,
  githubUsername: 'the-whiz84',
  currently: {
    en: 'Automotive HPC at Bull Romania',
    ro: 'HPC auto la Bull Romania',
    de: 'Automotive-HPC bei Bull Romania',
  },
  worksWith: {
    en: 'RHEL, Puppet, Python, and AWS',
    ro: 'RHEL, Puppet, Python și AWS',
    de: 'RHEL, Puppet, Python und AWS',
  },
} as const satisfies Record<string, string | L10n>;

export const navItems: NavItem[] = [
  { label: { en: 'Overview', ro: 'Prezentare', de: 'Übersicht' }, href: '/' },
  { label: ui.pages.now, href: '/now' },
  { label: ui.pages.books, href: '/books' },
  { label: ui.pages.colophon, href: '/colophon' },
];

export const socials: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/the-whiz84' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/radu-chiriac/' },
  { name: 'X', url: 'https://x.com/the_whiz84' },
];

export const career: CareerEntry[] = [
  {
    role: 'HPC Technical Engineer',
    period: { en: '2022 – Present', ro: '2022 – prezent', de: '2022 – heute' },
    organization: {
      en: 'Bull Romania ← Eviden ← ATOS (Continuous Track)',
      ro: 'Bull Romania ← Eviden ← ATOS (parcurs continuu)',
      de: 'Bull Romania ← Eviden ← ATOS (durchgehend)',
    },
    summary: {
      en: 'Continuous 4+ year automotive HPC infrastructure engagement across corporate spin-offs: RHEL fleet automation with Puppet, Fujitsu MN4DCM monitoring and its move to Icinga, RHEL 7.9 → 8.10 and RHV → vSphere migrations, and remote-site transitions.',
      ro: 'Peste 4 ani de activitate continuă pe infrastructura HPC auto, de-a lungul mai multor spin-off-uri corporative: automatizarea flotelor RHEL cu Puppet, monitorizare Fujitsu MN4DCM și trecerea la Icinga, migrări RHEL 7.9 → 8.10 și RHV → vSphere, precum și tranziții ale locațiilor la distanță.',
      de: 'Über 4 Jahre durchgehender Einsatz in der Automotive-HPC-Infrastruktur über mehrere Unternehmensausgründungen hinweg: RHEL-Flottenautomatisierung mit Puppet, Fujitsu-MN4DCM-Monitoring und dessen Umstellung auf Icinga, Migrationen von RHEL 7.9 auf 8.10 und von RHV zu vSphere sowie Transitionen von Remote-Standorten.',
    },
  },
  {
    role: 'Technical Support Engineer — Okta IAM',
    period: same('2020 – 2022'),
    organization: same('CGS Romania'),
    summary: {
      en: 'Enterprise SSO, MFA, and lifecycle federation troubleshooting across SAML, OIDC, SCIM, and Okta Access Gateway.',
      ro: 'Depanare enterprise pentru SSO, MFA și federarea ciclului de viață al identităților, pe SAML, OIDC, SCIM și Okta Access Gateway.',
      de: 'Troubleshooting für Enterprise-SSO, MFA und Lifecycle-Föderation über SAML, OIDC, SCIM und Okta Access Gateway.',
    },
  },
  {
    role: 'L2 Mentor (Dell) · Support (Lenovo / Sprint)',
    period: same('2012 – 2020'),
    organization: same('CGS Romania'),
    summary: {
      en: 'Eight-year progression from back-office operations to L2 mentor: hardware and OS root-cause diagnostics, training material authoring, and L3 Jira escalation management.',
      ro: 'Opt ani de evoluție, de la operațiuni back-office la mentor L2: diagnoza cauzelor de bază pentru hardware și sisteme de operare, redactarea materialelor de training și gestionarea escaladărilor L3 în Jira.',
      de: 'Acht Jahre Entwicklung vom Back-Office zum L2-Mentor: Root-Cause-Diagnose für Hardware und Betriebssysteme, Erstellung von Schulungsunterlagen und Management von L3-Eskalationen in Jira.',
    },
  },
];

export const publicRepos: RepoHighlight[] = [
  {
    name: 'Python Projects (100 Days)',
    description: {
      en: 'Automation scripts, Pandas and Matplotlib data analysis, Selenium tooling, and Flask utilities built across 100 Days of Code.',
      ro: 'Scripturi de automatizare, analiză de date cu Pandas și Matplotlib, unelte Selenium și utilitare Flask, realizate pe parcursul 100 Days of Code.',
      de: 'Automatisierungsskripte, Datenanalyse mit Pandas und Matplotlib, Selenium-Tooling und Flask-Utilities aus 100 Days of Code.',
    },
    url: 'https://github.com/the-whiz84/Python_Projects',
  },
  {
    name: 'Bash Scripting',
    description: {
      en: 'Linux shell scripting exercises and practical system administration utilities.',
      ro: 'Exerciții de scripting shell pe Linux și utilitare practice de administrare a sistemului.',
      de: 'Übungen zum Linux-Shell-Scripting und praktische Tools für die Systemadministration.',
    },
    url: 'https://github.com/the-whiz84/Bash_Scripting',
  },
  {
    name: 'OrganizeIt',
    description: {
      en: 'Multi-user Flask to-do application backed by PostgreSQL with due-date tracking and task lifecycle management.',
      ro: 'Aplicație Flask de tip to-do, multi-utilizator, cu PostgreSQL, termene limită și gestionarea ciclului de viață al sarcinilor.',
      de: 'Mehrbenutzer-To-do-App mit Flask und PostgreSQL, Fälligkeitsterminen und Aufgaben-Lifecycle-Management.',
    },
    url: 'https://github.com/the-whiz84/Flask-ToDo-App',
  },
  {
    name: 'Capstone Blog',
    description: {
      en: 'Multi-user Flask and SQLAlchemy blog with user registration, login flow, post publishing, and comments.',
      ro: 'Blog multi-utilizator în Flask și SQLAlchemy, cu înregistrare, autentificare, publicare de articole și comentarii.',
      de: 'Mehrbenutzer-Blog mit Flask und SQLAlchemy: Registrierung, Login, Veröffentlichung von Beiträgen und Kommentare.',
    },
    url: 'https://github.com/the-whiz84/Capstone_Blog_Project',
  },
];

export const portfolioArchive: ArchiveEntry[] = [
  {
    label: 'Zero-Dawn v3 (Live)',
    url: 'https://v3.the-whiz.dev',
  },
  {
    label: 'v3 Repo',
    url: 'https://github.com/the-whiz84/zero-dawn-v3',
  },
  {
    label: 'v2 (Flask)',
    url: 'https://github.com/the-whiz84/zero-dawn-v2',
  },
  {
    label: 'v1 (Hugo)',
    url: 'https://github.com/the-whiz84/zero-dawn-v1',
  },
];

const verifyOnCredly: L10n = {
  en: 'Verify on Credly',
  ro: 'Verificare pe Credly',
  de: 'Auf Credly verifizieren',
};

export const certifications: Certification[] = [
  {
    issuer: 'Amazon Web Services',
    title: 'AWS Certified Solutions Architect – Associate',
    linkLabel: verifyOnCredly,
    url: 'https://www.credly.com/badges/c70d8dc4-ebff-4573-b317-cb802b1fbf31/public_url',
  },
  {
    issuer: 'CompTIA',
    title: 'CompTIA Linux+',
    linkLabel: verifyOnCredly,
    url: 'https://www.credly.com/badges/ee106ea6-ba34-440b-9f29-3f2a59239e9d/public_url',
  },
  {
    issuer: 'Udemy',
    title: '100 Days of Code: Complete Python Bootcamp',
    linkLabel: { en: 'View Certificate', ro: 'Afișare certificat', de: 'Zertifikat ansehen' },
    url: 'https://www.udemy.com/certificate/UC-a0f21ccd-9840-4158-8bb3-b2d4f39dac93/',
  },
];

export const newsletter = {
  provider: 'Buttondown',
  username: 'the-whiz',
  url: 'https://buttondown.com/the-whiz',
  actionUrl: 'https://buttondown.com/api/emails/embed-subscribe/the-whiz',
} as const;

// RO and DE readers buy from amazon.de: there is no amazon.ro storefront.
// US Amazon Kindle links carry Amazon Attribution tags (SHDC / HLS - the-whiz-dev).
const shdcKindleAsin = 'B0GYVDX8NT';
const shdcPaperbackAsin = 'B0HTD5288Z';
const shdcKindleAttributionUrl =
  'https://www.amazon.com/dp/B0GYVDX8NT?maas=maas_adg_54BCE5244B5305474DA5B0C0EC585EDA_afap_abs&ref_=aa_maas&tag=maas';
const amazonHref = (asin: string): L10n => ({
  en: `https://www.amazon.com/dp/${asin}`,
  ro: `https://www.amazon.de/dp/${asin}`,
  de: `https://www.amazon.de/dp/${asin}`,
});
const shdcKindleHref: L10n = {
  en: shdcKindleAttributionUrl,
  ro: `https://www.amazon.de/dp/${shdcKindleAsin}`,
  de: `https://www.amazon.de/dp/${shdcKindleAsin}`,
};
const amazonText = (asin: string): L10n => ({
  en: `amazon.com/dp/${asin}`,
  ro: `amazon.de/dp/${asin}`,
  de: `amazon.de/dp/${asin}`,
});
const shdcAmazonLinks: SpecEntryLink[] = [
  {
    href: shdcKindleHref,
    text: amazonText(shdcKindleAsin),
    suffix: same('.'),
    newLine: true,
    before: {
      en: 'Kindle eBook, included in Kindle Unlimited: ',
      ro: 'Ediția Kindle, inclusă în Kindle Unlimited: ',
      de: 'Kindle-E-Book, enthalten in Kindle Unlimited: ',
    },
  },
  {
    href: amazonHref(shdcPaperbackAsin),
    text: amazonText(shdcPaperbackAsin),
    suffix: same('.'),
    newLine: true,
    before: {
      en: '6×9 paperback, 249 pages: ',
      ro: 'Ediție tipărită 6×9, 249 de pagini: ',
      de: 'Taschenbuch (6×9 Zoll), 249 Seiten: ',
    },
  },
];
const hlsKindleAsin = 'B0HV2D5F4Y';
const hlsPaperbackAsin = 'B0HV2MZWJ2';
const hlsKindleAttributionUrl =
  'https://www.amazon.com/dp/B0HV2D5F4Y?maas=maas_adg_602CFA37F2C45CB0BB40ED01A244889F_afap_abs&ref_=aa_maas&tag=maas';
const hlsKindleHref: L10n = {
  en: hlsKindleAttributionUrl,
  ro: `https://www.amazon.de/dp/${hlsKindleAsin}`,
  de: `https://www.amazon.de/dp/${hlsKindleAsin}`,
};
const hlsAmazonLinks: SpecEntryLink[] = [
  {
    href: hlsKindleHref,
    text: amazonText(hlsKindleAsin),
    suffix: same('.'),
    newLine: true,
    before: {
      en: 'Kindle eBook pre-order (releases Jan 4, 2027; included in Kindle Unlimited): ',
      ro: 'Precomandă ediția Kindle (apare pe 4 ian. 2027; inclusă în Kindle Unlimited): ',
      de: 'Kindle-E-Book vorbestellen (erscheint am 4. Jan. 2027; in Kindle Unlimited): ',
    },
  },
  {
    href: amazonHref(hlsPaperbackAsin),
    text: amazonText(hlsPaperbackAsin),
    suffix: same('.'),
    newLine: true,
    before: {
      en: '6×9 paperback, 328 pages (releases Jan 4, 2027): ',
      ro: 'Ediție tipărită 6×9, 328 de pagini (apare pe 4 ian. 2027): ',
      de: 'Taschenbuch (6×9 Zoll), 328 Seiten (erscheint am 4. Jan. 2027): ',
    },
  },
];
const shdcLink: SpecEntryLink = { href: '/shdc', text: same('the-whiz.dev/shdc'), suffix: same('.') };
const hlsLink: SpecEntryLink = { href: '/hls', text: same('the-whiz.dev/hls'), suffix: same('.') };

export const nowMeta = {
  /** Year and month (`YYYY-MM`) of the last /now update, formatted per locale. */
  updatedAt: '2026-12',
  entries: [
    {
      label: { en: 'Work', ro: 'Profesional', de: 'Beruf' },
      detail: {
        en: 'Running automotive HPC infrastructure at Bull Romania—keeping RHEL fleets reliable with Puppet automation, moving servers from RHEL 7.9 to 8.10, and migrating monitoring from MN4DCM to Icinga.',
        ro: 'Operez infrastructură HPC auto la Bull Romania: flote RHEL fiabile prin automatizare Puppet, migrarea serverelor de la RHEL 7.9 la 8.10 și a monitorizării de la MN4DCM la Icinga.',
        de: 'Betrieb von Automotive-HPC-Infrastruktur bei Bull Romania – zuverlässige RHEL-Flotten durch Puppet-Automatisierung, Migration der Server von RHEL 7.9 auf 8.10 und des Monitorings von MN4DCM auf Icinga.',
      },
    },
    {
      label: { en: 'Studying', ro: 'Studiu', de: 'Weiterbildung' },
      detail: {
        en: 'Preparing for AWS Certified DevOps Engineer – Professional alongside practical infrastructure automation and disciplined AI-assisted engineering workflows.',
        ro: 'Mă pregătesc pentru AWS Certified DevOps Engineer – Professional, alături de automatizare practică a infrastructurii și fluxuri de lucru disciplinate, asistate de AI.',
        de: 'Vorbereitung auf die Zertifizierung AWS Certified DevOps Engineer – Professional, begleitet von praktischer Infrastrukturautomatisierung und disziplinierten KI-gestützten Engineering-Workflows.',
      },
    },
    {
      label: { en: 'Publishing', ro: 'Publicații', de: 'Publikationen' },
      detail: {
        // One book per line, each with its companion link once it has one.
        en: 'Book 1, Self-Hosting with Docker Compose, is out on Kindle and in paperback. Labs and errata: ',
        ro: 'Volumul 1, Self-Hosting with Docker Compose, este disponibil pe Kindle și în ediție tipărită. Laboratoare și erată: ',
        de: 'Band 1, Self-Hosting with Docker Compose, ist als Kindle-E-Book und Taschenbuch erschienen. Labs und Errata: ',
      },
      link: shdcLink,
      after: {
        en: '\nBook 2, Hardening Linux Servers, is available for pre-order ahead of its January 4, 2027 release.\nBook 3, on Kubernetes for self-hosters, is in progress and planned for Q2 2027.',
        ro: '\nVolumul 2, Hardening Linux Servers, este disponibil la precomandă înainte de lansarea din 4 ianuarie 2027.\nVolumul 3, despre Kubernetes pentru self-hosting, este în lucru, planificat pentru trimestrul 2 din 2027.\nCărțile sunt în limba engleză.',
        de: '\nBand 2, Hardening Linux Servers, kann vor dem Erscheinungstermin am 4. Januar 2027 vorbestellt werden.\nBand 3 über Kubernetes für Self-Hosting ist in Arbeit und für das zweite Quartal 2027 geplant.\nDie Bücher erscheinen auf Englisch.',
      },
    },
    {
      label: { en: 'Off-Hours', ro: 'Timp liber', de: 'Freizeit' },
      detail: {
        en: 'Linux tinkering, refining local editor and terminal tooling (Zed, Ghostty), and diving into deep videogames.',
        ro: 'Experimente cu Linux, rafinarea uneltelor locale de editor și terminal (Zed, Ghostty) și jocuri video cu profunzime.',
        de: 'Linux-Basteleien, Feinschliff an lokalem Editor- und Terminal-Tooling (Zed, Ghostty) und tiefgründige Videospiele.',
      },
    },
  ] satisfies SpecEntry[],
};

export const colophonEntries: SpecEntry[] = [
  {
    label: same('Framework'),
    detail: {
      en: 'Built with Astro 7 and Tailwind CSS v4. Every page pre-renders as static HTML by default, paired with one edge-cached Server Island for live GitHub activity.',
      ro: 'Construit cu Astro 7 și Tailwind CSS v4. Fiecare pagină este pre-randată implicit ca HTML static, împreună cu un Server Island cache-uit la edge pentru activitatea GitHub live.',
      de: 'Gebaut mit Astro 7 und Tailwind CSS v4. Jede Seite wird standardmäßig als statisches HTML vorgerendert, ergänzt um eine am Edge gecachte Server Island für die Live-GitHub-Aktivität.',
    },
  },
  {
    label: { en: 'Typography', ro: 'Tipografie', de: 'Typografie' },
    detail: {
      en: 'Self-hosted Space Grotesk Variable for display and body copy, paired with IBM Plex Mono for indices, dates, and technical readouts.',
      ro: 'Space Grotesk Variable găzduit local pentru titluri și text, alături de IBM Plex Mono pentru indici, date și afișaje tehnice.',
      de: 'Selbst gehostete Space Grotesk Variable für Überschriften und Fließtext, kombiniert mit IBM Plex Mono für Indizes, Datumsangaben und technische Anzeigen.',
    },
  },
  {
    label: { en: 'Theming', ro: 'Teme', de: 'Farbschema' },
    detail: {
      en: 'Follows your OS and browser prefers-color-scheme automatically with zero first-paint flash, plus an explicit Light/Dark toggle persisted in localStorage.',
      ro: 'Urmează automat setarea prefers-color-scheme a sistemului și a browserului, fără flash la prima randare, plus un comutator explicit luminos/întunecat salvat în localStorage.',
      de: 'Folgt automatisch der prefers-color-scheme-Einstellung von Betriebssystem und Browser, ohne Aufflackern beim ersten Rendern, plus ein expliziter Hell/Dunkel-Schalter, der in localStorage gespeichert wird.',
    },
  },
  {
    label: { en: 'Languages', ro: 'Limbi', de: 'Sprachen' },
    detail: {
      en: 'Available in English, Romanian, and German, with hreflang alternates for each page. Job titles, product names, and book titles stay in English.',
      ro: 'Disponibil în engleză, română și germană, cu alternative hreflang pentru fiecare pagină. Titlurile de post, numele produselor și titlurile cărților rămân în engleză.',
      de: 'Verfügbar auf Englisch, Rumänisch und Deutsch, mit hreflang-Alternativen für jede Seite. Berufsbezeichnungen, Produktnamen und Buchtitel bleiben auf Englisch.',
    },
  },
  {
    label: { en: 'Hosting & Performance', ro: 'Hosting & performanță', de: 'Hosting & Performance' },
    detail: {
      en: 'Deployed on Vercel with Bun, zero heavy client UI runtime, native CSS View Transitions, and cookieless Core Web Vitals via Vercel Speed Insights.',
      ro: 'Publicat pe Vercel cu Bun, fără runtime UI greu pe client, cu View Transitions CSS native și Core Web Vitals fără cookie-uri prin Vercel Speed Insights.',
      de: 'Bereitgestellt auf Vercel mit Bun, ohne schwere Client-UI-Runtime, mit nativen CSS View Transitions und cookielosen Core Web Vitals über Vercel Speed Insights.',
    },
  },
];

export const booksEntries: SpecEntry[] = [
  {
    label: { en: 'The Series', ro: 'Seria', de: 'Die Reihe' },
    detail: {
      en: 'Practical Systems Field Guides: hands-on Linux operations books where every command runs on a live lab server before it goes into print, and every file ships in a public companion repository.',
      ro: 'Practical Systems Field Guides: cărți practice despre operarea sistemelor Linux, în care fiecare comandă rulează pe un server de laborator real înainte de tipar, iar fiecare fișier este publicat într-un repository public însoțitor. Cărțile sunt scrise în limba engleză.',
      de: 'Practical Systems Field Guides: praxisnahe Bücher zum Linux-Betrieb, in denen jeder Befehl vor dem Druck auf einem echten Lab-Server läuft und jede Datei in einem öffentlichen Begleit-Repository bereitsteht. Die Bücher erscheinen auf Englisch.',
    },
  },
  {
    label: { en: 'Book 1, out now', ro: 'Volumul 1, disponibil', de: 'Band 1, erschienen' },
    detail: {
      en: 'Self-Hosting with Docker Compose. Build and operate a private Linux home server with Ubuntu 26.04 LTS, Traefik, Tailscale, and automated backups. Out now on Kindle and in 6×9 paperback.',
      ro: 'Self-Hosting with Docker Compose. Construirea și operarea unui server Linux personal de acasă cu Ubuntu 26.04 LTS, Traefik, Tailscale și backup-uri automate. Disponibilă pe Kindle și în ediție tipărită 6×9.',
      de: 'Self-Hosting with Docker Compose. Aufbau und Betrieb eines privaten Linux-Heimservers mit Ubuntu 26.04 LTS, Traefik, Tailscale und automatisierten Backups. Erhältlich als Kindle-E-Book und Taschenbuch (6×9 Zoll).',
    },
    links: [
      {
        ...shdcLink,
        before: {
          en: ' Companion labs, source archive, and errata: ',
          ro: ' Laboratoare, arhivă sursă și erată: ',
          de: ' Begleit-Labs, Quellarchiv und Errata: ',
        },
      },
      ...shdcAmazonLinks,
    ],
  },
  {
    label: { en: 'Book 2, pre-order', ro: 'Volumul 2, precomandă', de: 'Band 2, Vorbestellung' },
    detail: {
      en: 'Hardening Linux Servers: Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Patching driven by CISA\'s Known Exploited Vulnerabilities catalog, SSH certificates, host firewalls, SELinux and AppArmor confinement, systemd sandboxing, kernel sysctl hardening, auditd and AIDE, and CIS compliance scans.',
      ro: 'Hardening Linux Servers: Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Patching ghidat de catalogul CISA Known Exploited Vulnerabilities, certificate SSH, firewall-uri de host, izolare SELinux și AppArmor, sandboxing systemd, hardening sysctl pentru kernel, auditd și AIDE, plus scanări de conformitate CIS.',
      de: 'Hardening Linux Servers: Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Patchen nach dem CISA-Katalog Known Exploited Vulnerabilities, SSH-Zertifikate, Host-Firewalls, Isolierung mit SELinux und AppArmor, systemd-Sandboxing, Kernel-Härtung per sysctl, auditd und AIDE sowie CIS-Compliance-Scans.',
    },
    links: [
      {
        ...hlsLink,
        before: {
          en: ' Companion labs, source archive, and errata: ',
          ro: ' Laboratoare, arhivă sursă și erată: ',
          de: ' Begleit-Labs, Quellarchiv und Errata: ',
        },
      },
      ...hlsAmazonLinks,
    ],
  },
  {
    label: { en: 'Book 3, Q2 2027', ro: 'Volumul 3, T2 2027', de: 'Band 3, Q2 2027' },
    detail: {
      en: 'Kubernetes for Self-Hosters (working title). Moves the Book 1 Compose stack onto a three-node k3s cluster you own, on any hypervisor or VPS: persistent storage, secrets, and stateful databases first, then metrics and log pipelines, cluster backups with tested restore drills, and incident response.',
      ro: 'Kubernetes for Self-Hosters (titlu provizoriu). Mută stack-ul Compose din volumul 1 pe un cluster k3s cu trei noduri, pe orice hypervisor sau VPS: mai întâi stocare persistentă, secrete și baze de date cu stare, apoi pipeline-uri de metrici și loguri, backup-uri de cluster cu teste de restaurare și răspuns la incidente.',
      de: 'Kubernetes for Self-Hosters (Arbeitstitel). Überführt den Compose-Stack aus Band 1 auf einen eigenen k3s-Cluster mit drei Knoten, auf beliebigem Hypervisor oder VPS: zuerst persistenter Speicher, Secrets und zustandsbehaftete Datenbanken, dann Metrik- und Log-Pipelines, Cluster-Backups mit getesteten Wiederherstellungsübungen und Incident Response.',
    },
  },
];

const shdcRepoUrl = 'https://github.com/the-whiz84/self-hosting-docker-compose-labs';
const shdcCloneCommand = 'git clone https://github.com/the-whiz84/self-hosting-docker-compose-labs.git ~/shdc-labs';
const shdcTestedOn =
  'Ubuntu 26.04.1 LTS, Docker Engine 29.10.1, Docker Compose v5.8.0, Traefik v3.7.19, Tailscale v1.104.7, Restic v0.20.0, PostgreSQL 18.7';

export const shdcEntries: SpecEntry[] = [
  {
    label: { en: 'The Book', ro: 'Cartea', de: 'Das Buch' },
    detail: {
      en: 'Self-Hosting with Docker Compose: Build and Operate a Private Linux Home Server with Ubuntu 26.04 LTS, Traefik, Tailscale, and Automated Backups. Book 1 of the Practical Systems Field Guides, available on Kindle and in 6×9 paperback.',
      ro: 'Self-Hosting with Docker Compose: Build and Operate a Private Linux Home Server with Ubuntu 26.04 LTS, Traefik, Tailscale, and Automated Backups. Volumul 1 din seria Practical Systems Field Guides, disponibil pe Kindle și în ediție tipărită 6×9. Cartea este în limba engleză.',
      de: 'Self-Hosting with Docker Compose: Build and Operate a Private Linux Home Server with Ubuntu 26.04 LTS, Traefik, Tailscale, and Automated Backups. Band 1 der Reihe Practical Systems Field Guides, erhältlich als Kindle-E-Book und Taschenbuch (6×9 Zoll). Das Buch erscheint auf Englisch.',
    },
    links: shdcAmazonLinks,
  },
  {
    label: { en: 'Lab Repository', ro: 'Repository laboratoare', de: 'Lab-Repository' },
    detail: {
      en: 'Every Docker Compose file, systemd unit, configuration file, and verification script from Chapters 1 through 11, tagged v1.0 to match the first edition: ',
      ro: 'Fiecare fișier Docker Compose, unitate systemd, fișier de configurare și script de verificare din capitolele 1–11, cu tag-ul v1.0, corespunzător primei ediții: ',
      de: 'Alle Docker-Compose-Dateien, systemd-Units, Konfigurationsdateien und Prüfskripte aus den Kapiteln 1 bis 11, getaggt als v1.0 passend zur ersten Auflage: ',
    },
    link: { href: shdcRepoUrl, text: same('self-hosting-docker-compose-labs'), suffix: same('.') },
  },
  {
    label: { en: 'Source Archive', ro: 'Arhivă sursă', de: 'Quellarchiv' },
    detail: {
      en: 'For servers without Git, download the latest companion files as a single ',
      ro: 'Pentru servere fără Git, cele mai recente fișiere ale laboratoarelor sunt disponibile ca o singură ',
      de: 'Für Server ohne Git stehen die aktuellsten Begleitdateien als einzelnes ',
    },
    link: {
      href: `${shdcRepoUrl}/archive/refs/heads/main.zip`,
      text: { en: 'ZIP archive', ro: 'arhivă ZIP', de: 'ZIP-Archiv' },
      suffix: { en: '.', ro: '.', de: ' zum Download bereit.' },
    },
  },
  {
    label: { en: 'Clone', ro: 'Clonare', de: 'Klonen' },
    detail: {
      en: `Same command as Chapter 1: ${shdcCloneCommand}`,
      ro: `Aceeași comandă ca în capitolul 1: ${shdcCloneCommand}`,
      de: `Derselbe Befehl wie in Kapitel 1: ${shdcCloneCommand}`,
    },
  },
  {
    label: { en: 'Tested On', ro: 'Testat pe', de: 'Getestet mit' },
    detail: {
      en: `${shdcTestedOn}, and Valkey 9.2.0.`,
      ro: `${shdcTestedOn} și Valkey 9.2.0.`,
      de: `${shdcTestedOn} und Valkey 9.2.0.`,
    },
  },
  {
    label: { en: 'Errata', ro: 'Erată', de: 'Errata' },
    detail: {
      en: 'No corrections published yet. Fixes land here and in the repository README. Found an error in the book or a lab? Email ',
      ro: 'Nicio corectură publicată încă. Corecturile apar aici și în README-ul repository-ului. Erorile din carte sau din laboratoare pot fi raportate la ',
      de: 'Bisher keine Korrekturen veröffentlicht. Korrekturen erscheinen hier und in der README des Repositorys. Fehler im Buch oder in einem Lab? E-Mail an ',
    },
    link: { href: `mailto:${profile.email}`, text: same(profile.email), suffix: same('.') },
  },
  {
    label: { en: 'License', ro: 'Licență', de: 'Lizenz' },
    detail: {
      en: 'Lab scripts, configuration files, and templates are MIT licensed. The book text and diagrams remain under copyright.',
      ro: 'Scripturile de laborator, fișierele de configurare și șabloanele sunt sub licență MIT. Textul cărții și diagramele rămân protejate de drepturi de autor.',
      de: 'Lab-Skripte, Konfigurationsdateien und Vorlagen stehen unter der MIT-Lizenz. Buchtext und Diagramme bleiben urheberrechtlich geschützt.',
    },
  },
];

const hlsRepoUrl = 'https://github.com/the-whiz84/hardening-linux-servers-labs';
const hlsCloneCommand = 'git clone https://github.com/the-whiz84/hardening-linux-servers-labs.git ~/hls-labs';
const hlsTestedOn =
  'RHEL 10.3 (kernel 6.12.0-264.24.1.el10_3) and Ubuntu 26.04.1 LTS (kernel 7.0.0-44), with OpenSSH 9.9p1 and 10.2p1, firewalld 2.4.3, nftables 1.1.5 and 1.1.6, SELinux policy 42.1.27, AppArmor 5.0.2, systemd 257 and 259, audit 4.2.1 and 4.1.2, AIDE 0.19.2, and OpenSCAP 1.4.6 and 1.4.3';

export const hlsEntries: SpecEntry[] = [
  {
    label: { en: 'The Book', ro: 'Cartea', de: 'Das Buch' },
    detail: {
      en: 'Hardening Linux Servers: Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Book 2 of the Practical Systems Field Guides, releasing January 4, 2027 on Kindle (pre-order live) and in 6×9 paperback.',
      ro: 'Hardening Linux Servers: Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Volumul 2 din seria Practical Systems Field Guides, cu lansare pe 4 ianuarie 2027 pe Kindle (precomandă disponibilă) și în ediție tipărită 6×9. Cartea este în limba engleză.',
      de: 'Hardening Linux Servers: Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Band 2 der Reihe Practical Systems Field Guides, erscheint am 4. Januar 2027 als Kindle-E-Book (Vorbestellung aktiv) und Taschenbuch (6×9 Zoll). Das Buch erscheint auf Englisch.',
    },
    links: hlsAmazonLinks,
  },
  {
    label: { en: 'Lab Repository', ro: 'Repository laboratoare', de: 'Lab-Repository' },
    detail: {
      en: 'Every verification script, hardening drop-in, systemd unit, and configuration template from Chapters 1 through 14, for RHEL 10 and Ubuntu 26.04 LTS, tagged v1.0 to match the first edition: ',
      ro: 'Fiecare script de verificare, drop-in de hardening, unitate systemd și șablon de configurare din capitolele 1–14, pentru RHEL 10 și Ubuntu 26.04 LTS, cu tag-ul v1.0, corespunzător primei ediții: ',
      de: 'Alle Prüfskripte, Härtungs-Drop-ins, systemd-Units und Konfigurationsvorlagen aus den Kapiteln 1 bis 14, für RHEL 10 und Ubuntu 26.04 LTS, getaggt als v1.0 passend zur ersten Auflage: ',
    },
    link: { href: hlsRepoUrl, text: same('hardening-linux-servers-labs'), suffix: same('.') },
  },
  {
    label: { en: 'Source Archive', ro: 'Arhivă sursă', de: 'Quellarchiv' },
    detail: {
      en: 'For isolated servers without Git, download the latest companion files as a single ',
      ro: 'Pentru servere izolate, fără Git, cele mai recente fișiere ale laboratoarelor sunt disponibile ca o singură ',
      de: 'Für isolierte Server ohne Git stehen die aktuellsten Begleitdateien als einzelnes ',
    },
    link: {
      href: `${hlsRepoUrl}/archive/refs/heads/main.zip`,
      text: { en: 'ZIP archive', ro: 'arhivă ZIP', de: 'ZIP-Archiv' },
      suffix: { en: '.', ro: '.', de: ' zum Download bereit.' },
    },
  },
  {
    label: { en: 'Clone', ro: 'Clonare', de: 'Klonen' },
    detail: {
      en: `Same command as Chapter 1: ${hlsCloneCommand}`,
      ro: `Aceeași comandă ca în capitolul 1: ${hlsCloneCommand}`,
      de: `Derselbe Befehl wie in Kapitel 1: ${hlsCloneCommand}`,
    },
  },
  {
    label: { en: 'References', ro: 'Referințe', de: 'Quellen' },
    detail: {
      en: 'Every CVE advisory, directive, and report cited in the book, as clickable links for paperback readers: ',
      ro: 'Fiecare aviz CVE, directivă și raport citat în carte, ca linkuri pentru cititorii ediției tipărite: ',
      de: 'Alle im Buch zitierten CVE-Hinweise, Richtlinien und Berichte als anklickbare Links für Leser der Taschenbuchausgabe: ',
    },
    link: { href: `${hlsRepoUrl}/blob/main/REFERENCES.md`, text: same('REFERENCES.md'), suffix: same('.') },
  },
  {
    label: { en: 'Tested On', ro: 'Testat pe', de: 'Getestet mit' },
    detail: {
      en: `${hlsTestedOn}.`,
      ro: `${hlsTestedOn.replace(/, and /g, ' și ').replace(/ and /g, ' și ').replace(/, with /, ', cu ')}.`,
      de: `${hlsTestedOn.replace(/, and /g, ' und ').replace(/ and /g, ' und ').replace(/, with /, ', mit ')}.`,
    },
  },
  {
    label: { en: 'Errata', ro: 'Erată', de: 'Errata' },
    detail: {
      en: 'No corrections published yet. Fixes land here and in the repository README. Found an error in the book or a lab? Email ',
      ro: 'Nicio corectură publicată încă. Corecturile apar aici și în README-ul repository-ului. Erorile din carte sau din laboratoare pot fi raportate la ',
      de: 'Bisher keine Korrekturen veröffentlicht. Korrekturen erscheinen hier und in der README des Repositorys. Fehler im Buch oder in einem Lab? E-Mail an ',
    },
    link: { href: `mailto:${profile.email}`, text: same(profile.email), suffix: same('.') },
  },
  {
    label: { en: 'License', ro: 'Licență', de: 'Lizenz' },
    detail: {
      en: 'Lab scripts, configuration files, and templates are MIT licensed. The book text and diagrams remain under copyright.',
      ro: 'Scripturile de laborator, fișierele de configurare și șabloanele sunt sub licență MIT. Textul cărții și diagramele rămân protejate de drepturi de autor.',
      de: 'Lab-Skripte, Konfigurationsdateien und Vorlagen stehen unter der MIT-Lizenz. Buchtext und Diagramme bleiben urheberrechtlich geschützt.',
    },
  },
];

export const privacyEntries: SpecEntry[] = [
  {
    label: { en: 'No Cookies / Ads', ro: 'Fără cookie-uri/reclame', de: 'Keine Cookies / Werbung' },
    detail: {
      en: 'This website does not set advertising cookies, run third-party marketing trackers, or build personal visitor profiles.',
      ro: 'Acest site nu setează cookie-uri publicitare, nu rulează trackere de marketing ale terților și nu creează profiluri personale ale vizitatorilor.',
      de: 'Diese Website setzt keine Werbe-Cookies, nutzt keine Marketing-Tracker von Drittanbietern und erstellt keine persönlichen Besucherprofile.',
    },
  },
  {
    label: { en: 'Performance', ro: 'Performanță', de: 'Performance' },
    detail: {
      en: 'Uses Vercel Speed Insights to collect anonymous, cookieless Core Web Vitals (page load latency and responsiveness metrics) to monitor site reliability.',
      ro: 'Folosește Vercel Speed Insights pentru a colecta, anonim și fără cookie-uri, Core Web Vitals (metrici de latență la încărcarea paginii și de reactivitate), în scopul monitorizării fiabilității site-ului.',
      de: 'Nutzt Vercel Speed Insights, um anonyme, cookielose Core Web Vitals (Metriken zu Ladezeit und Reaktionsfähigkeit) zur Überwachung der Zuverlässigkeit der Website zu erfassen.',
    },
  },
  {
    label: { en: 'Local Storage', ro: 'Stocare locală', de: 'Lokaler Speicher' },
    detail: {
      en: 'Only your optional Light/Dark theme override is stored locally in browser storage (tw-theme) so the site remembers your preference across visits.',
      ro: 'Doar preferința opțională de temă luminoasă/întunecată este salvată local, în stocarea browserului (tw-theme), pentru ca site-ul să o rețină între vizite.',
      de: 'Lediglich Ihre optionale Hell/Dunkel-Einstellung wird lokal im Browser-Speicher (tw-theme) abgelegt, damit die Website Ihre Präferenz bei späteren Besuchen beibehält.',
    },
  },
  {
    label: { en: 'Outbound Links', ro: 'Linkuri externe', de: 'Externe Links' },
    detail: {
      en: 'Some links to Amazon include Amazon Attribution query parameters to measure book clicks and sales in aggregate. These are plain outbound URLs that set no cookies and run no scripts on this site; once followed, Amazon\'s own privacy notice applies.',
      ro: 'Unele linkuri către Amazon conțin parametri Amazon Attribution pentru a măsura agregat clicurile și vânzările de cărți. Aceștia sunt simpli parametri URL externi care nu setează cookie-uri și nu rulează scripturi pe acest site; după accesare se aplică politica de confidențialitate Amazon.',
      de: 'Einige Links zu Amazon enthalten Amazon-Attribution-Parameter, um Klicks und Buchverkäufe aggregiert zu messen. Es handelt sich um reine ausgehende URLs, die auf dieser Website keine Cookies setzen und keine Skripte ausführen; nach dem Wechsel gilt die Datenschutzerklärung von Amazon.',
    },
  },
  {
    label: same('Newsletter'),
    detail: {
      en: 'Subscribing to book updates and lab errata submits your email address directly to Buttondown (double opt-in). Your address is used solely for occasional book releases and corrections and is never sold or shared. You can unsubscribe via the link in any email or request deletion at ',
      ro: 'Abonarea la actualizări despre cărți și erate trimite adresa de e-mail direct către Buttondown (cu confirmare dublă). Adresa este folosită exclusiv pentru anunțuri despre cărți și corecturi și nu este vândută sau distribuită. Dezabonarea se face din linkul inclus în fiecare e-mail, iar ștergerea datelor poate fi solicitată la ',
      de: 'Bei der Anmeldung für Buch-Updates und Errata wird Ihre E-Mail-Adresse direkt an Buttondown übermittelt (Double-Opt-in). Ihre Adresse wird ausschließlich für gelegentliche Buchveröffentlichungen und Korrekturen verwendet und weder verkauft noch weitergegeben. Sie können sich über den Link in jeder E-Mail abmelden oder die Löschung per E-Mail an ',
    },
    link: {
      href: `mailto:${profile.email}`,
      text: same(profile.email),
      suffix: { en: '.', ro: '.', de: ' anfordern.' },
    },
  },
  {
    label: { en: 'Contact', ro: 'Contact', de: 'Kontakt' },
    detail: {
      en: 'Questions about this policy can be sent to ',
      ro: 'Întrebările despre această politică pot fi trimise la ',
      de: 'Fragen zu dieser Datenschutzerklärung richten Sie bitte an ',
    },
    link: {
      href: `mailto:${profile.email}`,
      text: same(profile.email),
      suffix: same('.'),
    },
  },
];
