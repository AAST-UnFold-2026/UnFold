'use client';

import React from 'react';
import { motion } from 'framer-motion';

// ── Company logos (SVG inline — no external deps, no copyright issues) ─────────
// FANG + top Egyptian companies, rendered as clean SVG wordmarks/icons

const companies = [
  {
    name: 'Google',
    svg: (
      <svg viewBox="0 0 74 24" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.24 12.27v-2.7h9.04c.09.47.14.97.14 1.53 0 1.9-.52 4.25-2.2 5.93-1.63 1.7-3.72 2.61-6.5 2.61C4.48 19.64 0 15.3 0 9.82S4.48 0 9.74 0c2.85 0 4.88 1.12 6.4 2.57L14.2 4.5C13.1 3.47 11.6 2.7 9.74 2.7c-3.84 0-6.84 3.1-6.84 6.94s3 6.94 6.84 6.94c2.49 0 3.9-.99 4.81-1.9.74-.74 1.22-1.8 1.41-3.24H9.24V12.27z" fill="rgba(255,255,255,0.85)"/>
        <path d="M36.01 9.82c0 5.3-4.15 9.22-9.23 9.22s-9.23-3.92-9.23-9.22 4.15-9.22 9.23-9.22 9.23 3.92 9.23 9.22zm-4.04 0c0-3.3-2.4-5.57-5.19-5.57-2.79 0-5.19 2.27-5.19 5.57s2.4 5.57 5.19 5.57c2.79 0 5.19-2.27 5.19-5.57z" fill="rgba(255,255,255,0.85)"/>
        <path d="M54.01 9.82c0 5.3-4.15 9.22-9.23 9.22s-9.23-3.92-9.23-9.22 4.15-9.22 9.23-9.22 9.23 3.92 9.23 9.22zm-4.04 0c0-3.3-2.4-5.57-5.19-5.57-2.79 0-5.19 2.27-5.19 5.57s2.4 5.57 5.19 5.57c2.79 0 5.19-2.27 5.19-5.57z" fill="rgba(255,255,255,0.85)"/>
        <path d="M71.19.97v17.67c0 7.27-4.29 10.25-9.36 10.25-4.78 0-7.65-3.2-8.73-5.82l3.52-1.47c.67 1.6 2.31 3.49 5.21 3.49 3.41 0 5.52-2.1 5.52-6.06v-1.49h-.14c-1.02 1.26-2.97 2.36-5.44 2.36-5.17 0-9.91-4.5-9.91-10.29C51.86 4.47 56.6 0 61.77 0c2.47 0 4.42 1.1 5.44 2.33h.14V.97h3.84zm-3.55 8.89c0-3.24-2.16-5.61-4.91-5.61-2.79 0-5.13 2.37-5.13 5.61 0 3.21 2.34 5.54 5.13 5.54 2.75 0 4.91-2.33 4.91-5.54z" fill="rgba(255,255,255,0.85)"/>
      </svg>
    ),
  },
  {
    name: 'Meta',
    svg: (
      <svg viewBox="0 0 88 24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 24V0h5.14l10.01 14.4L25.16 0h5.14v24h-4.6V7.36L16.36 19.5h-2.42L4.6 7.36V24H0zM44.5 24.38c-2.88 0-5.3-.62-7.26-1.86-1.94-1.24-3.4-2.94-4.36-5.1-.96-2.16-1.44-4.62-1.44-7.38 0-2.76.48-5.22 1.44-7.38.96-2.16 2.42-3.86 4.36-5.1C39.2.32 41.62-.3 44.5-.3c2.88 0 5.3.62 7.26 1.86 1.94 1.24 3.4 2.94 4.36 5.1.96 2.16 1.44 4.62 1.44 7.38 0 2.76-.48 5.22-1.44 7.38-.96 2.16-2.42 3.86-4.36 5.1-1.96 1.24-4.38 1.86-7.26 1.86zm0-4.02c1.8 0 3.28-.44 4.44-1.32 1.16-.88 2.02-2.1 2.58-3.66.56-1.56.84-3.36.84-5.4 0-2.04-.28-3.84-.84-5.4-.56-1.56-1.42-2.78-2.58-3.66C47.78 0 46.3-.44 44.5-.44c-1.8 0-3.28.44-4.44 1.32-1.16.88-2.02 2.1-2.58 3.66-.56 1.56-.84 3.36-.84 5.4 0 2.04.28 3.84.84 5.4.56 1.56 1.42 2.78 2.58 3.66 1.16.88 2.64 1.32 4.44 1.32zM62.26 24V3.96h-7.2V0h19v3.96h-7.2V24h-4.6zM77.56 24V0H88v3.96h-5.84v6h5.52v3.96h-5.52v6.12H88V24H77.56z" fill="rgba(255,255,255,0.85)"/>
      </svg>
    ),
  },
  {
    name: 'Amazon',
    svg: (
      <svg viewBox="0 0 100 30" height="26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="22" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="22" fill="rgba(255,255,255,0.85)">amazon</text>
        <path d="M15 28 Q50 35 85 28" stroke="#FF9900" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M83 26 L87 28 L83 30" fill="#FF9900"/>
      </svg>
    ),
  },
  {
    name: 'Apple',
    svg: (
      <svg viewBox="0 0 24 28" height="30" fill="rgba(255,255,255,0.85)" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.08 14.88c-.03-3.25 2.65-4.82 2.77-4.9-1.51-2.21-3.86-2.51-4.7-2.54-2-.2-3.92 1.18-4.94 1.18-1.02 0-2.59-1.15-4.26-1.12-2.19.03-4.22 1.27-5.34 3.22-2.28 3.96-.58 9.82 1.64 13.03 1.09 1.57 2.38 3.33 4.07 3.27 1.64-.07 2.26-1.05 4.24-1.05 1.98 0 2.55 1.05 4.28.98 1.76-.03 2.87-1.6 3.94-3.18 1.25-1.82 1.76-3.6 1.79-3.69-.04-.02-3.45-1.33-3.49-5.2zM16.67 4.97c.91-1.1 1.52-2.63 1.35-4.15-1.31.05-2.88.87-3.82 1.97-.84.97-1.57 2.52-1.37 4.01 1.45.11 2.93-.74 3.84-1.83z"/>
      </svg>
    ),
  },
  {
    name: 'Netflix',
    svg: (
      <svg viewBox="0 0 90 24" height="26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="20" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="22" fill="rgba(255,255,255,0.85)" letterSpacing="-0.5">NETFLIX</text>
      </svg>
    ),
  },
  {
    name: 'Microsoft',
    svg: (
      <svg viewBox="0 0 108 24" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="11" height="11" fill="#F25022"/>
        <rect x="12.5" y="0" width="11" height="11" fill="#7FBA00"/>
        <rect x="0" y="12.5" width="11" height="11" fill="#00A4EF"/>
        <rect x="12.5" y="12.5" width="11" height="11" fill="#FFB900"/>
        <text x="28" y="17.5" fontFamily="Arial, sans-serif" fontWeight="600" fontSize="15" fill="rgba(255,255,255,0.85)">Microsoft</text>
      </svg>
    ),
  },
  // Egyptian companies
  {
    name: 'Vodafone EG',
    svg: (
      <svg viewBox="0 0 100 24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="#E60000"/>
        <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 9c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" fill="white"/>
        <text x="28" y="17" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="13" fill="rgba(255,255,255,0.85)">Vodafone</text>
      </svg>
    ),
  },
  {
    name: 'Orange EG',
    svg: (
      <svg viewBox="0 0 100 24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="4" width="20" height="16" rx="3" fill="#FF6600"/>
        <text x="4" y="16" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11" fill="white">Or</text>
        <text x="26" y="17" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="13" fill="rgba(255,255,255,0.85)">Orange Egypt</text>
      </svg>
    ),
  },
  {
    name: 'CIB',
    svg: (
      <svg viewBox="0 0 80 24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="2" width="20" height="20" rx="3" fill="#003087"/>
        <text x="3" y="17" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="13" fill="white">CIB</text>
        <text x="26" y="17" fontFamily="Arial, sans-serif" fontWeight="600" fontSize="12" fill="rgba(255,255,255,0.75)">Egypt</text>
      </svg>
    ),
  },
  {
    name: 'Banque Misr',
    svg: (
      <svg viewBox="0 0 110 24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="2" width="20" height="20" rx="3" fill="#006400"/>
        <path d="M4 7h12v3H4zm0 4h12v3H4zm0 4h12v3H4z" fill="white" opacity="0.7"/>
        <text x="26" y="17" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="13" fill="rgba(255,255,255,0.85)">Banque Misr</text>
      </svg>
    ),
  },
  {
    name: 'Jumia',
    svg: (
      <svg viewBox="0 0 80 24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="3" width="20" height="18" rx="4" fill="#F68B1E"/>
        <text x="3" y="16" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11" fill="white">Ju</text>
        <text x="26" y="17" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="15" fill="rgba(255,255,255,0.85)">Jumia</text>
      </svg>
    ),
  },
  {
    name: 'Swvl',
    svg: (
      <svg viewBox="0 0 70 24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="3" width="20" height="18" rx="4" fill="#6C2BD9"/>
        <text x="3" y="16" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11" fill="white">Sw</text>
        <text x="26" y="17" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="15" fill="rgba(255,255,255,0.85)">Swvl</text>
      </svg>
    ),
  },
  {
    name: 'Paymob',
    svg: (
      <svg viewBox="0 0 90 24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="3" width="20" height="18" rx="4" fill="#0B2870"/>
        <text x="2" y="16" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="10" fill="white">Pay</text>
        <text x="26" y="17" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="15" fill="rgba(255,255,255,0.85)">Paymob</text>
      </svg>
    ),
  },
  {
    name: 'Fawry',
    svg: (
      <svg viewBox="0 0 80 24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="3" width="20" height="18" rx="4" fill="#009B4E"/>
        <text x="3" y="16" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11" fill="white">F+</text>
        <text x="26" y="17" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="15" fill="rgba(255,255,255,0.85)">Fawry</text>
      </svg>
    ),
  },
];

