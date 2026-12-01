"""Resume text per language. English is the source; Romanian and German translate it.

Job titles, product names and certification names stay in English, as on the site.
When the LinkedIn profile changes, update both locales here and rebuild.
"""

from __future__ import annotations

from dataclasses import dataclass

NBSP = " "
YM = tuple[int, int]  # (year, month)


@dataclass(frozen=True)
class Job:
    title: str
    start: YM
    end: YM | None  # None = current role; no duration is printed, so it never goes stale.
    place: str | None
    lines: list[str]
    company: str = ""


@dataclass(frozen=True)
class Employer:
    name: str
    jobs: list[Job]


@dataclass(frozen=True)
class Labels:
    contact: str
    skills: str
    languages: str
    certifications: str
    publications: str
    summary: str
    experience: str
    education: str
    footer: str
    present: str


def months_between(start: YM, end: YM) -> int:
    """Inclusive month count, as LinkedIn computes it (Jul 2023 - Jan 2026 = 31)."""
    return (end[0] - start[0]) * 12 + end[1] - start[1] + 1


@dataclass(frozen=True)
class Resume:
    lang: str
    filename: str
    pdf_title: str
    labels: Labels
    month_names: list[str]
    name: str
    headline: str
    location: str
    email: str
    linkedin: str
    skills: list[str]
    languages: list[tuple[str, str]]
    certifications: list[str]
    publications: list[str]
    summary: list[str]
    # Extra About paragraphs used on LinkedIn only; the PDF has a skills sidebar already.
    linkedin_extra: list[str]
    employers: list[Employer]
    education: list[tuple[str, str]]
    year_words: tuple[str, str] = ("", "")
    month_words: tuple[str, str] = ("", "")
    joiner: str = " "

    def month(self, ym: YM) -> str:
        return f"{self.month_names[ym[1] - 1]} {ym[0]}"

    def duration(self, months: int) -> str:
        years, rest = divmod(months, 12)
        parts = []
        if years:
            parts.append(f"{years} {self.year_words[0] if years == 1 else self.year_words[1]}")
        if rest:
            parts.append(f"{rest} {self.month_words[0] if rest == 1 else self.month_words[1]}")
        return self.joiner.join(parts)

    def period(self, start: YM, end: YM | None) -> str:
        span = f"{self.month(start)}{NBSP}-{NBSP}{self.month(end) if end else self.labels.present}"
        return span if end is None else f"{span} ({self.duration(months_between(start, end))})"

    def total(self, employer: Employer) -> str:
        starts = [j.start for j in employer.jobs]
        ends = [j.end for j in employer.jobs if j.end]
        return self.duration(months_between(min(starts), max(ends)))


COMMON = dict(
    name="Radu Chiriac",
    headline="HPC Technical Engineer",
    email="radu@the-whiz.dev",
    linkedin="www.linkedin.com/in/radu-chiriac",
    skills=["Linux", "High Performance Computing", "Python"],
    certifications=[
        "AWS Certified Solutions Architect – Associate",
        "Decoding DevOps – From Basics to Advanced Projects with AI",
        "100 Days of Code: The Complete Python Pro Bootcamp",
    ],
    # Book titles stay in English in every locale; the books are published in English.
    publications=["Self-Hosting with Docker Compose (2026)"],
)

# ---------------------------------------------------------------- English

_en_automaker = "Supporting the server infrastructure for a German automaker on one of its most critical projects."
_en_puppet = "Using Puppet for configuration management and automatic patching of RHEL 7.9 servers."
_en_mn4dcm = "Monitoring the infrastructure using ManageNow for Datacenter Monitoring (MN4DCM) from Fujitsu."
_en_migration = "Participating in a project to migrate existing remote locations to a more streamlined solution."

# Past-tense versions for the roles that have ended (Eviden, Atos).
_en_automaker_past = "Supported the server infrastructure for a German automaker on one of its most critical projects."
_en_puppet_past = "Used Puppet for configuration management and automatic patching of RHEL 7.9 servers."
_en_mn4dcm_past = "Monitored the infrastructure using ManageNow for Datacenter Monitoring (MN4DCM) from Fujitsu."

