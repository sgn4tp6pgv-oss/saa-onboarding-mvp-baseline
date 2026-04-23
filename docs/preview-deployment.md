# Preview Deployment Setup (Vercel + GitHub Actions)

This repository includes `.github/workflows/preview.yml`, which deploys every pull request to a Vercel preview URL.

## One-time setup

1. Link the repository to a Vercel project (`vercel link`).
2. Add these GitHub repository secrets:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
3. Ensure pull requests run workflows in the main repository (forked PRs are skipped by default for secret safety).

## Result

For each PR update, the workflow:

1. Installs dependencies
2. Builds the app
3. Deploys a preview to Vercel
4. Posts the preview URL in the PR thread
