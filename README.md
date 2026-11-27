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





# Support Ticket Dashboard

A simple support ticket management dashboard built using Next.js, React, TypeScript and Tailwind CSS.

## Features

- Load tickets using a mock asynchronous API.
- Filter tickets by status.
- Update ticket status.
- Handle failed save requests with an error message and Retry option.
- Update dashboard counts after successful saves.
- Keyboard-accessible controls and responsive UI.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## Getting Started

**Prerequisites:** Node.js 20.9+ and npm.

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd support-ticket-dashboard
```

Install dependencies and start the application:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Testing Failed Save and Retry

The mock API intentionally fails the first status update request.

1. Refresh the application to reset the mock API.
2. Find ticket #101 (Invoice PDF fails to download).
3. Change its status from Open to Resolved and click Save.
4. The first save attempt will fail and display an error message.
5. Verify that the saved status remains Open while the selected status remains Resolved.
6. Click Retry. The second attempt should succeed.
7. Verify that the saved status changes to Resolved and the error disappears.
8. Check the dashboard counts: Open: 0, In progress: 1, Resolved: 2.
9. Select Open to verify the empty state, then select Resolved to see tickets #101 and #103.

**Note:** Ticket data and the first-save failure flag are stored in memory and reset when the application is refreshed.

## AI Tool Disclosure

ChatGPT was used for development guidance, code structure and implementation assistance. I reviewed the code and tested the required functionality, including ticket loading, filtering, failed-save handling and successful retry.

## Author

Ashik