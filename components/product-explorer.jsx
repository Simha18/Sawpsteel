'use client';

import { useMemo, useState } from 'react';
import ProductCard from './product-card';

const filters = ['All products', 'Construction', 'Manufacturing', 'Export'];

export default function ProductExplorer({ products }) {
  const [activeFilter, setActiveFilter] = useState('All products');
  const visibleProducts = useMemo(() => {
    if (activeFilter === 'All products') return products;
    return products.filter((product) => product.audiences.includes(activeFilter));
  }, [activeFilter, products]);

  return <>
    <div className="product-filter" role="group" aria-label="Filter products by customer type">
      <span>Show products for</span>
      {filters.map((filter) => <button className={filter === activeFilter ? 'active' : ''} type="button" key={filter} aria-pressed={filter === activeFilter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
    </div>
    <div className="filter-result" aria-live="polite">Showing {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'} for {activeFilter.toLowerCase()}.</div>
    <div className="product-grid">{visibleProducts.map((product) => <ProductCard product={product} key={product.slug} />)}</div>
  </>;
}
