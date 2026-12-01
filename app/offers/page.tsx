import Image from 'next/image';
import Link from 'next/link';
import { Reveal, SectionHeading } from '@/components/Reveal';
import { WhatsAppButton } from '@/components/Contact';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Available Offers — Victory Month Special Offer | Metro Flex Gym Agrabad',
  description:
    'Victory Month Special Offer at Metro Flex Gym: 1 month ৳3,500 (regular ৳4,500). No steam bath included, ৳400 per steam. 15% VAT. Ends 31 Dec 2026.',
  alternates: { canonical: 'https://metroflexgym.com.bd/offers' },
  openGraph: {
    title: 'Available Offers — Victory Month Special Offer | Metro Flex Gym Agrabad',
    description:
      'Victory Month Special Offer at Metro Flex Gym: 1 month ৳3,500 (regular ৳4,500). No steam bath included, ৳400 per steam. 15% VAT. Ends 31 Dec 2026.',
    type: 'website',
    url: 'https://metroflexgym.com.bd/offers',
    siteName: 'Metro Flex Gym',
    images: [{ url: 'https://metroflexgym.com.bd/images/offers-victory-special.webp', width: 1200, height: 800, alt: 'Metro Flex Gym Victory Month Special Offer poster' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Available Offers — Victory Month Special Offer | Metro Flex Gym Agrabad',
    description:
      'Victory Month Special Offer at Metro Flex Gym: 1 month ৳3,500 (regular ৳4,500). No steam bath included, ৳400 per steam. 15% VAT. Ends 31 Dec 2026.',
    images: ['https://metroflexgym.com.bd/images/offers-victory-special.webp'],
  },
};

/* ------------------------------------------------------------------ */
/* Victory Month Special Offer — the gym's own two posters, 2026-12-01 */
/* (Rakib). Prices are WITHOUT steam bath: no steam bath is included   */
/* in these prices; a steam bath costs ৳400 each. 15% VAT applies.    */
/* Offer valid until 31 December 2026.                                */
/*                                                                     */
/* NOTE — two numbers differ from the site's Winter Offer record:      */
/*  (1) the Signature poster prints a 2-year REGULAR price of ৳70,000, */
/*      while lib/pricing.ts (Winter Offer poster) says ৳75,000. The   */
/*      poster figure is shown here as printed; the shared regular     */
/*      price in lib/pricing.ts was NOT changed.                       */
/*  (2) the Special Offer poster shows a Regular Membership admission  */
/*      fee (৳3,000 → ৳2,000). The site's regular packages otherwise   */
/*      carry no admission fee; the Special Package Memberships on the */
/*      same poster say 'No Admission Fee Required'. Shown as printed. */
/* ------------------------------------------------------------------ */

/** Special Package Membership — no admission fee required. */
const SPECIAL_PACKAGES = [
  { duration: '1 Month', regular: '৳4,500', offer: '৳3,500' },
  { duration: '3 Months', regular: '৳12,500', offer: '৳10,000' },
  { duration: '6 Months', regular: '৳22,500', offer: '৳17,500' },
  { duration: '1 Year', regular: '৳40,000', offer: '৳30,000' },
];

/** Special Signature Package Membership — long-term packages. */
const SIGNATURE_PACKAGES = [
  { duration: '2 Years', regular: '৳70,000', offer: '৳58,000' },
  { duration: '3 Years', regular: '৳1,00,000', offer: '৳85,000' },
  { duration: '5 Years', regular: '৳1,50,000', offer: '৳1,20,000' },
  { duration: '8 Years', regular: '৳2,30,000', offer: '৳2,00,000' },
  { duration: '10 Years', regular: '৳2,80,000', offer: '৳2,50,000' },
];

function OfferTable({ rows }: { rows: { duration: string; regular: string; offer: string }[] }) {
  return (
    <>
      <div className="hidden border border-white/10 md:block">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-surface font-display text-xs font-extrabold uppercase tracking-[0.2em] text-gold">
              <th scope="col" className="px-5 py-4">Package</th>
              <th scope="col" className="px-5 py-4">Regular price</th>
              <th scope="col" className="px-5 py-4">Offer price</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.duration} className="border-b border-white/10 last:border-b-0">
                <td className="px-5 py-4 font-display text-base font-black uppercase">{r.duration}</td>
                <td className="px-5 py-4 text-muted line-through">{r.regular}</td>
                <td className="px-5 py-4">
                  <span className="font-display text-lg font-black text-gold">{r.offer}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-px bg-white/10 md:hidden">
        {rows.map((r) => (
          <article key={r.duration} className="bg-ink p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-lg font-black uppercase">{r.duration}</h3>
              <span className="text-right">
                <span className="font-display text-lg font-black text-gold">{r.offer}</span>{' '}
                <span className="text-sm text-muted line-through">{r.regular}</span>
              </span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export default function Offers() {
  return (
    <>
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-32 md:px-8 md:pt-40">
        <Reveal>
          <p className="font-body text-[11px] md:text-xs tracking-[0.3em] uppercase text-gold">
            Offers <span className="text-muted mx-2">/</span> Available Offers
          </p>
          <h1 className="mt-4 font-display font-black uppercase leading-[0.92] tracking-tight text-5xl md:text-7xl">
            Victory Month<br />
            <span className="text-gold-gradient">special offer.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-muted">
            Two special offers this Victory Month. No steam bath is included
            in these prices — a steam bath costs ৳400 each. 15% VAT applies.
            The offer ends 31 December 2026.
          </p>
        </Reveal>
      </section>

      {/* Offer posters */}
      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <Reveal>
            <figure className="overflow-hidden">
              <Image
                src="/images/offers-victory-special.webp"
                alt="Metro Flex Gym Victory Month Special Offer poster — regular membership and special package prices"
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full object-cover"
                priority
              />
              <figcaption className="mt-3 text-xs uppercase tracking-[0.25em] text-muted">
                The Victory Month Special Offer poster, as printed by the gym
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.08}>
            <figure className="overflow-hidden">
              <Image
                src="/images/offers-victory-signature.webp"
                alt="Metro Flex Gym Special Signature Package Membership poster — long-term package prices"
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full object-cover"
              />
              <figcaption className="mt-3 text-xs uppercase tracking-[0.25em] text-muted">
                The Special Signature Package poster, as printed by the gym
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Offer 1 — Victory Month Special Offer */}
      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8">
        <SectionHeading index="01" label="Victory Month Special Offer" title={<>Regular &amp; package<br />memberships.</>} />
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Regular Membership */}
            <article className="border border-white/10 bg-surface p-7">
              <h3 className="font-display text-xl font-black uppercase">Regular Membership</h3>
              <div className="mt-6 space-y-5">
                <div className="flex items-baseline justify-between gap-3 border-t border-white/10 pt-5">
                  <span className="text-sm text-muted">Admission fee</span>
                  <span className="text-right">
                    <span className="font-display text-2xl font-black text-gold">৳2,000</span>{' '}
                    <span className="text-sm text-muted line-through">৳3,000</span>
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3 border-t border-white/10 pt-5">
                  <span className="text-sm text-muted">Monthly fee</span>
                  <span className="text-right">
                    <span className="font-display text-2xl font-black text-gold">৳3,000</span>{' '}
                    <span className="text-sm text-muted line-through">৳4,000</span>
                  </span>
                </div>
              </div>
            </article>
            {/* Special Package Membership */}
            <article className="border border-white/10 bg-surface p-7">
              <h3 className="font-display text-xl font-black uppercase">Special Package Membership</h3>
              <p className="mt-2 text-sm font-semibold text-gold">No admission fee required!</p>
              <div className="mt-5 space-y-4">
                {SPECIAL_PACKAGES.map((p) => (
                  <div key={p.duration} className="flex items-baseline justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="font-display text-base font-black uppercase">{p.duration}</span>
                    <span className="text-right">
                      <span className="font-display text-lg font-black text-gold">{p.offer}</span>{' '}
                      <span className="text-sm text-muted line-through">{p.regular}</span>
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 text-sm text-muted">
            The crossed-out price is the regular price. No steam bath is
            included in these prices — a steam bath costs ৳400 each. 15% VAT
            applies. The offer ends 31 December 2026. To join at the offer
            price, message the gym on WhatsApp.
          </p>
        </Reveal>
      </section>

      {/* Offer 2 — Special Signature Package Membership */}
      <section className="border-t border-white/10 bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
          <SectionHeading index="02" label="Special Signature Package" title={<>Long-term<br />memberships.</>} />
          <Reveal>
            <OfferTable rows={SIGNATURE_PACKAGES} />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-sm text-muted">
              The crossed-out price is the regular price. No steam bath is
              included in these prices — a steam bath costs ৳400 each. 15% VAT
              applies. The offer ends 31 December 2026. To join at the offer
              price, message the gym on WhatsApp.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ CTA */}
      <section className="border-t border-gold/30 bg-gold/5">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center md:px-8 md:py-24">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl font-black uppercase leading-[0.95] tracking-tight">
              Claim the<br /><span className="text-gold-gradient">victory month offer.</span>
            </h2>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <WhatsAppButton label="Join on WhatsApp" />
            </div>
            <p className="mt-8 text-sm text-muted">
              <Link href="/membership" className="font-semibold text-gold underline underline-offset-4 hover:text-gold-bright">Gents Membership</Link>
              {' '}· <Link href="/ladies" className="font-semibold text-gold underline underline-offset-4 hover:text-gold-bright">Ladies Membership</Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
