import Image from 'next/image';
import Link from 'next/link';

export default function BrandLogo({ footer = false }) {
  return <Link className={`brand${footer ? ' brand-footer' : ''}`} href="/" aria-label="SAWP Steel Limited home"><Image src="/sawpsteel-banner.png" alt="Vizag Profiles Group and SAWP Steel Limited" width={2172} height={724} loading={footer ? 'lazy' : 'eager'} /></Link>;
}
