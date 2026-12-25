'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { ScrollReveal } from '@/components/scroll-reveal';
import { ABOUT_PARTNERS } from '@/data/about-data';

function SectionEyebrow({
  label,
  tone = 'light',
}: {
  label: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`inline-block h-px w-6 ${
          tone === 'dark' ? 'bg-[#00D2BE]' : 'bg-[#007A6E]'
        }`}
        aria-hidden="true"
      />
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.2em] ${
          tone === 'dark' ? 'text-[#00D2BE]' : 'text-[#007A6E]'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function ActionLink({
  href,
  label,
  tone = 'light',
}: {
  href: string;
  label: string;
  tone?: 'light' | 'dark';
}) {
  const isMail = href.startsWith('mailto:');
  const classes = `group inline-flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
    tone === 'dark'
      ? 'text-white hover:text-[#00D2BE]'
      : 'text-[#231F20] hover:text-[#007A6E]'
  }`;

  const content = (
    <>
      <span className="border-b border-current pb-0.5">{label}</span>
      <ArrowRight
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
        strokeWidth={1.6}
      />
    </>
  );

  if (isMail) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

export function AboutPageClient() {
  return (
    <div className="min-h-screen bg-white text-[#231F20]">
      <Navbar entered activeId="about" />

      {/* ==================================================================
          1. FULL-BLEED ATMOSPHERIC HERO ("Get to know the team")
          ================================================================== */}
      <section
        data-nav-surface="dark"
        className="relative flex min-h-[82vh] flex-col justify-end overflow-hidden bg-[#231F20] text-white"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/about/about-hero.jpg"
            alt="KGC E-Summit crew coordinating backstage operations"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(35,31,32,0.35) 0%, rgba(35,31,32,0.55) 55%, rgba(35,31,32,0.92) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-36 sm:px-10 lg:px-12 lg:pb-20">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#00D2BE]">
            About us
          </p>
          <h1 className="mt-3 max-w-2xl text-[40px] font-normal tracking-[-0.025em] leading-[1.06] text-white sm:text-[56px] lg:text-[64px]">
            Get to know the team
          </h1>
        </div>
      </section>

      {/* ==================================================================
          2. WHO WE ARE — Deep Petronas Manifesto Split
          ================================================================== */}
      <section
        data-nav-surface="dark"
        className="bg-[#004A43] py-20 text-white sm:py-24"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <ScrollReveal variant="rise">
              <SectionEyebrow label="Who we are" tone="dark" />
              <p className="mt-6 max-w-2xl text-[22px] font-normal leading-[1.48] text-white/95 sm:text-[26px]">
                With one of the sharpest student founder communities behind us and
                a team of dedicated builders, designers, and operators, KGC
                E-Summit brings together rich campus heritage and fresh
                execution — creating a summit built to elevate ambitious ideas.
                We are all in, and everyone is welcome.
              </p>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5">
            <ScrollReveal variant="image">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#231F20]">
                <Image
                  src="/images/about/about-car-stage.jpg"
                  alt="Matte black and Petronas green prototype chassis in studio"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ==================================================================
          3. SUMMIT CONVENER — White Asymmetric Portrait Split
          ================================================================== */}
      <section
        data-nav-surface="light"
        className="bg-white text-[#231F20]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:col-span-6 lg:px-16 lg:py-28">
            <ScrollReveal variant="rise">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#231F20]/55">
                Summit convener
              </p>
              <h2 className="mt-4 text-[34px] font-normal tracking-[-0.02em] leading-[1.12] sm:text-[44px]">
                Aarav Sengupta
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.68] text-[#231F20]/75">
                Leading the student organising committee from early build sprints
                to main-stage pitch finals, Aarav coordinates speakers, venture
                juries, and technical tracks across every edition of KGC
                E-Summit.
              </p>
              <div className="mt-8">
                <ActionLink href="/#speakers-title" label="Meet speakers" />
              </div>
            </ScrollReveal>
          </div>

          <div className="relative min-h-[440px] bg-[#F4F4F4] lg:col-span-6 lg:min-h-[600px]">
            <Image
              src="/images/about/about-convener.jpg"
              alt="Portrait of summit convener in matte black and Petronas green jacket"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* ==================================================================
          4. OUR COMMITMENT — White Split Feature
          ================================================================== */}
      <section
        data-nav-surface="light"
        className="border-t border-[#231F20]/10 bg-white text-[#231F20]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:col-span-6 lg:px-16 lg:py-24">
            <ScrollReveal variant="rise">
              <SectionEyebrow label="Our commitment" />
              <h2 className="mt-5 text-[34px] font-normal tracking-[-0.02em] leading-[1.12] sm:text-[44px]">
                Without you, there is no us
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.68] text-[#231F20]/75">
                We invite builders, volunteers, and curious first-time founders to
                step onto the floor together. Every competition round, fireside
                Q&amp;A, and late-night build sprint exists for the community
                showing up ready to ship.
              </p>
            </ScrollReveal>
          </div>

          <div className="relative min-h-[380px] bg-[#231F20] lg:col-span-6 lg:min-h-[520px]">
            <Image
              src="/images/about/about-commitment.jpg"
              alt="University founders and attendees networking outdoors"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ==================================================================
          5. OUR HISTORY — Monochrome Heritage Split
          ================================================================== */}
      <section
        data-nav-surface="light"
        className="border-t border-[#231F20]/10 bg-white text-[#231F20]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:col-span-6 lg:px-16 lg:py-24">
            <ScrollReveal variant="rise">
              <SectionEyebrow label="Our history" />
              <h2 className="mt-5 text-[34px] font-normal tracking-[-0.02em] leading-[1.12] sm:text-[44px]">
                KGC in Entrepreneurship
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.68] text-[#231F20]/75">
                From intimate founder circles in campus lecture halls to our
                flagship 2027 edition, KGC E-Summit carries a multi-year legacy
                of turning student prototypes into durable ventures.
              </p>
              <div className="mt-8">
                <ActionLink href="/#story" label="Explore story" />
              </div>
            </ScrollReveal>
          </div>

          <div className="relative min-h-[380px] bg-[#231F20] lg:col-span-6 lg:min-h-[520px]">
            <Image
              src="/images/about/about-history.jpg"
              alt="Archival photograph of early KGC entrepreneurship gathering"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover grayscale"
            />
          </div>
        </div>
      </section>

      {/* ==================================================================
          6. JOIN THE TEAM — Deep Petronas Dark Split Band
          ================================================================== */}
      <section
        data-nav-surface="dark"
        className="bg-[#004A43] text-white"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:col-span-6 lg:px-16 lg:py-24">
            <ScrollReveal variant="rise">
              <SectionEyebrow label="Join the team" tone="dark" />
              <p className="mt-6 max-w-lg text-[22px] font-normal leading-[1.48] text-white/95 sm:text-[26px]">
                To explore organising roles across stage production, technical
                tracks, design, and partnerships, reach out to our crew for the
                2027 edition.
              </p>
              <div className="mt-8">
                <ActionLink
                  href="mailto:contact@kgcesummit.org"
                  label="Explore openings"
                  tone="dark"
                />
              </div>
            </ScrollReveal>
          </div>

          <div className="relative min-h-[360px] bg-[#231F20] lg:col-span-6 lg:min-h-[480px]">
            <Image
              src="/images/about/about-join.jpg"
              alt="Organising crew coordinating event cues on headsets"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ==================================================================
          7. OUR STANDARDS & DRIVING CHANGE — Alternating White Splits
          ================================================================== */}
      <section
        data-nav-surface="light"
        className="bg-white text-[#231F20]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:col-span-6 lg:px-16 lg:py-24">
            <ScrollReveal variant="rise">
              <SectionEyebrow label="Our standards" />
              <h2 className="mt-5 text-[32px] font-normal tracking-[-0.02em] leading-[1.12] sm:text-[42px]">
                Openness and Inclusion policy
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.68] text-[#231F20]/75">
                Every student founder, engineer, and designer competes on merit,
                working execution, and clarity of thought across all tracks.
              </p>
              <div className="mt-8">
                <ActionLink href="/#theme" label="Read principles" />
              </div>
            </ScrollReveal>
          </div>

          <div className="relative min-h-[360px] bg-[#231F20] lg:col-span-6 lg:min-h-[480px]">
            <Image
              src="/images/about/about-standards.jpg"
              alt="Technical operations lead in dark and Petronas teal jacket"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mx-auto grid max-w-[1440px] grid-cols-1 border-t border-[#231F20]/10 lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:col-span-6 lg:px-16 lg:py-24">
            <ScrollReveal variant="rise">
              <SectionEyebrow label="Driving change" />
              <h2 className="mt-5 text-[32px] font-normal tracking-[-0.02em] leading-[1.12] sm:text-[42px]">
                Sustainable venture impact
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.68] text-[#231F20]/75">
                Partnering with campus research labs and climate-tech mentors to
                keep our hardware sprints and campus operations accountable.
              </p>
              <div className="mt-8">
                <ActionLink href="/#sponsors" label="View partners" />
              </div>
            </ScrollReveal>
          </div>

          <div className="relative min-h-[360px] bg-[#F4F4F4] lg:col-span-6 lg:min-h-[480px]">
            <Image
              src="/images/about/about-impact.jpg"
              alt="Founders and mentors in panel discussion on bright stage"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ==================================================================
          8. SPLIT HIGHLIGHT BANNER ("KGC / ACCESS" on Petronas Green #00D2BE)
          ================================================================== */}
      <section
        data-nav-surface="dark"
        className="grid grid-cols-1 lg:grid-cols-2"
      >
        <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-[#231F20] p-10 text-white lg:min-h-[480px]">
          <Image
            src="/images/about/about-drops.jpg"
            alt="Nighttime innovation summit crowd illuminated by stage lights"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover opacity-55"
          />
          <div className="relative z-10 text-center">
            <span className="inline-block border border-white/40 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white">
              KGC / 27
            </span>
            <p className="mt-3 text-[44px] font-semibold uppercase tracking-[-0.02em] leading-none text-white sm:text-[60px]">
              / SUMMIT
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-[#00D2BE] px-8 py-20 text-[#231F20] sm:px-14 lg:px-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#231F20]/80">
            KGC / Access
          </p>
          <h2 className="mt-4 max-w-md text-[34px] font-medium tracking-[-0.02em] leading-[1.12] sm:text-[42px]">
            Amplify your summit experience
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-[1.6] text-[#231F20]/85">
            From live demo bays to closed-door founder office hours, KGC E-Summit
            brings builders closer to the operators shaping what comes next.
          </p>
          <div className="mt-8">
            <ActionLink href="/#story" label="Explore edition" />
          </div>
        </div>
      </section>

      {/* ==================================================================
          9. PARTNERS — Watermarked Display Header + Partner Grid
          ================================================================== */}
      <section
        data-nav-surface="light"
        className="bg-white py-20 text-[#231F20] sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="overflow-hidden border-b border-[#231F20]/10 pb-6">
            <h2 className="text-center text-[56px] font-medium uppercase tracking-[0.06em] leading-none text-[#231F20]/[0.09] sm:text-[96px] lg:text-[132px]">
              Partners
            </h2>
          </div>

          {/* Title Partner */}
          <div className="border-b border-[#231F20]/10 py-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#231F20]/55">
              {ABOUT_PARTNERS.titlePartner.tier}
            </p>
            <p className="mt-4 text-[30px] font-semibold tracking-[-0.02em] text-[#231F20]">
              {ABOUT_PARTNERS.titlePartner.name}
            </p>
            <p className="mt-3 max-w-sm text-[14px] leading-[1.6] text-[#231F20]/70">
              {ABOUT_PARTNERS.titlePartner.tagline}
            </p>
            <div className="mt-5">
              <ActionLink
                href={ABOUT_PARTNERS.titlePartner.href}
                label="Learn more"
              />
            </div>
          </div>

          {/* 3-Column Supporting Partners */}
          <div className="grid grid-cols-1 gap-10 pt-12 md:grid-cols-3">
            {ABOUT_PARTNERS.supporting.map((partner) => (
              <div key={partner.name} className="flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#231F20]/55">
                    {partner.tier}
                  </p>
                  <p className="mt-4 text-[22px] font-semibold tracking-[0.04em] text-[#231F20]">
                    {partner.name}
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#231F20]/70">
                    {partner.tagline}
                  </p>
                </div>
                <div className="mt-6">
                  <ActionLink href={partner.href} label="Learn more" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          10. CLEAN EDITORIAL FOOTER
          ================================================================== */}
      <footer
        data-nav-surface="light"
        className="border-t border-[#231F20]/10 bg-white text-[#231F20]"
      >
        <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#231F20]/10 pb-8">
            <div className="flex items-center gap-3">
              <span className="inline-block h-4 w-1 bg-[#00D2BE]" aria-hidden="true" />
              <span className="text-[14px] font-semibold uppercase tracking-[0.14em]">
                KGC E-SUMMIT
              </span>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex cursor-pointer items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#231F20]/75 transition-colors duration-200 hover:text-[#007A6E]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12">
            <div className="grid grid-cols-2 gap-8 md:col-span-5">
              <div>
                <h3 className="text-[12px] font-medium text-[#231F20]/50">
                  Navigation
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5 text-[13px]">
                  <li>
                    <Link href="/" className="hover:text-[#007A6E]">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-[#007A6E]">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/#story" className="hover:text-[#007A6E]">
                      Story
                    </Link>
                  </li>
                  <li>
                    <Link href="/#speakers-title" className="hover:text-[#007A6E]">
                      Speakers
                    </Link>
                  </li>
                  <li>
                    <Link href="/#sponsors" className="hover:text-[#007A6E]">
                      Sponsors
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[12px] font-medium text-[#231F20]/50">
                  Information
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5 text-[13px]">
                  <li>
                    <a
                      href="mailto:contact@kgcesummit.org"
                      className="hover:text-[#007A6E]"
                    >
                      Contact
                    </a>
                  </li>
                  <li>
                    <Link href="/#theme" className="hover:text-[#007A6E]">
                      Manifesto
                    </Link>
                  </li>
                  <li>
                    <span className="text-[#231F20]/60">
                      King George&apos;s College
                    </span>
                  </li>
                  <li>
                    <span className="text-[#231F20]/60">© KGC E-Cell</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between md:col-span-7">
              <p className="max-w-lg text-[14px] leading-[1.65] text-[#231F20]/75">
                With a focus on real engineering and founder execution, KGC
                E-Summit is designed to bring student builders, operators, and
                early-stage investors together on campus.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-[12px] font-medium uppercase tracking-[0.14em] text-[#231F20]/70">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#007A6E]"
                >
                  Instagram
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#007A6E]"
                >
                  LinkedIn
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#007A6E]"
                >
                  X
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#007A6E]"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AboutPageClient;
