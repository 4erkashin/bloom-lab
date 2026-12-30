const { VERCEL_GIT_PULL_REQUEST_ID } = process.env;

export const previewDomain =
  VERCEL_GIT_PULL_REQUEST_ID &&
  `bloom-lab-git-preview-${VERCEL_GIT_PULL_REQUEST_ID}-bloom-us.vercel.app`;
