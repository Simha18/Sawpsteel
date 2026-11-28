export default function ProductVisual({ product, large = false }) {
  return (
    <div className={`product-visual ${product.visual}${large ? ' product-visual-large' : ''}`} aria-hidden="true">
      <span className="product-number">{product.number}</span>
      {product.rings ? <div className={`wire-rings ${product.rings}`}>{[1, 2, 3, 4].map((ring) => <i key={ring} />)}</div> : <div className="nail-art">{[1, 2, 3, 4, 5].map((nail) => <i key={nail} />)}</div>}
      <span className="visual-label">{product.label}</span>
    </div>
  );
}
