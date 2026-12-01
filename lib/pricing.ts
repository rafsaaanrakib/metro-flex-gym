/* ------------------------------------------------------------------ */
/* REAL membership prices — Metro Flex GYM. Two sources, both the      */
/* gym's own printed material:                                         */
/*  (1) Rate card photo, 2026-11-12 (IMG-20261112-WA0011.jpg) — the    */
/*      original prices.                                               */
/*  (2) Winter Offer poster, 2026-11-18 — NEW regular prices plus      */
/*      discount prices. The poster is the newest source, so it wins   */
/*      where the two disagree.                                        */
/* Package names are the card's own words. No admission fee on regular */
/* packages. 15% VAT applies. The old demo prices (৳2,000/5,000/       */
/* 9,000/15,000 + ৳500 admission) are RETIRED — never show them.       */
/*                                                                     */
/* CONFIRMED 2026-11-20 — 5-year steam count is 188: the Winter Offer
 * poster Rakib re-sent shows (188 STEAM BATH) for Gold 5yr. The old
 * rate card's 180 is superseded. Winter Offer ends 31 December 2026
 * (Rakib, 2026-11-20).
 *
 * SUPERSEDED ON /offers 2026-12-01 — the gym replaced the Winter Offer
 * with the Victory Month Special Offer (two posters, 2026-12-01): deeper
 * discounts, no steam included (৳400 per steam). The withoutOffer /
 * withSteamOffer values below are the Winter Offer record; /offers no
 * longer reads them. Regular prices below are unchanged and still shown
 * on the membership pages. One discrepancy: the Signature poster prints
 * a 2-year regular of ৳70,000 vs ৳75,000 here — unresolved. */
/* ------------------------------------------------------------------ */

export type GymPackage = {
  duration: string;
  name: string;
  /** Regular price, no steam bath. */
  withoutRegular: string;
  /** Winter Offer price, no steam bath. */
  withoutOffer: string;
  /** Regular price, with steam bath. */
  withSteamRegular: string;
  /** Winter Offer price, with steam bath. */
  withSteamOffer: string;
  steamBaths: number;
};

export const PACKAGES: GymPackage[] = [
  { duration: '1 Month', name: 'Hasten', withoutRegular: '৳4,500', withoutOffer: '৳4,000', withSteamRegular: '৳5,200', withSteamOffer: '৳5,000', steamBaths: 3 },
  { duration: '3 Months', name: 'Constant', withoutRegular: '৳12,500', withoutOffer: '৳10,500', withSteamRegular: '৳14,800', withSteamOffer: '৳14,000', steamBaths: 9 },
  { duration: '6 Months', name: 'Resolved On', withoutRegular: '৳22,500', withoutOffer: '৳19,000', withSteamRegular: '৳27,000', withSteamOffer: '৳25,000', steamBaths: 18 },
  { duration: '1 Year', name: 'Grail', withoutRegular: '৳40,000', withoutOffer: '৳35,000', withSteamRegular: '৳48,000', withSteamOffer: '৳44,000', steamBaths: 36 },
  { duration: '2 Years', name: 'Bronze', withoutRegular: '৳75,000', withoutOffer: '৳65,000', withSteamRegular: '৳85,000', withSteamOffer: '৳75,000', steamBaths: 72 },
  { duration: '3 Years', name: 'Silver', withoutRegular: '৳1,00,000', withoutOffer: '৳90,000', withSteamRegular: '৳1,25,000', withSteamOffer: '৳1,10,000', steamBaths: 108 },
  { duration: '5 Years', name: 'Gold', withoutRegular: '৳1,50,000', withoutOffer: '৳1,30,000', withSteamRegular: '৳1,90,000', withSteamOffer: '৳1,65,000', steamBaths: 188 },
  { duration: '8 Years', name: 'Platinum', withoutRegular: '৳2,30,000', withoutOffer: '৳2,00,000', withSteamRegular: '৳2,80,000', withSteamOffer: '৳2,15,000', steamBaths: 288 },
  { duration: '10 Years', name: 'Diamond', withoutRegular: '৳2,80,000', withoutOffer: '৳2,50,000', withSteamRegular: '৳3,40,000', withSteamOffer: '৳3,00,000', steamBaths: 360 },
];

/** The four most popular packages, shown on the home page. */
export const POPULAR_PACKAGES: GymPackage[] = PACKAGES.slice(0, 4);

/* ------------------------------------------------------------------ */
/* Student membership — gym's own poster, 2026-11-18.                  */
/* NOTE: unlike regular packages, the student package HAS an admission */
/* fee (৳3,000). HSC-level students only; a valid student ID card is   */
/* required; no steam bath included (৳400 per steam). 15% VAT applies. */
/* ------------------------------------------------------------------ */

export const STUDENT_MEMBERSHIP = {
  admissionFee: '৳3,000',
  monthlyFee: '৳3,000',
  perSteam: '৳400',
  requirements: [
    'A valid student ID card is required.',
    'Limited to HSC-level students only.',
    'No steam bath included — ৳400 per steam bath.',
  ],
};
