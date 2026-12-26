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

## Testing the site with real visitors

Send someone one of these links. They see a small panel with a task, then five questions they can copy into a chat or send by email. Ordinary visitors never see it.

| Who | Link |
| --- | --- |
| Business owner | `https://www.danravekeh.com/?utm_source=visitor-test&utm_campaign=owner` |
| Employer or recruiter who doesn't code | `https://www.danravekeh.com/?utm_source=visitor-test&utm_campaign=recruiter` |
| Employer or lead who codes | `https://www.danravekeh.com/?utm_source=visitor-test&utm_campaign=developer` |

Aim for about five people per group. Don't explain the site first, and don't help while they look.

### Heatmaps and recordings with Plerdy

1. Create a free account at [plerdy.com](https://www.plerdy.com/pricing/) and add the site.
2. From the code Plerdy gives you, copy `_site_hash_code` and `_suid`.
3. In Vercel, add them as `NEXT_PUBLIC_PLERDY_SITE_HASH` and `NEXT_PUBLIC_PLERDY_SUID`, then redeploy.

The panel then asks each invited visitor for permission, and Plerdy loads only if they agree. Without the two variables, the links still work and nothing is recorded. The free plan (checked December 2026) covers 100 heatmap page views a day on 3 pages, 500 recordings in total, and one month of storage.
