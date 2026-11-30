/**
 * Single source for site-wide facts. Pages import from here so a rename or
 * address change is a one-line edit.
 */

/** The live app. Named in the v3 handoff; replaces the old placeholder. */
export const APP_NAME = "Image Voice";

/**
 * The three apps still in the lab. Named here for the same reason APP_NAME
 * is: they are brand terms, never translated (i18n/glossary.json), and
 * structured data has to call them something.
 *
 * The line as of October 2026: Ledger (the flagship), 3PL Bill Check and
 * Inventory Runway. v3 retired Hidden Margin and renamed Reorder Engine to
 * Reorder Loop and Lost Sales to Runway; the October refresh then killed
 * Reorder Loop, replaced Count Check with 3PL Bill Check and gave Runway its
 * first name. Every old route 301s to its successor in next.config.ts.
 *
 * One villain across the line: silence between systems. Runway — nobody
 * told you. Bill Check — nobody caught it. Ledger — nobody counted.
 */
export const LEDGER_NAME = "Ledger";
export const BILL_CHECK_NAME = "3PL Bill Check";
export const RUNWAY_NAME = "Inventory Runway";

export const SITE_NAME = "Leaf Digital";
export const SITE_URL = "https://www.leafdigital.io";
export const SUPPORT_EMAIL = "hello@leafdigital.io";

/**
 * False until domain cutover: the v1 site still answers on leafdigital.co,
 * and search engines must not index this deploy before then. Flipped by setting
 * NEXT_PUBLIC_SITE_INDEXABLE=true on the Vercel project (cutover checklist).
 */
export const SITE_INDEXABLE = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";

/**
 * GA4 property for leafdigital.io.
 *
 * Not secret — a measurement ID ships in the page source by definition, so
 * it lives here with the other site facts rather than in an env var. What IS
 * environment-dependent is whether it loads at all: see `GA_ENABLED`.
 */
export const GA_MEASUREMENT_ID = "G-7RHWEPW611";

/**
 * GA loads on the real site and nowhere else.
 *
 * It rides `SITE_INDEXABLE` deliberately. Both flags answer the same
 * question — "is this the deployment the public actually visits?" — and the
 * alternative is worse than the coupling: `npm run start` is a production
 * build, so a NODE_ENV check alone means every Lighthouse CI run posts
 * eighteen synthetic sessions to the property, and the first thing you would
 * ask of the data ("how many real people ran the free scan") is the thing it
 * can no longer answer. Preview deploys are excluded for the same reason.
 *
 * NEXT_PUBLIC_* is inlined at build time, so this is decided when the site is
 * built, not when the server boots.
 */
export const GA_ENABLED = SITE_INDEXABLE;

/**
 * PostHog, for behaviour: every click (autocapture), the path through the
 * site, funnels and heatmaps. GA4 stays for acquisition — which campaign sent
 * the visitor — and PostHog answers what they did once they arrived.
 *
 * Like the GA ID, the project key is public by design (it ships in the page),
 * so it lives here rather than in an env var. Empty means off. It rides
 * `GA_ENABLED` for the same reason GA does: previews, local builds and every
 * Lighthouse run must never post synthetic sessions to the real project.
 *
 * No session replay on this site, deliberately — the app promises none, and a
 * buyer who reads the privacy policy should find the website keeps the same
 * promise. Replay is disabled in the client config, not just in the project.
 */
export const POSTHOG_KEY: string =
  "phc_o6viozdbPiPtSN4kW35DZi3bhayqcsSZSLFUpkoYghdn";
/** The project's region host — `https://us.i.posthog.com` or `https://eu.i.posthog.com`. */
export const POSTHOG_HOST = "https://us.i.posthog.com";
export const POSTHOG_ENABLED = GA_ENABLED && POSTHOG_KEY !== "";

/**
 * The App Store listing. Every "Install on the Shopify App Store" button on
 * /image-voice points here.
 */
export const APP_INSTALL_URL =
  "https://apps.shopify.com/image-voice-alt-text-seo";

/**
 * The marketing video, hosted on YouTube.
 *
 * The id is stored rather than a URL because four different things are built
 * from it — the embed, the watch link, the schema node's `embedUrl` and its
 * `contentUrl` — and three of them are on hosts a reader never types.
 *
 * `youtube-nocookie.com` is the embed host, deliberately: the regular one
 * sets advertising cookies the moment the iframe exists, which the privacy
 * policy would then have to disclose and the consent banner would have to
 * gate. Paired with the click-to-play poster in `VideoSection`, nothing
 * reaches Google at all until a visitor asks for the video.
 *
 * `LENGTH` is ISO 8601 for schema.org, `DURATION` the clock the poster
 * prints. Both describe the same 70 seconds; keep them together.
 */
export const APP_VIDEO_ID = "GttcTj9kOcQ";
export const APP_VIDEO_WATCH_URL = `https://www.youtube.com/watch?v=${APP_VIDEO_ID}`;
export const APP_VIDEO_EMBED_URL = `https://www.youtube-nocookie.com/embed/${APP_VIDEO_ID}`;
export const APP_VIDEO_POSTER = "/brand/image-voice-video-poster.jpg";
export const APP_VIDEO_DURATION = "1:10";
export const APP_VIDEO_LENGTH = "PT1M10S";
export const APP_VIDEO_UPLOADED = "2026-09-14";