EN = Resume(
    lang="en-US",
    filename="Resume.pdf",
    pdf_title="Radu Chiriac - Resume",
    labels=Labels(
        contact="Contact",
        skills="Top Skills",
        languages="Languages",
        certifications="Certifications",
        publications="Publications",
        summary="Summary",
        experience="Experience",
        education="Education",
        footer="Page {page} of {total}",
        present="Present",
    ),
    month_names=[
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December",
    ],
    year_words=("year", "years"),
    month_words=("month", "months"),
    location="Sibiu, Romania",
    languages=[
        ("English", "Full Professional"),
        ("Italian", "Limited Working"),
        ("Romanian", "Native or Bilingual"),
    ],
    summary=[
        "I keep mission-critical HPC infrastructure reliable for a major German automaker. Since 2022, through Atos, Eviden and now Bull, I have supported the Red Hat Enterprise Linux server fleet behind one of its most critical projects.",
        "Day to day, that means configuration management and automated patching with Puppet, datacenter monitoring and platform migrations. Most recently I migrated servers from RHEL 7.9 to 8.10 and our monitoring from Fujitsu MN4DCM to Icinga, after earlier RHV-Manager to vSphere cluster migrations.",
        "I got here the long way: more than 15 years in IT, starting as a Level 1 call center agent. Along the way I mentored support engineers as an L2 Technical Mentor, diagnosed hardware and OS issues for Dell and Lenovo customers, and resolved escalated Okta identity tickets across SAML, OIDC, SCIM and MFA.",
        "I keep learning and building. I am AWS Certified Solutions Architect – Associate and CompTIA Linux+ certified, I am preparing for AWS Certified DevOps Engineer – Professional, and I write automation in Python and Bash.",
    ],
    linkedin_extra=[
        "Core skills: RHEL · Linux administration · Puppet · Patch management · Icinga · VMware vSphere · HPC · Python · Bash · AWS · Okta / IAM",
        "Portfolio and resume in English, Romanian and German: the-whiz.dev. Happy to connect about Linux infrastructure, HPC operations and automation.",
    ],
    employers=[
        Employer("Bull", [Job("HPC Technical Engineer", (2026, 1), None, "Timișoara, Romania",
            [f"- {_en_automaker}", f"- {_en_puppet}", f"- {_en_mn4dcm}", f"- {_en_migration}",
             "- Migrated servers from RHEL 7.9 to 8.10 and monitoring tools from MN4DCM to Icinga."], company="Bull")]),
        Employer("Eviden", [Job("HPC Technical Engineer", (2023, 7), (2026, 1), "Brașov, Romania",
            ["- Eviden is an Atos business.", "- Continued the same automotive HPC engagement: Puppet configuration management and patching of RHEL 7.9 servers, MN4DCM monitoring, and the remote-site migration project."],
            company="Eviden")]),
        Employer("Atos IT Solutions and Services A/S", [Job("Technical Engineer - HPC Services", (2022, 2), (2023, 7), "Brașov, Romania",
            [f"- {_en_automaker_past}",
             "- Reviewed all the existing technical documentation and updated it according to the current requirements.",
             f"- {_en_puppet_past}", f"- {_en_mn4dcm_past}"],
            company="Atos IT Solutions and Services A/S")]),
        Employer("CGS Romania", [
            Job("Technical Support Engineer", (2020, 4), (2022, 2), "Brașov, Romania", [
                "- Resolved escalated Okta identity tickets for enterprise administrators, covering SSO, MFA policies and user lifecycle management.",
                "- Troubleshot federation across SAML 2.0, OIDC, SCIM provisioning and the on-premises Okta Access Gateway.",
                "- Gathered logs and diagnostic data, identified root causes and applied fixes in customers' tenants.",
            ]),
            Job("L2 Technical Mentor", (2018, 4), (2020, 4), "Brașov, Romania", [
                "- Guided the support team through hardware and OS root-cause diagnostics for Dell customers.",
                "- Wrote training materials and raised the quality of service across the team.",
                "- Managed escalations of complex issues to Level 3 teams in Jira.",
            ]),
            Job("Technical Support Agent", (2014, 10), (2018, 4), "Bucharest, Romania", [
                "- Provided warranty and technical support to Lenovo business customers in the UK and Ireland, by phone, email and remote connection.",
            ]),
            Job("Back Office Employee", (2012, 8), (2014, 10), None, [
                "- Performed eligibility checks for employees of Sprint, a major US telecom company, and processed their orders.",
                "- Provided customer support by email.",
                "- Supported colleagues when the Team Leader was busy or absent.",
                "- Onboarded new hires to the work environment and procedures.",
            ]),
        ]),
        Employer("Mediafax", [Job("Monitoring Editor", (2009, 8), (2010, 4), None,
            ["Responsible for writing short reviews based on keywords that appeared in TV news, for the company's clients."],
            company="Mediafax")]),
    ],
    education=[
        ("Universitatea „Spiru Haret” din București",
         f"International Relations and European Studies, International Relations and Affairs · (October{NBSP}2003{NBSP}-{NBSP}July{NBSP}2007)"),
        ("Technical College „Gheorghe Cartianu”",
         f"Baccalaureate, Mechanical Engineering Related Technologies/Technicians · (September{NBSP}1999{NBSP}-{NBSP}June{NBSP}2003)"),
    ],
    **COMMON,
)

