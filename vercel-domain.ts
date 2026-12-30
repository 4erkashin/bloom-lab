const { VERCEL_ENV, VERCEL_BRANCH_URL, VERCEL_PROJECT_PRODUCTION_URL } =
  process.env;

export const isProduction = VERCEL_ENV === "production";

export const vercelDomain = isProduction
  ? VERCEL_PROJECT_PRODUCTION_URL
  : VERCEL_BRANCH_URL;
