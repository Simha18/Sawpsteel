export default function sitemap() {
  const pages = [
    ['', 1],
    ['/about', 0.8],
    ['/management', 0.6],
    ['/msproducts', 0.9],
    ['/nails', 0.9],
    ['/highcarbonwire', 0.9],
    ['/galvanizewire', 0.9],
    ['/quality', 0.7],
    ['/capabilities', 0.7],
    ['/certificates', 0.6],
    ['/csr', 0.5],
    ['/brochure', 0.7],
    ['/contact', 0.8],
  ];
  return pages.map(([path, priority]) => ({
    url: `https://sawpsteel.com${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority,
  }));
}
