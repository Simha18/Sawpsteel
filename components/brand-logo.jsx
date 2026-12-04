import Image from 'next/image';
import Link from 'next/link';

export default function BrandLogo({ footer = false }) {
  return <Link className={`brand${footer ? ' brand-footer' : ''}`} href="/" aria-label="SAWP Steel Limited home"><Image src="/sawpsteel-logo-inverse.svg" alt="SAWP Steel Limited" width={960} height={250} loading={footer ? 'lazy' : 'eager'} /></Link>;
}
