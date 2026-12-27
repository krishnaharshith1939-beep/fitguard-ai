# FitGuard AI

A responsive React and TypeScript fitness guidance dashboard with Tailwind CSS and Lucide icons.

## Run locally

Install Node.js 20 or newer with pnpm 9, then from this folder run:

```sh
pnpm install
pnpm dev
```

To create a production build, run `pnpm build`.

## Publish to GitHub

Create an empty GitHub repository, then from this folder run:

```sh
git init -b main
git add .
git commit -m "Build FitGuard AI app"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

The GitHub Actions workflow builds every push and pull request to `main`.

## What’s included

- Personalized onboarding with adaptive track selection, equipment, goals, and joint flags.
- Recovery check-in, exercise substitutions, rest timer, workout logging, streaks, and progression guidance.
- Symptom intake with a red-flag emergency gate, educational next steps, and mock specialist cards.
- Daily water, sleep, and step habits plus cautious nutrition estimates and under-18 guardrails.
- Responsive mobile navigation, dark mode, and browser `localStorage` persistence.

Provider cards use clearly labeled mock data and are ready to be connected to a verified directory API.
