import Image from 'next/image';
import Link from 'next/link';

export default function BrandLogo({ footer = false }) {
  return <Link className={`brand${footer ? ' brand-footer' : ''}`} href="/" aria-label="SAWP Steel Limited home"><Image src="/sawpsteel-brand.png" alt="SAWP Steel Pvt Ltd" width={2172} height={724} loading={footer ? 'lazy' : 'eager'} /></Link>;
}
