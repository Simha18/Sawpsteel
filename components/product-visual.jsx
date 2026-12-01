import Image from 'next/image';

export default function ProductVisual({ product, large = false }) {
  return (
    <div className={`product-visual ${product.visual}${large ? ' product-visual-large' : ''}`}>
      <Image src={product.image} alt={product.imageAlt} fill sizes={large ? '(max-width: 700px) 100vw, 50vw' : '(max-width: 700px) 50vw, 25vw'} className="product-photo" />
      <span className="product-number">{product.number}</span>
      <span className="visual-label">{product.label || product.name}</span>
    </div>
  );
}
