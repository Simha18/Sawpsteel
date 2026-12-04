import Image from 'next/image';
import Link from 'next/link';

export default function BrandLogo({ footer = false }) {
  return <Link className={`brand${footer ? ' brand-footer' : ''}`} href="/" aria-label="SAWP Steel Pvt Ltd home"><Image src="/sawpsteel-logo-inverse.svg" alt="SAWP Steel Pvt Ltd" width={960} height={250} loading={footer ? 'lazy' : 'eager'} /></Link>;
}