/**
 * Sample figures. Every one of these renders under a visible "sample data"
 * caption — we never present them as a case study — and every one is
 * expected to change, which is why they live here and not in a message file.
 * They are passed to ICU as raw integers so each locale formats its own
 * separators: 2,451 in en, 2.451 in de, 2 451 in fr.
 */
export const SAMPLE = {
  /**
   * Home hero: the same SKU set counted by three systems on the same day,
   * and the gap between the highest and lowest count priced at cost.
   */
  inventory: {
    shopify: 12480,
    threePl: 12118,
    spreadsheet: 12940,
    gapUnits: 822,
    gapDollars: 19700,
  },
  /** Image Voice hero + benefits: silent images out of the catalogue. */
  silentImages: 2451,
  totalImages: 3102,
  /** The bulk-apply prompt in benefit 06: what is left after a review run. */
  bulkRemaining: 1750,
  /**
   * 3PL Bill Check’s hero: one month’s invoice, read. Three named lines and
   * the rest, each priced as the difference between the billed rate and the
   * contract rate times the volume — so the pick-fee overbilling is derived
   * from the two rates, not typed in beside them.
   */
  billCheck: {
    pages: 40,
    pickOrders: 2000,
    pickContractRate: 0.45,
    pickBilledRate: 0.52,
    storagePallets: 38,
    storageOver: 612,
    receivingUnits: 1200,
    receivingOver: 288,
    otherLines: 20,
    otherOver: 800,
  },
  /**
   * Ledger’s hero: the last ten POs, read from the documents. Then one PO
   * opened up in the specimen — ordered, billed, landed — with the shortfall
   * priced at the unit cost the supplier actually invoiced.
   */
  ledger: {
    pos: 10,
    landedShort: 3,
    staleSkus: 14,
    dueDays: 60,
    dueAmount: 31000,
    trackerAgeDays: 41,
    ordered: 1000,
    billed: 1000,
    landed: 980,
    unitCost: 7.57,
  },
  /**
   * Runway’s hero: one line of the Monday list. Days of cover against the
   * supplier’s real lead time is the whole argument — nine days is fine
   * against a 3-day supplier and already late against a 26-day one — so the
   * card states both, then what closing the gap costs and ties up.
   */
  runway: {
    daysOfCover: 4,
    leadTimeDays: 26,
    shortUnits: 282,
    orderCost: 9900,
    cashTiedDays: 74,
  },
} as const;

/** The pick-fee overbilling: (billed − contract) × orders, to the cent. */
export const BILL_CHECK_PICK_OVER =
  Math.round(
    (SAMPLE.billCheck.pickBilledRate - SAMPLE.billCheck.pickContractRate) *
      SAMPLE.billCheck.pickOrders *
      100,
  ) / 100;
/** How many lines didn’t match: the three named ones plus the rest. */
export const BILL_CHECK_LINES = 3 + SAMPLE.billCheck.otherLines;
/** What they add up to. Derived, so the hero total is always the sum. */
export const BILL_CHECK_TOTAL =
  BILL_CHECK_PICK_OVER +
  SAMPLE.billCheck.storageOver +
  SAMPLE.billCheck.receivingOver +
  SAMPLE.billCheck.otherOver;

/** The units that never landed, and what they cost at the invoiced rate. */
export const LEDGER_SHORT_UNITS = SAMPLE.ledger.ordered - SAMPLE.ledger.landed;
export const LEDGER_SHORT_VALUE =
  Math.round(LEDGER_SHORT_UNITS * SAMPLE.ledger.unitCost * 100) / 100;
/** The billed total: the supplier invoiced every unit ordered. */
export const LEDGER_BILLED_VALUE =
  Math.round(SAMPLE.ledger.billed * SAMPLE.ledger.unitCost * 100) / 100;

/**
 * Plan prices, in USD. Passed to ICU as raw numbers so each locale formats
 * its own symbol placement and separators — never written into a message.
 */
export const PRICING = {
  audit: 0,
  keeper: 8.9,
  curator: 28.9,
  scale: 149.9,
} as const;

/**
 * Scale's allowances, in images. Mirrors `SCALE_LIMITS` in the app's
 * `src/plans.ts` — the card prints these, so they move together.
 */
export const SCALE_ALLOWANCE = {
  monthly: 15000,
  firstSweep: 250000,
} as const;

/**
 * The Founding Curator discount, as a fraction. Passed to ICU as a raw number
 * (`::percent`) so the offer copy prints it in every locale — the sentence
 * and the figure can't drift apart.
 */
export const FOUNDING_CURATOR_DISCOUNT = 0.3;

/**
 * What a Founding Curator pays for Curator, for life. Derived, not typed in:
 * the offer copy quotes the discount in nine languages, so a hand-entered
 * figure that drifts from it turns that sentence into a false claim.
 */
export const FOUNDING_CURATOR_PRICE =
  Math.round(PRICING.curator * (1 - FOUNDING_CURATOR_DISCOUNT) * 100) / 100;

/**
 * Founder-offer inventory. Counts down as spots go; the copy around each one
 * is written so a changed number never breaks the sentence.
 */
export const OFFER = {
  /** Image Voice — Curator at 30% off, for life. */
  foundingCurators: 25,
  /** Every lab app — Charter pricing, locked for life. */
  charterStores: 50,
} as const;