# ---------------------------------------------------------------- Romanian

_ro_automaker = "Suport pentru infrastructura de servere a unui producător auto german, în cadrul unuia dintre cele mai critice proiecte ale acestuia."
_ro_puppet = "Utilizarea Puppet pentru managementul configurației și patching-ul automat al serverelor RHEL 7.9."
_ro_mn4dcm = "Monitorizarea infrastructurii cu ManageNow for Datacenter Monitoring (MN4DCM) de la Fujitsu."
_ro_migration = "Participare la un proiect de migrare a locațiilor la distanță existente către o soluție mai eficientă."

RO = Resume(
    lang="ro-RO",
    filename="CV.pdf",
    pdf_title="Radu Chiriac - CV",
    labels=Labels(
        contact="Contact",
        skills="Competențe principale",
        languages="Limbi",
        certifications="Certificări",
        publications="Publicații",
        summary="Rezumat",
        experience="Experiență profesională",
        education="Educație",
        footer="Pagina {page} din {total}",
        present="prezent",
    ),
    month_names=[
        "ianuarie", "februarie", "martie", "aprilie", "mai", "iunie",
        "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie",
    ],
    year_words=("an", "ani"),
    month_words=("lună", "luni"),
    joiner=" și ",
    location="Sibiu, România",
    languages=[
        ("Engleză", "avansat"),
        ("Italiană", "intermediar"),
        ("Română", "limbă maternă"),
    ],
    summary=[
        "Asigur funcționarea fiabilă a infrastructurii HPC critice pentru un mare producător auto german. Din 2022, prin Atos, Eviden și acum Bull, susțin flota de servere Red Hat Enterprise Linux din spatele unuia dintre cele mai critice proiecte ale acestuia.",
        "Concret, asta înseamnă managementul configurației și patching automatizat cu Puppet, monitorizare de datacenter și migrări de platformă. Recent am migrat serverele de la RHEL 7.9 la 8.10 și monitorizarea de la Fujitsu MN4DCM la Icinga, după migrările anterioare de clustere din RHV-Manager în vSphere.",
        "Am ajuns aici pe drumul lung: peste 15 ani în IT, începând ca agent de call center de nivel 1. Pe parcurs am fost L2 Technical Mentor pentru inginerii de suport, am diagnosticat probleme hardware și de sistem de operare pentru clienți Dell și Lenovo și am rezolvat tichete Okta escaladate, pe SAML, OIDC, SCIM și MFA.",
        "Continui să învăț și să construiesc. Am certificările AWS Certified Solutions Architect – Associate și CompTIA Linux+, mă pregătesc pentru AWS Certified DevOps Engineer – Professional și scriu automatizări în Python și Bash.",
    ],
    linkedin_extra=[
        "Competențe principale: RHEL · administrare Linux · Puppet · patch management · Icinga · VMware vSphere · HPC · Python · Bash · AWS · Okta / IAM",
        "Portofoliu și CV în engleză, română și germană: the-whiz.dev. Sunt deschis la conexiuni pe teme de infrastructură Linux, operațiuni HPC și automatizare.",
    ],
    employers=[
        Employer("Bull", [Job("HPC Technical Engineer", (2026, 1), None, "Timișoara, România",
            [f"- {_ro_automaker}", f"- {_ro_puppet}", f"- {_ro_mn4dcm}", f"- {_ro_migration}",
             "- Migrarea serverelor de la RHEL 7.9 la 8.10 și a instrumentelor de monitorizare de la MN4DCM la Icinga."], company="Bull")]),
        Employer("Eviden", [Job("HPC Technical Engineer", (2023, 7), (2026, 1), "Brașov, România",
            ["- Eviden este o companie a grupului Atos.", "- Continuarea aceluiași angajament HPC auto: managementul configurației și patching cu Puppet pentru serverele RHEL 7.9, monitorizare MN4DCM și proiectul de migrare a locațiilor la distanță."],
            company="Eviden")]),
        Employer("Atos IT Solutions and Services A/S", [Job("Technical Engineer - HPC Services", (2022, 2), (2023, 7), "Brașov, România",
            [f"- {_ro_automaker}",
             "- Revizuirea întregii documentații tehnice existente și actualizarea ei conform cerințelor curente.",
             f"- {_ro_puppet}", f"- {_ro_mn4dcm}"],
            company="Atos IT Solutions and Services A/S")]),
        Employer("CGS Romania", [
            Job("Technical Support Engineer", (2020, 4), (2022, 2), "Brașov, România", [
                "- Rezolvarea tichetelor Okta escaladate de administratori enterprise: SSO, politici MFA și gestionarea ciclului de viață al utilizatorilor.",
                "- Depanarea federării pe SAML 2.0, OIDC, provisioning SCIM și Okta Access Gateway on-premises.",
                "- Colectarea logurilor și a datelor de diagnostic, identificarea cauzei principale și aplicarea soluțiilor în tenantul clienților.",
            ]),
            Job("L2 Technical Mentor", (2018, 4), (2020, 4), "Brașov, România", [
                "- Îndrumarea echipei de suport în diagnoza cauzelor principale ale problemelor hardware și de sistem de operare, pentru clienții Dell.",
                "- Redactarea materialelor de training și creșterea calității serviciilor la nivelul echipei.",
                "- Gestionarea escaladărilor problemelor complexe către echipele de nivel 3, în Jira.",
            ]),
            Job("Technical Support Agent", (2014, 10), (2018, 4), "București, România", [
                "- Garanție și suport tehnic pentru clienții business Lenovo din Regatul Unit și Irlanda, prin telefon, e-mail și conexiune la distanță.",
            ]),
            Job("Back Office Employee", (2012, 8), (2014, 10), None, [
                "- Verificarea eligibilității angajaților Sprint, o mare companie de telecomunicații din SUA, și procesarea comenzilor acestora.",
                "- Suport pentru clienți prin e-mail.",
                "- Sprijin pentru colegi atunci când Team Leaderul era ocupat sau absent.",
                "- Integrarea noilor angajați în mediul de lucru și familiarizarea lor cu procedurile.",
            ]),
        ]),
        Employer("Mediafax", [Job("Monitoring Editor", (2009, 8), (2010, 4), None,
            ["Realizarea de rezumate scurte pe baza cuvintelor-cheie apărute în știrile TV, pentru clienții companiei."],
            company="Mediafax")]),
    ],
    education=[
        ("Universitatea „Spiru Haret” din București",
         f"Relații Internaționale și Studii Europene · (octombrie{NBSP}2003{NBSP}-{NBSP}iulie{NBSP}2007)"),
        ("Colegiul Tehnic „Gheorghe Cartianu”",
         f"Bacalaureat, profil tehnic - mecanică · (septembrie{NBSP}1999{NBSP}-{NBSP}iunie{NBSP}2003)"),
    ],
    **COMMON,
)