// ─── Single ticker row ─────────────────────────────────────────────────────────
function TickerRow({ reverse = false }: { reverse?: boolean }) {
  // Duplicate for seamless loop
  const items = [...companies, ...companies];
  const totalW = companies.length * 268; // 268px per item (matches Framer source)

  return (
    <div className="relative overflow-hidden w-full" style={{ height: '90px' }}>
      {/* Left fade mask */}
      <div
        className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none"
        style={{ width: '120px', background: 'linear-gradient(to right, #020008, transparent)' }}
      />
      {/* Right fade mask */}
      <div
        className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none"
        style={{ width: '120px', background: 'linear-gradient(to left, #020008, transparent)' }}
      />

      <motion.ul
        className="flex items-center h-full m-0 p-0"
        style={{ listStyle: 'none', width: `${totalW * 2}px`, gap: 0 }}
        animate={{ x: reverse ? [0, totalW] : [0, -totalW] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((company, i) => (
          <li
            key={`${company.name}-${i}`}
            className="flex items-center justify-center flex-shrink-0"
            style={{ width: '268px', height: '90px' }}
          >
            <div className="flex items-center justify-center w-full h-full relative">
              {/* Logo */}
              <motion.div
                className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.2 }}
              >
                {company.svg}
              </motion.div>

              {/* Vertical divider line (Framer style) */}
              <div
                className="absolute right-0 top-1/2 -translate-y-1/2"
                style={{ width: '1px', height: '40px', background: 'rgba(234,234,234,0.18)' }}
              />
            </div>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export default function CompanyTicker() {
  return (
    <section className="w-full py-16 bg-[#020008] relative overflow-hidden">

      {/* Section header */}
      <motion.div
        className="text-center mb-10 px-4"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-xs font-semibold tracking-[0.25em] uppercase mb-3" style={{ color: 'rgba(199,159,255,0.6)' }}>
          Trusted by leading companies
        </p>
        <h2 className="text-white font-black text-2xl xl:text-3xl">
          Where our students work
        </h2>
      </motion.div>

      {/* Top border line */}
      <div className="w-full h-px mb-0" style={{ background: 'rgba(234,234,234,0.12)' }} />

      {/* Ticker rows */}
      <TickerRow />
      <div className="w-full h-px" style={{ background: 'rgba(234,234,234,0.12)' }} />
      <TickerRow reverse />

      {/* Bottom border line */}
      <div className="w-full h-px mt-0" style={{ background: 'rgba(234,234,234,0.12)' }} />

      {/* Ambient purple glow behind */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(132,45,255,0.06) 0%, transparent 70%)',
        }}
      />
    </section>
  );
}