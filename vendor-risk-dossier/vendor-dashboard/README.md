# Vendor Risk Dossier

A live, interactive vendor risk screening and optimization dashboard, built
for a Working with AI (WAI) operations project. Compares Perplexity and Grok
due-diligence research across five pharmaceutical API suppliers, then runs a
live budget-constrained optimizer (the same logic as the accompanying Excel
Solver model) directly in the browser.

## What it does

- Shows real rubric-scored comparisons between Perplexity and Grok for five vendors
- Lets you open each vendor's individual dossier entry
- Recomputes the optimal vendor selection live as you move the budget and
  minimum-vendor-count sliders, minimizing total risk under your constraints

## Running it locally

You'll need [Node.js](https://nodejs.org) installed (version 18 or later).

```bash
npm install
npm run dev
```

Then open the local address it prints (usually `http://localhost:5173`).

## Deploying it for real (GitHub + Vercel)

### 1. Push this project to GitHub

1. Create a free account at [github.com](https://github.com) if you don't have one.
2. Click **New repository**, name it something like `vendor-risk-dossier`, and create it.
3. On your computer, in this project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/vendor-risk-dossier.git
   git push -u origin main
   ```
   (Replace `YOUR-USERNAME` with your actual GitHub username. GitHub will
   show you this exact command on the empty repository page too.)

   If you'd rather not use the command line, you can also just drag and
   drop all the files in this folder into the GitHub web interface after
   creating the repository.

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
2. Click **Add New Project**.
3. Select the `vendor-risk-dossier` repository you just pushed.
4. Vercel will auto-detect it as a Vite project. Leave the settings as they are.
5. Click **Deploy**.
6. In about a minute, you'll get a live URL like `vendor-risk-dossier.vercel.app`.

Every time you push a change to GitHub after this, Vercel automatically
rebuilds and redeploys the live site.

## Data notes

Vendor scores come from actual Perplexity and Grok responses to a
standardized due-diligence prompt, scored against a five-criterion rubric
(Source Reliability, Completeness, Hallucination-Free, Recency, Response
Depth). Estimated contract values are illustrative planning assumptions
proportional to each vendor's real reported revenue scale, not actual
vendor quotations.
