// PROTOTYPE. English text shared by the variants. Links come from ../../data/site.
import { hls, shdc } from '../../data/site';

export const books = [
  {
    ...shdc,
    when: 'Out now on Kindle and in paperback',
    about: 'Run a private home server on Ubuntu 26.04 LTS with Traefik, Tailscale and backups you have restored at least once.',
    labs: 'https://github.com/the-whiz84/self-hosting-docker-compose-labs',
  },
  {
    ...hls,
    when: 'January 4, 2027, on Kindle and in paperback',
    about: "Patch from CISA's Known Exploited Vulnerabilities catalog, then lock down SSH, the firewall, services and the kernel on RHEL 10 and Ubuntu 26.04 LTS.",
    labs: 'https://github.com/the-whiz84/hardening-linux-servers-labs',
  },
];

export const jobs = [
  {
    when: '2022 to now',
    title: 'HPC Technical Engineer',
    where: 'Bull Romania, before that Eviden and Atos',
    what: "I configure and patch the RHEL servers of a German carmaker's HPC project with Puppet. I moved servers from RHEL 7.9 to 8.10, monitoring from Fujitsu MN4DCM to Icinga, and clusters from RHV to vSphere.",
  },
  {
    when: '2020 to 2022',
    title: 'Technical Support Engineer, Okta',
    where: 'CGS Romania',
    what: 'I fixed escalated tickets on single sign-on, MFA, SAML, OIDC, SCIM and Okta Access Gateway.',
  },
  {
    when: '2012 to 2020',
    title: 'Support, then L2 mentor',
    where: 'CGS Romania, for Sprint, Lenovo and Dell',
    what: 'I started in back office. I ended up mentoring Dell support engineers, writing their training material and handling Level 3 escalations.',
  },
];
