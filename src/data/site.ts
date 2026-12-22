import { same, type L10n, type RoutePath } from '../i18n/locales';
import { ui } from '../i18n/ui';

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

export interface Job {
  role: L10n;
  period: L10n;
  organization: L10n;
  summary: L10n;
}

export interface Project {
  name: string;
  description: L10n;
  url: string;
}

export interface TextLink {
  text: L10n;
  url: string;
}

export interface SpecEntryLink {
  href: string;
  text: L10n;
  suffix?: L10n;
}

interface Book {
  title: string;
  companion: '/shdc' | '/hls';
  labsUrl: string;
  /** Release line under the cover on the home page. */
  release: L10n;
  action: L10n;
  amazon: L10n;
  formats: L10n;
}

export interface SpecEntry {
  label: L10n;
  detail: L10n;
  command?: { caption: L10n; text: string };
  link?: SpecEntryLink;
  book?: Book;
  heading?: string;
  /** Text rendered after the links; `\n` starts a new line. */
  after?: L10n;
}

export const profile = {
  name: 'Radu Chiriac',
  handle: 'The-Whiz',
  domain: 'the-whiz.dev',
  role: 'HPC & Linux Infrastructure Engineer',
  lead: {
    en: "I look after Red Hat servers for a German carmaker's HPC project, and I write books about running Linux servers of your own.",
    ro: 'Mă ocup de serverele Red Hat din proiectul HPC al unui producător auto german și scriu cărți despre administrarea unui server Linux propriu.',
    de: 'Ich betreue Red-Hat-Server für das HPC-Projekt eines deutschen Autoherstellers und schreibe Bücher über den Betrieb eigener Linux-Server.',
  },
  email: 'radu@the-whiz.dev',
  resumeUrl: { en: '/files/Resume.pdf', ro: '/files/CV.pdf', de: '/files/Lebenslauf.pdf' },
  githubUsername: 'the-whiz84',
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

export const jobs: Job[] = [
  {
    role: same('HPC Technical Engineer'),
    period: { en: '2022 to now', ro: 'din 2022', de: 'seit 2022' },
    organization: {
      en: 'Bull Romania, before that Eviden and Atos',
      ro: 'Bull Romania, înainte Eviden și Atos',
      de: 'Bull Romania, davor Eviden und Atos',
    },
    summary: {
      en: "I configure and patch the RHEL servers of a German carmaker's HPC project with Puppet. I moved servers from RHEL 7.9 to 8.10, monitoring from Fujitsu MN4DCM to Icinga, and clusters from RHV to vSphere.",
      ro: 'Configurez și actualizez cu Puppet serverele RHEL din proiectul HPC al unui producător auto german. Am migrat servere de la RHEL 7.9 la 8.10, monitorizarea de la Fujitsu MN4DCM la Icinga și clustere de la RHV la vSphere.',
      de: 'Ich konfiguriere und patche mit Puppet die RHEL-Server im HPC-Projekt eines deutschen Autoherstellers. Ich habe Server von RHEL 7.9 auf 8.10 umgestellt, das Monitoring von Fujitsu MN4DCM auf Icinga und Cluster von RHV auf vSphere.',
    },
  },
  {
    role: same('Technical Support Engineer, Okta'),
    period: { en: '2020 to 2022', ro: '2020–2022', de: '2020–2022' },
    organization: same('CGS Romania'),
    summary: {
      en: 'I fixed escalated tickets on single sign-on, MFA, SAML, OIDC, SCIM and Okta Access Gateway.',
      ro: 'Am rezolvat tichete escaladate despre single sign-on, MFA, SAML, OIDC, SCIM și Okta Access Gateway.',
      de: 'Ich habe eskalierte Tickets zu Single Sign-on, MFA, SAML, OIDC, SCIM und Okta Access Gateway gelöst.',
    },
  },
  {
    role: { en: 'Support, then L2 mentor', ro: 'Suport, apoi mentor L2', de: 'Support, dann L2-Mentor' },
    period: { en: '2012 to 2020', ro: '2012–2020', de: '2012–2020' },
    organization: {
      en: 'CGS Romania, for Sprint, Lenovo and Dell',
      ro: 'CGS Romania, pentru Sprint, Lenovo și Dell',
      de: 'CGS Romania, für Sprint, Lenovo und Dell',
    },
    summary: {
      en: 'I started in back office. I ended up mentoring Dell support engineers, writing their training material and managing escalations to Level 3.',
      ro: 'Am început în back office. Am ajuns mentor pentru echipa de suport Dell, am scris materialele de training și am gestionat escaladările către nivelul 3.',
      de: 'Angefangen habe ich im Backoffice. Am Ende war ich Mentor für das Dell-Support-Team, habe die Schulungsunterlagen geschrieben und Eskalationen an Level 3 betreut.',
    },
  },
];

export const projects: Project[] = [
  {
    name: 'Python Projects (100 Days)',
    description: {
      en: 'Automation scripts, data analysis with Pandas and Matplotlib, Selenium tools and Flask apps from the 100 Days of Code course.',
      ro: 'Scripturi de automatizare, analiză de date cu Pandas și Matplotlib, unelte Selenium și aplicații Flask din cursul 100 Days of Code.',
      de: 'Automatisierungsskripte, Datenanalyse mit Pandas und Matplotlib, Selenium-Tools und Flask-Apps aus dem Kurs 100 Days of Code.',
    },
    url: 'https://github.com/the-whiz84/Python_Projects',
  },
  {
    name: 'Bash Scripting',
    description: {
      en: 'Shell scripting exercises and small tools for administering Linux systems.',
      ro: 'Exerciții de shell scripting și unelte mici pentru administrarea sistemelor Linux.',
      de: 'Übungen zum Shell-Scripting und kleine Tools für die Administration von Linux-Systemen.',
    },
    url: 'https://github.com/the-whiz84/Bash_Scripting',
  },
  {
    name: 'OrganizeIt',
    description: {
      en: 'A to-do app in Flask and PostgreSQL, with user accounts and due dates.',
      ro: 'O aplicație to-do în Flask și PostgreSQL, cu conturi de utilizator și termene limită.',
      de: 'Eine To-do-App mit Flask und PostgreSQL, mit Benutzerkonten und Fälligkeitsterminen.',
    },
    url: 'https://github.com/the-whiz84/Flask-ToDo-App',
  },
  {
    name: 'Capstone Blog',
    description: {
      en: 'A blog in Flask and SQLAlchemy, with registration, login, posts and comments.',
      ro: 'Un blog în Flask și SQLAlchemy, cu înregistrare, autentificare, articole și comentarii.',
      de: 'Ein Blog mit Flask und SQLAlchemy, mit Registrierung, Login, Beiträgen und Kommentaren.',
    },
    url: 'https://github.com/the-whiz84/Capstone_Blog_Project',
  },
];

export const earlierSites: TextLink[] = [
  { text: { en: 'v3, still online', ro: 'v3, încă online', de: 'v3, noch online' }, url: 'https://v3.the-whiz.dev' },
  { text: { en: 'v3 source', ro: 'codul v3', de: 'v3-Quellcode' }, url: 'https://github.com/the-whiz84/zero-dawn-v3' },
  { text: same('v2 (Flask)'), url: 'https://github.com/the-whiz84/zero-dawn-v2' },
  { text: same('v1 (Hugo)'), url: 'https://github.com/the-whiz84/zero-dawn-v1' },
];

const siteUrl = `https://${profile.domain}`;
const person = { '@type': 'Person', name: profile.name, url: siteUrl };

export const personSchema = {
  ...person,
  alternateName: profile.handle,
  jobTitle: profile.role,
  worksFor: { '@type': 'Organization', name: 'Bull Romania' },
  sameAs: socials.map((social) => social.url),
};

export const newsletter = {
  provider: 'Buttondown',
  username: 'the-whiz',
  url: 'https://buttondown.com/the-whiz',
  actionUrl: 'https://buttondown.com/api/emails/embed-subscribe/the-whiz',
} as const;

// Both formats share one listing. Keep the US attribution URL intact.
const listing = (us: string, asin: string): L10n => ({
  en: us,
  ro: `https://www.amazon.de/dp/${asin}`,
  de: `https://www.amazon.de/dp/${asin}`,
});

export const shdc: Book = {
  title: 'Self-Hosting with Docker Compose',
  companion: '/shdc',
  labsUrl: 'https://github.com/the-whiz84/self-hosting-docker-compose-labs',
  release: {
    en: 'Out now on Kindle and in paperback',
    ro: 'Disponibilă pe Kindle și în ediție tipărită, în engleză',
    de: 'Als Kindle-E-Book und Taschenbuch erhältlich, auf Englisch',
  },
  action: ui.books.amazon,
  amazon: listing(
    'https://www.amazon.com/dp/B0GYVDX8NT?maas=maas_adg_54BCE5244B5305474DA5B0C0EC585EDA_afap_abs&ref_=aa_maas&tag=maas',
    'B0GYVDX8NT',
  ),
  formats: {
    en: 'Kindle Unlimited and 6×9 paperback (249 pages)',
    ro: 'Kindle Unlimited și ediție tipărită 6×9 (249 de pagini)',
    de: 'Kindle Unlimited und Taschenbuch (6×9 Zoll, 249 Seiten)',
  },
};

export const hls: Book = {
  title: 'Hardening Linux Servers',
  companion: '/hls',
  labsUrl: 'https://github.com/the-whiz84/hardening-linux-servers-labs',
  release: {
    en: 'January 4, 2027, on Kindle and in paperback',
    ro: '4 ianuarie 2027, pe Kindle și în ediție tipărită, în engleză',
    de: '4. Januar 2027, als Kindle-E-Book und Taschenbuch, auf Englisch',
  },
  action: ui.books.preorder,
  amazon: listing(
    'https://www.amazon.com/dp/B0HV2D5F4Y?maas=maas_adg_602CFA37F2C45CB0BB40ED01A244889F_afap_abs&ref_=aa_maas&tag=maas',
    'B0HV2D5F4Y',
  ),
  formats: {
    en: 'January 4, 2027. Kindle Unlimited and 6×9 paperback (328 pages)',
    ro: '4 ianuarie 2027. Kindle Unlimited și ediție tipărită 6×9 (328 de pagini)',
    de: '4. Januar 2027. Kindle Unlimited und Taschenbuch (6×9 Zoll, 328 Seiten)',
  },
};

/** Lines from the lab repository, copied as they are. Update them with the file. */
export const restoreDrill = {
  path: '07-backups/restore-drill.sh',
  url: `${shdc.labsUrl}/blob/main/07-backups/restore-drill.sh`,
  steps: [
    {
      code: `echo "=== Restore latest snapshot to $TARGET ==="
restic restore latest --target "$TARGET"`,
      note: {
        en: 'Restore for real, into an empty folder. A backup job that exits with 0 has only shown that it ran.',
        ro: 'Restaurare reală, într-un dosar gol. Un backup care se încheie cu codul 0 arată doar că a rulat.',
        de: 'Wirklich wiederherstellen, in einen leeren Ordner. Ein Backup-Job, der mit 0 endet, zeigt nur, dass er gelaufen ist.',
      },
    },
    {
      code: `echo "=== Verify restored stack files and DB dump ==="
ls -lh "$TARGET/srv/backups/staging"
test -s "$TARGET/srv/backups/staging/miniflux.pg.dump"`,
      note: {
        en: 'test -s fails if the database dump is missing or empty, and set -e at the top of the script stops the drill there.',
        ro: 'test -s eșuează dacă dump-ul bazei de date lipsește sau este gol, iar set -e de la începutul scriptului oprește testul acolo.',
        de: 'test -s schlägt fehl, wenn der Datenbank-Dump fehlt oder leer ist, und set -e am Anfang des Skripts bricht den Test dort ab.',
      },
    },
    {
      code: `echo "=== Verify Restic repository integrity (read 5% data) ==="
restic check --read-data-subset=5%`,
      note: {
        en: 'Read back 5% of the stored data. That is quick enough to repeat often.',
        ro: 'Se citesc înapoi 5% din datele stocate. Durează puțin, deci testul se poate repeta des.',
        de: '5 % der gespeicherten Daten zurücklesen. Das geht schnell genug, um es oft zu wiederholen.',
      },
    },
  ],
} satisfies { path: string; url: string; steps: { code: string; note: L10n }[] };

/** Last paragraph of the home page. `{name}` marks where each link goes. */
export const credentials = {
  text: {
    en: 'I hold {aws} and {linux}. Every file from the books is public: the {shdc} and the {hls}.',
    ro: 'Am certificările {aws} și {linux}. Toate fișierele din cărți sunt publice: {shdc} și {hls}.',
    de: 'Ich habe die Zertifikate {aws} und {linux}. Alle Dateien aus den Büchern sind öffentlich: die {shdc} und die {hls}.',
  } satisfies L10n,
  links: {
    aws: {
      text: same('AWS Certified Solutions Architect Associate'),
      url: 'https://www.credly.com/badges/c70d8dc4-ebff-4573-b317-cb802b1fbf31/public_url',
    },
    linux: {
      text: same('CompTIA Linux+'),
      url: 'https://www.credly.com/badges/ee106ea6-ba34-440b-9f29-3f2a59239e9d/public_url',
    },
    shdc: {
      text: { en: 'self-hosting labs', ro: 'laboratoarele de self-hosting', de: 'Self-Hosting-Labs' },
      url: shdc.labsUrl,
    },
    hls: {
      text: { en: 'hardening labs', ro: 'laboratoarele de hardening', de: 'Hardening-Labs' },
      url: hls.labsUrl,
    },
  } as Record<string, TextLink>,
};

const bookSchema = (book: Book, position: number, pages: number) => ({
  '@type': 'Book',
  name: book.title,
  author: person,
  inLanguage: 'en',
  numberOfPages: pages,
  url: `${siteUrl}${book.companion}`,
  image: `${siteUrl}/covers${book.companion}.webp`,
  isPartOf: { '@type': 'BookSeries', name: 'Practical Systems Field Guides' },
  position,
});

export const shdcSchema = bookSchema(shdc, 1, 249);
export const hlsSchema = { ...bookSchema(hls, 2, 328), datePublished: '2027-01-04' };

const shdcLink: SpecEntryLink = { href: shdc.companion, text: same('the-whiz.dev/shdc'), suffix: same('.') };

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
    label: { en: 'Home Page', ro: 'Prima pagină', de: 'Startseite' },
    detail: {
      en: 'The two books come first, then live GitHub activity, then a backup script copied as is from the public labs. Work and projects follow as plain lists.',
      ro: 'Întâi cele două cărți, apoi activitatea GitHub live, apoi un script de backup copiat neschimbat din laboratoarele publice. Urmează experiența și proiectele, ca liste simple.',
      de: 'Zuerst die beiden Bücher, dann die Live-Aktivität auf GitHub, dann ein Backup-Skript, unverändert aus den öffentlichen Labs übernommen. Danach folgen Berufserfahrung und Projekte als einfache Listen.',
    },
  },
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
      en: 'Self-hosted Space Grotesk Variable for display and body copy, paired with IBM Plex Mono for navigation, dates, labels, and code.',
      ro: 'Space Grotesk Variable găzduit local pentru titluri și text, alături de IBM Plex Mono pentru navigare, date calendaristice, etichete și cod.',
      de: 'Selbst gehostete Space Grotesk Variable für Überschriften und Fließtext, kombiniert mit IBM Plex Mono für Navigation, Datumsangaben, Beschriftungen und Code.',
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
      en: 'Deployed on Vercel with Bun, zero heavy client UI runtime, native CSS View Transitions, and cookieless Core Web Vitals via Vercel Speed Insights. Cloudflare sits in front of it and checks for bots.',
      ro: 'Publicat pe Vercel cu Bun, fără runtime UI greu pe client, cu View Transitions CSS native și Core Web Vitals fără cookie-uri prin Vercel Speed Insights. În fața lui, Cloudflare verifică traficul de boți.',
      de: 'Bereitgestellt auf Vercel mit Bun, ohne schwere Client-UI-Runtime, mit nativen CSS View Transitions und cookielosen Core Web Vitals über Vercel Speed Insights. Davor prüft Cloudflare auf Bots.',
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
      en: 'Build and operate a private Linux home server with Ubuntu 26.04 LTS, Traefik, Tailscale, and automated backups. Out now on Kindle and in 6×9 paperback.',
      ro: 'Construirea și operarea unui server Linux personal de acasă cu Ubuntu 26.04 LTS, Traefik, Tailscale și backup-uri automate. Disponibilă pe Kindle și în ediție tipărită 6×9.',
      de: 'Aufbau und Betrieb eines privaten Linux-Heimservers mit Ubuntu 26.04 LTS, Traefik, Tailscale und automatisierten Backups. Erhältlich als Kindle-E-Book und Taschenbuch (6×9 Zoll).',
    },
    book: shdc,
  },
  {
    label: { en: 'Book 2, pre-order', ro: 'Volumul 2, precomandă', de: 'Band 2, Vorbestellung' },
    detail: {
      en: 'Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Patching driven by CISA\'s Known Exploited Vulnerabilities catalog, SSH certificates, host firewalls, SELinux and AppArmor confinement, systemd sandboxing, kernel sysctl hardening, auditd and AIDE, and CIS compliance scans.',
      ro: 'Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Patching ghidat de catalogul CISA Known Exploited Vulnerabilities, certificate SSH, firewall-uri de host, izolare SELinux și AppArmor, sandboxing systemd, hardening sysctl pentru kernel, auditd și AIDE, plus scanări de conformitate CIS.',
      de: 'Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Patchen nach dem CISA-Katalog Known Exploited Vulnerabilities, SSH-Zertifikate, Host-Firewalls, Isolierung mit SELinux und AppArmor, systemd-Sandboxing, Kernel-Härtung per sysctl, auditd und AIDE sowie CIS-Compliance-Scans.',
    },
    book: hls,
  },
  {
    heading: 'Kubernetes for Self-Hosters',
    label: { en: 'Book 3, Q2 2027', ro: 'Volumul 3, T2 2027', de: 'Band 3, Q2 2027' },
    detail: {
      en: 'Working title. Moves the Book 1 Compose stack onto a three-node k3s cluster you own, on any hypervisor or VPS: persistent storage, secrets, and stateful databases first, then metrics and log pipelines, cluster backups with tested restore drills, and incident response.',
      ro: 'Titlu provizoriu. Mută stack-ul Compose din volumul 1 pe un cluster k3s cu trei noduri, pe orice hypervisor sau VPS: mai întâi stocare persistentă, secrete și baze de date cu stare, apoi pipeline-uri de metrici și loguri, backup-uri de cluster cu teste de restaurare și răspuns la incidente.',
      de: 'Arbeitstitel. Überführt den Compose-Stack aus Band 1 auf einen eigenen k3s-Cluster mit drei Knoten, auf beliebigem Hypervisor oder VPS: zuerst persistenter Speicher, Secrets und zustandsbehaftete Datenbanken, dann Metrik- und Log-Pipelines, Cluster-Backups mit getesteten Wiederherstellungsübungen und Incident Response.',
    },
  },
];

