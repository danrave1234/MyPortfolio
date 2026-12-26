This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Pages

| Address | Content comes from |
| --- | --- |
| `/` | `src/data/portfolio.ts` |
| `/work` and `/work/[slug]` | the projects in `src/data/portfolio.ts` |
| `/services/[slug]` | `src/data/service-pages.ts` |

A new project or service gets its own page, a link from `/work` or the footer, a sitemap entry and search tags automatically. Describe only features that exist in the projects a service page links to.

## Visitor stats

The site records its own visits: pages opened, how long each section was on screen, and what was clicked. The results are on `/stats`, behind a password.

Set these in Vercel, then redeploy:

| Variable | Value |
| --- | --- |
| `DATABASE_URL` | A PostgreSQL connection string. The table is created on the first visit. |
| `STATS_PASSWORD` | A password for `/stats`, at least 12 characters |

Without `DATABASE_URL`, nothing is recorded and the site works as usual.

What is kept: page, section, seconds, click label, referring site, country and device type, for one year. No cookies, names or IP addresses are stored. Visitors are counted with a scrambled code that changes every day, so someone who returns the next day counts again. Browsers that send Do Not Track or Global Privacy Control are not recorded, and neither are you while signed in to `/stats`.
