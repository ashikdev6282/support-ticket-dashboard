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

A simple and responsive support ticket management dashboard built using Next.js, React, TypeScript and Tailwind CSS.

This application allows users to view support tickets, filter them by status, and update ticket statuses through a mock asynchronous API.

## Features

- Asynchronous ticket loading with a loading state.
- Filter tickets by All, Open, In progress and Resolved.
- Update ticket status using a dropdown.
- Simulated API request delay.
- Predictable failure on the first save attempt.
- Error handling with a Retry option.
- Previously saved status remains visible when a save fails.
- Dashboard counts update after a successful save.
- Empty state when no tickets match the selected filter.
- Keyboard-accessible buttons and dropdowns.
- Responsive user interface.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Mock asynchronous API

## Getting Started

### Prerequisites

- Node.js 20.9 or later
- npm

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd support-ticket-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Initial Ticket Data

| ID | Title | Status |
|---|---|---|
| 101 | Invoice PDF fails to download | Open |
| 102 | Update billing contact | In progress |
| 103 | Duplicate confirmation email | Resolved |

## How to Reproduce the Failed Save

The mock API intentionally fails the first status update request to demonstrate error handling.

1. Refresh the application to reset the mock API.
2. Locate ticket #101 (Invoice PDF fails to download).
3. Change its status from Open to Resolved.
4. Click the Save button.
5. Wait for the simulated API request to finish.
6. The first save attempt will fail and display an error message.
7. Verify that the saved status remains Open.
8. Verify that the selected status remains Resolved.
9. The Save button will now display Retry.

## How to Verify the Retry

1. After the first save failure, click Retry.
2. Wait for the  API request.
3. The second save attempt should succeed.
4. Verify that the saved status changes to Resolved.
5. Verify that the error message disappears.
6. Verify that the dashboard counts update:
   - Open: 0
   - In progress: 1
   - Resolved: 2
7. Select the Open filter and verify that the empty state appears.
8. Select the Resolved filter and verify that tickets #101 and #103 are displayed.

## Mock API Implementation

The mock API is implemented in `lib/mock-api.ts`.

It provides:

- `getTickets()` – Fetches the initial ticket data asynchronously.
- `updateTicketStatus()` – Updates a ticket's status and simulates a predictable first-request failure.

The ticket data is stored in memory and resets when the application is refreshed. No external backend or database is required.

## AI Tool Disclosure

ChatGPT was used for development guidance, understanding implementation approaches, and assistance with code structure and debugging.

The implementation was reviewed and tested locally to verify ticket loading, filtering, status updates, failed-save handling, and successful retry behaviour.

## Author

Ashik