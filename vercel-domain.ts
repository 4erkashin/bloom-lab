const {
  VERCEL_ENV,
  VERCEL_GIT_PULL_REQUEST_ID,
  VERCEL_PROJECT_PRODUCTION_URL,
} = process.env;

export const isProduction = VERCEL_ENV === "production";

/**
 * Vercel asks for a login at every address except the production one:
 * https://vercel.com/docs/deployment-protection#standard-protection
 */
export const vercelDomain = isProduction
  ? VERCEL_PROJECT_PRODUCTION_URL
  : VERCEL_GIT_PULL_REQUEST_ID &&
    `bloom-lab-git-preview-${VERCEL_GIT_PULL_REQUEST_ID}-bloom-us.vercel.app`;
