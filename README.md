# Naptaul (नापतौल)

A unit converter for the way Nepal measures: ropani, aana, bigha, kattha, dharni, pau, tola, mana, kos, plus rupee
rates for the dollar, Indian rupee, gold, silver and petrol.

Conversion / Market rates are a snapshot from 30 November 2026, kept in `src/lib/rates.ts`. To update them, change the numbers there.

## Prerequisites

- **Node.js 22 or later** (the current LTS is a good choice). Check with `node -v`. Get it from <https://nodejs.org>.
- **npm**, which comes with Node.js. Check with `npm -v`.
- **Git**, to clone the project and push it to GitHub. Check with `git --version`.

## Run it locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Log lines print in the same terminal.

## Where things live

```
src/
  app/
    page.tsx                      Home page
    convert/[slug]/page.tsx       A converter page (server)
    convert/[slug]/converter.tsx  The form, swap button and results (browser)
    convert/[slug]/error.tsx      Shown when a conversion crashes
    api/convert/[slug]/route.ts   The API route that does the conversion
  lib/
    conversions/catalog.ts        Names, examples and fun facts for each conversion
    conversions/formulas/*.ts     The maths, one file per category
    rates.ts                      Today's money rates (edit here to update)
    logger.ts                     The log helper
    visitor.ts                    Reads IP, location and browser from request headers
  instrumentation.ts              Cold start logging and uncaught error logging
```