const cloneEntry = (repoUrl: string, directory: string, detail: L10n): SpecEntry => ({
  label: { en: 'Clone', ro: 'Clonare', de: 'Klonen' },
  detail,
  command: {
    caption: { en: 'Chapter 1', ro: 'Capitolul 1', de: 'Kapitel 1' },
    text: `git clone ${repoUrl}.git ${directory}`,
  },
});

const shdcTestedOn =
  'Ubuntu 26.04.1 LTS, Docker Engine 29.10.1, Docker Compose v5.8.0, Traefik v3.7.19, Tailscale v1.104.7, Restic v0.20.0, PostgreSQL 18.7';

export const shdcEntries: SpecEntry[] = [
  {
    label: { en: 'The Book', ro: 'Cartea', de: 'Das Buch' },
    detail: {
      en: 'Build and Operate a Private Linux Home Server with Ubuntu 26.04 LTS, Traefik, Tailscale, and Automated Backups. Book 1 of the Practical Systems Field Guides, available on Kindle and in 6×9 paperback.',
      ro: 'Build and Operate a Private Linux Home Server with Ubuntu 26.04 LTS, Traefik, Tailscale, and Automated Backups. Volumul 1 din seria Practical Systems Field Guides, disponibil pe Kindle și în ediție tipărită 6×9. Cartea este în limba engleză.',
      de: 'Build and Operate a Private Linux Home Server with Ubuntu 26.04 LTS, Traefik, Tailscale, and Automated Backups. Band 1 der Reihe Practical Systems Field Guides, erhältlich als Kindle-E-Book und Taschenbuch (6×9 Zoll). Das Buch erscheint auf Englisch.',
    },
    book: shdc,
  },
  {
    label: { en: 'Lab Repository', ro: 'Repository laboratoare', de: 'Lab-Repository' },
    detail: {
      en: 'Every Docker Compose file, systemd unit, configuration file, and verification script from Chapters 1 through 11, tagged v1.0 to match the first edition: ',
      ro: 'Fiecare fișier Docker Compose, unitate systemd, fișier de configurare și script de verificare din capitolele 1–11, cu tag-ul v1.0, corespunzător primei ediții: ',
      de: 'Alle Docker-Compose-Dateien, systemd-Units, Konfigurationsdateien und Prüfskripte aus den Kapiteln 1 bis 11, getaggt als v1.0 passend zur ersten Auflage: ',
    },
    link: { href: shdc.labsUrl, text: same('self-hosting-docker-compose-labs'), suffix: same('.') },
  },
  {
    label: { en: 'Source Archive', ro: 'Arhivă sursă', de: 'Quellarchiv' },
    detail: {
      en: 'For servers without Git, download the latest companion files as a single ',
      ro: 'Pentru servere fără Git, cele mai recente fișiere ale laboratoarelor sunt disponibile ca o singură ',
      de: 'Für Server ohne Git stehen die aktuellsten Begleitdateien als einzelnes ',
    },
    link: {
      href: `${shdc.labsUrl}/archive/refs/heads/main.zip`,
      text: { en: 'ZIP archive', ro: 'arhivă ZIP', de: 'ZIP-Archiv' },
      suffix: { en: '.', ro: '.', de: ' zum Download bereit.' },
    },
  },
  cloneEntry(shdc.labsUrl, '~/shdc-labs', {
    en: 'Copy the command below and paste it into the terminal on your Ubuntu server. Press Enter to download the lab files into the shdc-labs folder in your home directory.',
    ro: 'Comanda de mai jos se copiază și se lipește în terminalul serverului Ubuntu. La apăsarea tastei Enter, Git descarcă fișierele de laborator în dosarul shdc-labs din directorul personal.',
    de: 'Kopieren Sie den folgenden Befehl und fügen Sie ihn auf Ihrem Ubuntu-Server ins Terminal ein. Drücken Sie die Eingabetaste, um die Labordateien in den Ordner shdc-labs in Ihrem Home-Verzeichnis herunterzuladen.',
  }),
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

const hlsTestedOn =
  'RHEL 10.3 (kernel 6.12.0-264.24.1.el10_3) and Ubuntu 26.04.1 LTS (kernel 7.0.0-44), with OpenSSH 9.9p1 and 10.2p1, firewalld 2.4.3, nftables 1.1.5 and 1.1.6, SELinux policy 42.1.27, AppArmor 5.0.2, systemd 257 and 259, audit 4.2.1 and 4.1.2, AIDE 0.19.2, and OpenSCAP 1.4.6 and 1.4.3';

export const hlsEntries: SpecEntry[] = [
  {
    label: { en: 'The Book', ro: 'Cartea', de: 'Das Buch' },
    detail: {
      en: 'Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Book 2 of the Practical Systems Field Guides, releasing January 4, 2027 on Kindle (pre-order live) and in 6×9 paperback.',
      ro: 'Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Volumul 2 din seria Practical Systems Field Guides, cu lansare pe 4 ianuarie 2027 pe Kindle (precomandă disponibilă) și în ediție tipărită 6×9. Cartea este în limba engleză.',
      de: 'Patch Faster and Lock Down RHEL 10 and Ubuntu 26.04 LTS Against AI-Accelerated Exploits. Band 2 der Reihe Practical Systems Field Guides, erscheint am 4. Januar 2027 als Kindle-E-Book (Vorbestellung aktiv) und Taschenbuch (6×9 Zoll). Das Buch erscheint auf Englisch.',
    },
    book: hls,
  },
  {
    label: { en: 'Lab Repository', ro: 'Repository laboratoare', de: 'Lab-Repository' },
    detail: {
      en: 'Every verification script, hardening drop-in, systemd unit, and configuration template from Chapters 1 through 14, for RHEL 10 and Ubuntu 26.04 LTS, tagged v1.0 to match the first edition: ',
      ro: 'Fiecare script de verificare, drop-in de hardening, unitate systemd și șablon de configurare din capitolele 1–14, pentru RHEL 10 și Ubuntu 26.04 LTS, cu tag-ul v1.0, corespunzător primei ediții: ',
      de: 'Alle Prüfskripte, Härtungs-Drop-ins, systemd-Units und Konfigurationsvorlagen aus den Kapiteln 1 bis 14, für RHEL 10 und Ubuntu 26.04 LTS, getaggt als v1.0 passend zur ersten Auflage: ',
    },
    link: { href: hls.labsUrl, text: same('hardening-linux-servers-labs'), suffix: same('.') },
  },
  {
    label: { en: 'Source Archive', ro: 'Arhivă sursă', de: 'Quellarchiv' },
    detail: {
      en: 'For isolated servers without Git, download the latest companion files as a single ',
      ro: 'Pentru servere izolate, fără Git, cele mai recente fișiere ale laboratoarelor sunt disponibile ca o singură ',
      de: 'Für isolierte Server ohne Git stehen die aktuellsten Begleitdateien als einzelnes ',
    },
    link: {
      href: `${hls.labsUrl}/archive/refs/heads/main.zip`,
      text: { en: 'ZIP archive', ro: 'arhivă ZIP', de: 'ZIP-Archiv' },
      suffix: { en: '.', ro: '.', de: ' zum Download bereit.' },
    },
  },
  cloneEntry(hls.labsUrl, '~/hls-labs', {
    en: 'Copy the command below and paste it into the terminal on each lab server. Press Enter to download the scripts into the hls-labs folder in your home directory.',
    ro: 'Comanda de mai jos se copiază și se lipește în terminalul fiecărui server de laborator. La apăsarea tastei Enter, Git descarcă scripturile în dosarul hls-labs din directorul personal.',
    de: 'Kopieren Sie den folgenden Befehl und fügen Sie ihn auf jedem Laborserver ins Terminal ein. Drücken Sie die Eingabetaste, um die Skripte in den Ordner hls-labs in Ihrem Home-Verzeichnis herunterzuladen.',
  }),
  {
    label: { en: 'References', ro: 'Referințe', de: 'Quellen' },
    detail: {
      en: 'Every CVE advisory, directive, and report cited in the book, as clickable links for paperback readers: ',
      ro: 'Fiecare aviz CVE, directivă și raport citat în carte, ca linkuri pentru cititorii ediției tipărite: ',
      de: 'Alle im Buch zitierten CVE-Hinweise, Richtlinien und Berichte als anklickbare Links für Leser der Taschenbuchausgabe: ',
    },
    link: { href: `${hls.labsUrl}/blob/main/REFERENCES.md`, text: same('REFERENCES.md'), suffix: same('.') },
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
    label: { en: 'No Ads or Trackers', ro: 'Fără reclame și trackere', de: 'Keine Werbung, keine Tracker' },
    detail: {
      en: 'This website does not set advertising cookies, run third-party marketing trackers, or build personal visitor profiles.',
      ro: 'Acest site nu setează cookie-uri publicitare, nu rulează trackere de marketing ale terților și nu creează profiluri personale ale vizitatorilor.',
      de: 'Diese Website setzt keine Werbe-Cookies, nutzt keine Marketing-Tracker von Drittanbietern und erstellt keine persönlichen Besucherprofile.',
    },
  },
  {
    label: { en: 'Bot Check', ro: 'Verificare anti-bot', de: 'Bot-Prüfung' },
    detail: {
      en: 'Cloudflare, which sits in front of this site, checks whether a visitor is a person or a bot. For that it runs a small script and sets a cookie named cf_clearance, which holds the result and lasts up to a year. It may also set __cf_bm, which expires after 30 minutes without activity.',
      ro: 'Cloudflare, prin care trece traficul acestui site, verifică dacă vizitatorul este o persoană sau un bot. Pentru asta rulează un script mic și setează un cookie numit cf_clearance, care păstrează rezultatul cel mult un an. Poate seta și __cf_bm, care expiră după 30 de minute fără activitate.',
      de: 'Cloudflare ist dieser Website vorgeschaltet und prüft, ob ein Besuch von einem Menschen oder einem Bot stammt. Dafür führt Cloudflare ein kleines Skript aus und setzt ein Cookie namens cf_clearance, das das Ergebnis bis zu einem Jahr speichert. Zusätzlich kann __cf_bm gesetzt werden, das nach 30 Minuten ohne Aktivität abläuft.',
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