# ---------------------------------------------------------------- German

_de_automaker = "Betreuung der Serverinfrastruktur eines deutschen Automobilherstellers für eines seiner kritischsten Projekte."
_de_puppet = "Einsatz von Puppet für Konfigurationsmanagement und automatisiertes Patching von RHEL-7.9-Servern."
_de_mn4dcm = "Überwachung der Infrastruktur mit ManageNow for Datacenter Monitoring (MN4DCM) von Fujitsu."
_de_migration = "Mitarbeit an einem Projekt zur Migration bestehender Remote-Standorte auf eine schlankere Lösung."

DE = Resume(
    lang="de-DE",
    filename="Lebenslauf.pdf",
    pdf_title="Radu Chiriac - Lebenslauf",
    labels=Labels(
        contact="Kontakt",
        skills="Kernkompetenzen",
        languages="Sprachen",
        certifications="Zertifizierungen",
        publications="Publikationen",
        summary="Profil",
        experience="Berufserfahrung",
        education="Ausbildung",
        footer="Seite {page} von {total}",
        present="heute",
    ),
    month_names=[
        "Januar", "Februar", "März", "April", "Mai", "Juni",
        "Juli", "August", "September", "Oktober", "November", "Dezember",
    ],
    year_words=("Jahr", "Jahre"),
    month_words=("Monat", "Monate"),
    joiner=", ",
    location="Sibiu (Hermannstadt), Rumänien",
    languages=[
        ("Englisch", "verhandlungssicher"),
        ("Italienisch", "gute Kenntnisse"),
        ("Rumänisch", "Muttersprache"),
    ],
    summary=[
        "Ich sorge für den zuverlässigen Betrieb geschäftskritischer HPC-Infrastruktur eines großen deutschen Automobilherstellers. Seit 2022 – über Atos, Eviden und heute Bull – betreue ich die Red-Hat-Enterprise-Linux-Serverflotte hinter einem seiner kritischsten Projekte.",
        "Im Alltag heißt das: Konfigurationsmanagement und automatisiertes Patching mit Puppet, Rechenzentrums-Monitoring und Plattformmigrationen. Zuletzt habe ich Server von RHEL 7.9 auf 8.10 und das Monitoring von Fujitsu MN4DCM auf Icinga migriert, nach früheren Cluster-Migrationen von RHV-Manager zu vSphere.",
        "Mein Weg dorthin war lang: über 15 Jahre in der IT, angefangen als First-Level-Agent im Callcenter. Unterwegs habe ich als L2 Technical Mentor Support-Engineers fachlich angeleitet, Hardware- und Betriebssystemprobleme für Dell- und Lenovo-Kunden diagnostiziert und eskalierte Okta-Tickets rund um SAML, OIDC, SCIM und MFA gelöst.",
        "Ich lerne und baue weiter. Ich bin als AWS Certified Solutions Architect – Associate und CompTIA Linux+ zertifiziert, bereite mich auf den AWS Certified DevOps Engineer – Professional vor und schreibe Automatisierungen in Python und Bash.",
    ],
    linkedin_extra=[
        "Kernkompetenzen: RHEL · Linux-Administration · Puppet · Patch-Management · Icinga · VMware vSphere · HPC · Python · Bash · AWS · Okta / IAM",
        "Portfolio und Lebenslauf auf Englisch, Rumänisch und Deutsch: the-whiz.dev. Ich freue mich über Kontakte zu Linux-Infrastruktur, HPC-Betrieb und Automatisierung.",
    ],
    employers=[
        Employer("Bull", [Job("HPC Technical Engineer", (2026, 1), None, "Timișoara (Temeswar), Rumänien",
            [f"- {_de_automaker}", f"- {_de_puppet}", f"- {_de_mn4dcm}", f"- {_de_migration}",
             "- Migration der Server von RHEL 7.9 auf 8.10 sowie der Monitoring-Tools von MN4DCM auf Icinga."], company="Bull")]),
        Employer("Eviden", [Job("HPC Technical Engineer", (2023, 7), (2026, 1), "Brașov (Kronstadt), Rumänien",
            ["- Eviden ist ein Unternehmen der Atos-Gruppe.", "- Fortführung desselben Automotive-HPC-Einsatzes: Konfigurationsmanagement und Patching der RHEL-7.9-Server mit Puppet, MN4DCM-Monitoring und das Projekt zur Migration der Remote-Standorte."],
            company="Eviden")]),
        Employer("Atos IT Solutions and Services A/S", [Job("Technical Engineer - HPC Services", (2022, 2), (2023, 7), "Brașov (Kronstadt), Rumänien",
            [f"- {_de_automaker}",
             "- Überprüfung der gesamten bestehenden technischen Dokumentation und Aktualisierung gemäß den aktuellen Anforderungen.",
             f"- {_de_puppet}", f"- {_de_mn4dcm}"],
            company="Atos IT Solutions and Services A/S")]),
        Employer("CGS Romania", [
            Job("Technical Support Engineer", (2020, 4), (2022, 2), "Brașov (Kronstadt), Rumänien", [
                "- Lösung eskalierter Okta-Identitätstickets von Enterprise-Administratoren: SSO, MFA-Richtlinien und Benutzer-Lifecycle-Management.",
                "- Troubleshooting der Föderation über SAML 2.0, OIDC, SCIM-Provisioning und das On-Premises Okta Access Gateway.",
                "- Sammeln von Logs und Diagnosedaten, Ursachenanalyse und Umsetzung von Lösungen im Tenant der Kunden.",
            ]),
            Job("L2 Technical Mentor", (2018, 4), (2020, 4), "Brașov (Kronstadt), Rumänien", [
                "- Fachliche Anleitung des Support-Teams bei der Root-Cause-Diagnose von Hardware- und Betriebssystemproblemen für Dell-Kunden.",
                "- Erstellung von Schulungsunterlagen und Steigerung der Servicequalität im Team.",
                "- Management von Eskalationen komplexer Fälle an Level-3-Teams in Jira.",
            ]),
            Job("Technical Support Agent", (2014, 10), (2018, 4), "Bukarest, Rumänien", [
                "- Garantieabwicklung und technischer Support für Lenovo-Geschäftskunden in Großbritannien und Irland per Telefon, E-Mail und Fernzugriff.",
            ]),
            Job("Back Office Employee", (2012, 8), (2014, 10), None, [
                "- Berechtigungsprüfungen für Mitarbeitende von Sprint, einem großen US-Telekommunikationsunternehmen, und Bearbeitung ihrer Bestellungen.",
                "- Kundensupport per E-Mail.",
                "- Unterstützung der Kolleginnen und Kollegen, wenn die Teamleitung ausgelastet oder abwesend war.",
                "- Einarbeitung neuer Mitarbeitender in Arbeitsumfeld und Abläufe.",
            ]),
        ]),
        Employer("Mediafax", [Job("Monitoring Editor", (2009, 8), (2010, 4), None,
            ["Erstellung kurzer Zusammenfassungen von TV-Nachrichten anhand von Schlüsselwörtern für die Kunden des Unternehmens."],
            company="Mediafax")]),
    ],
    education=[
        ("Universitatea „Spiru Haret“ din București",
         f"Internationale Beziehungen und Europastudien · (Oktober{NBSP}2003{NBSP}-{NBSP}Juli{NBSP}2007)"),
        ("Colegiul Tehnic „Gheorghe Cartianu“",
         f"Bacalaureat (Abitur), Fachrichtung Maschinenbautechnik · (September{NBSP}1999{NBSP}-{NBSP}Juni{NBSP}2003)"),
    ],
    **COMMON,
)

LOCALES = [EN, RO, DE]
