
'use client';

import Script from 'next/script';

const DEFAULT_SCRIPTS = [
  'https://cdn.tailwindcss.com'
];

export function LegacyScripts({ scripts = DEFAULT_SCRIPTS }) {
  return scripts.map((src) => (
    <Script key={src} src={src} strategy="afterInteractive" />
  ));
}

export default function LegacyPage({ html, scripts = DEFAULT_SCRIPTS }) {
  return (
    <>
      <LegacyScripts scripts={scripts} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
