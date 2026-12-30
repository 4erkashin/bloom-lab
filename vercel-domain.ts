const { VERCEL_ENV, VERCEL_BRANCH_URL, VERCEL_PROJECT_PRODUCTION_URL } =
  process.env;

export const isProduction = VERCEL_ENV === "production";

/**
 * A production build has a branch address too, but that one asks for a Vercel login:
 * https://vercel.com/docs/deployment-protection#standard-protection
 */
export const vercelDomain = isProduction
  ? VERCEL_PROJECT_PRODUCTION_URL
  : VERCEL_BRANCH_URL;
