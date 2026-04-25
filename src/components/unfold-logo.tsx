'use client'

import { useId, type ReactElement, type ReactNode } from 'react'

interface UnfoldLogoProps {
  size?: number
  className?: string
  // className is for color overrides only (e.g. text-white, text-foreground, text-marketing-text)
  // font, weight, size, spacing, and mark dimensions are controlled by this component — do not pass those via className
  text?: string
  showMark?: boolean
  // Wraps the SVG mark element only — use for motion wrappers that animate the mark independently of the text
  markWrapper?: (mark: ReactElement) => ReactNode
}

const MARK_PATH =
  'M1.82289 15.1242C0.0103572 19.601 -0.463885 24.5271 0.460203 29.2798C1.38418 34.0322 3.66499 38.3978 7.01403 41.8241C10.3631 45.2505 14.6302 47.5839 19.2754 48.5293C23.9209 49.4746 28.7359 48.9893 33.1117 47.135C37.4874 45.2807 41.2276 42.1404 43.8589 38.1115C43.929 38.0041 43.9983 37.8961 44.0667 37.7876C44.1151 37.7111 44.163 37.6341 44.2106 37.5569V49H46.0527C50.789 49 55.419 47.5631 59.357 44.8709C63.2952 42.179 66.3646 38.3525 68.177 33.8756C69.9897 29.399 70.4639 24.4729 69.5397 19.7202C68.6157 14.9678 66.3352 10.6022 62.986 7.17591C59.6369 3.74946 55.3698 1.41612 50.7246 0.470822C46.0791 -0.474591 41.2641 0.0105971 36.8883 1.86496C32.5126 3.71933 28.7725 6.85958 26.1412 10.8885C26.0215 11.0719 25.9042 11.2569 25.7894 11.4431V1.46082e-05H23.9473C19.211 1.46082e-05 14.581 1.43694 10.6429 4.12906C6.70484 6.82105 3.63543 10.6474 1.82289 15.1242ZM22.1053 24.5V3.85506C18.7478 4.16862 15.5093 5.3357 12.6898 7.26297C9.35749 9.54088 6.76039 12.7787 5.22669 16.5667C3.69299 20.3548 3.29171 24.5229 4.07358 28.5444C4.85544 32.5658 6.78536 36.2596 9.61912 39.1589C12.453 42.0581 16.0636 44.0324 19.9943 44.8324C23.9249 45.6323 27.9991 45.2218 31.7018 43.6527C35.2557 42.1467 38.314 39.6382 40.5228 36.4245C38.8488 37.2375 36.9763 37.6924 35 37.6924C27.8785 37.6924 22.1053 31.7858 22.1053 24.5ZM47.8947 45.1449V24.5C47.8947 17.2141 42.1214 11.3077 35 11.3077C33.0237 11.3077 31.1512 11.7625 29.4772 12.5755C31.686 9.36178 34.7443 6.85325 38.2982 5.3473C42.0009 3.77822 46.0751 3.36768 50.0057 4.16759C53.9364 4.96748 57.547 6.94194 60.3809 9.84109C63.2147 12.7404 65.1446 16.4342 65.9263 20.4556C66.7083 24.4771 66.307 28.6452 64.7733 32.4333C63.2398 36.2213 60.6426 39.4592 57.3102 41.737C54.4908 43.6643 51.2523 44.8313 47.8947 45.1449ZM34.8157 33.9213C29.8751 33.8221 25.8883 29.743 25.7913 24.6885H29.2759C32.0248 25.3295 34.1889 27.5432 34.8157 30.3557V33.9213ZM35.1841 33.9213C40.1247 33.8221 44.1117 29.743 44.2087 24.6885H40.7241C37.9748 25.3295 35.8108 27.5436 35.1841 30.3564V33.9213ZM44.2087 24.3115C44.1117 19.257 40.1247 15.1779 35.1841 15.0788V18.6436C35.8108 21.4562 37.9746 23.6703 40.7235 24.3115H44.2087ZM34.8157 15.0788C29.8753 15.1779 25.8883 19.257 25.7913 24.3115H29.2765C32.0252 23.6703 34.189 21.4566 34.8157 18.6443V15.0788Z'

export function UnfoldLogo({ size = 16, className, text = 'UNFOLD', showMark = true, markWrapper }: UnfoldLogoProps) {
  const uid = useId()
  const clipId = `logo-${uid.replace(/:/g, '')}`
  // Canonical baseline: size=16 → mark 44×31. Scale proportionally, preserving viewBox 70/49 ratio.
  const markH = size * (31 / 16)
  const markW = markH * (70 / 49)
  const gap = size / 2

  const markEl: ReactElement = (
    <svg
      width={markW}
      height={markH}
      viewBox="0 0 70 49"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <g clipPath={`url(#${clipId})`}>
        <path fillRule="evenodd" clipRule="evenodd" d={MARK_PATH} fill="currentColor" />
      </g>
      <defs>
        <clipPath id={clipId}>
          <rect width="70" height="49" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )

  return (
    <span
      className={`inline-flex items-center${className ? ` ${className}` : ''}`}
      style={{ gap }}
    >
      {showMark && (markWrapper ? markWrapper(markEl) : markEl)}
      <span
        style={{
          fontFamily: 'var(--font-wordmark), sans-serif',
          fontSize: `${size}px`,
          fontWeight: 900,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          lineHeight: 1,
        }}
      >
        {text}
      </span>
    </span>
  )
}
