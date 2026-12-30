const { VERCEL_BRANCH_URL, VERCEL_GIT_PULL_REQUEST_ID } = process.env;

export const branchDomain = VERCEL_BRANCH_URL;

export const previewDomain =
  VERCEL_GIT_PULL_REQUEST_ID &&
  `bloom-lab-git-preview-${VERCEL_GIT_PULL_REQUEST_ID}-bloom-us.vercel.app`;
