/**
 * Central site configuration.
 */

export const SITE_URL = 'https://granolacowboy.dev';
export const PERSON_NAME = 'Richard Berman';
export const HANDLE = 'granolacowboy';
export const SITE_TITLE = `${PERSON_NAME} | ${HANDLE}`;

/** Default meta description; pages override via BaseLayout's `description` prop. */
export const SITE_DESCRIPTION =
  'Personal site and weblog of Richard Berman (granolacowboy): the projects I build and notes on building them.';

/** Public contact and profile links. */
export const EMAIL = 'rich@mhsbsolutions.com';
export const EMAIL_URL = `mailto:${EMAIL}`;
export const LINKEDIN_URL = 'https://linkedin.com/in/mhsb';
export const GITHUB_URL = 'https://github.com/granolacowboy';
export const HUGGINGFACE_URL = 'https://huggingface.co/granolacowboy';
// GitLab + Kaggle profiles, wired into PROFILE_SAME_AS + about.astro + llms.txt (2026-09-26) after
// each was verified live: gitlab.com/granolacowboy (200, "Rich Berman") and kaggle.com/granolacowboy
// (a real profile; note Kaggle returns 404 to a bare HEAD request but the account exists on GET),
// per the "verified profiles only" rule below.
export const GITLAB_URL = 'https://gitlab.com/granolacowboy';
export const KAGGLE_URL = 'https://www.kaggle.com/granolacowboy';

/**
 * Profiles shown on the homepage and About page, in display order, and emitted as
 * <link rel="me"> in every page head so each profile can link back to this site.
 */
export const PROFILES = [
  { label: 'LinkedIn', href: LINKEDIN_URL, display: 'linkedin.com/in/mhsb' },
  { label: 'GitHub', href: GITHUB_URL, display: 'github.com/granolacowboy' },
  { label: 'Hugging Face', href: HUGGINGFACE_URL, display: 'huggingface.co/granolacowboy' },
  { label: 'Kaggle', href: KAGGLE_URL, display: 'kaggle.com/granolacowboy' },
  { label: 'GitLab', href: GITLAB_URL, display: 'gitlab.com/granolacowboy' },
] as const;

/**
 * Canonical portfolio identity, defined authoritatively on mhsbsolutions.com and
 * referenced here by @id. PERSON_CANONICAL_NAME is the single flippable constant
 * for the JSON-LD Person name (PERSON_ALT_NAME holds the other published form).
 * PROFILE_SAME_AS lists only verified profiles (HTTP 200, confirmed MHSB / Rich
 * Berman). LinkedIn was added 2026-12-19 after checking that linkedin.com/in/mhsb
 * is Richard Berman's own profile.
 */
export const CANONICAL_ORG_ID = 'https://www.mhsbsolutions.com/#organization';
export const CANONICAL_PERSON_ID = 'https://www.mhsbsolutions.com/#person';
// Aligned to entity-canon.json v1.3.0 richBerman.nameRule: name 'Richard Berman',
// alternateName 'Rich Berman' (operator decision 2026-09-25; the apex already
// ships this order, card N1 propagates it here).
export const PERSON_CANONICAL_NAME = 'Richard Berman';
export const PERSON_ALT_NAME = 'Rich Berman';
export const PROFILE_SAME_AS = [LINKEDIN_URL, GITHUB_URL, HUGGINGFACE_URL, KAGGLE_URL, GITLAB_URL];

/** The Phase 5 open-source artifact (repo is created in Phase 5). */
export const ARTIFACT_NAME = 'intake-triage-mcp';
export const ARTIFACT_REPO_URL = 'https://github.com/granolacowboy/intake-triage-mcp';

/**
 * Site-relative path to the artifact's companion write-up post (Phase 4
 * post (b), "Anatomy of a legal intake automation"), e.g. '/writing/<post-id>/'.
 * Leave '' until the post ships; write-up link slots render a placeholder
 * instead of a link while this is empty.
 */
export const ARTIFACT_WRITEUP_PATH: string = '/writing/post-2-intake-anatomy/';
