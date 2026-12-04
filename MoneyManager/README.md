# PocketFlow

PocketFlow is a personal money tracker built with React and Vite. Record income and expenses in Indian rupees and see your balance update as you go.

## Features

- Add income and expense entries with a title and amount.
- See your balance, total income, and total expenses at a glance.
- Review and delete transactions from the activity list.
- Keep your transaction history across page refreshes using browser local storage.

## Tech stack

React, Vite, CSS, Lucide React, UUID, and Oxlint.

## Getting started

Use Node.js 20.19+ in the 20.x series, or Node.js 22.12 or later, with npm. From the project directory, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Usage

1. Enter a transaction title and a positive amount with up to two decimal places.
2. Choose **Income** or **Expense**, then select **Add transaction**.
3. Use the trash button next to an entry to remove it and update the totals.

The balance starts at zero and equals total income minus total expenses. To record money you already have, add it as an income entry titled **Opening balance**. History is saved in the browser for the URL you use. Clearing the site's browser data removes the saved history.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run lint` | Check the source with Oxlint. |
| `npm run build` | Build the production app into `dist/`. |
| `npm run preview` | Serve the production build locally. |
