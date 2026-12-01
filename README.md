# SAWP Steel website

Multi-page corporate website built with Next.js App Router and React.

## Getting started

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then serve it with `npm start`.

## Project structure

```text
app/                 Route pages, layouts, metadata, sitemap and robots routes
  about/             Company history
  management/        Leadership
  msproducts/         M S wire product detail
  nails/              Wire nails product detail
  highcarbonwire/     Prestressed concrete wire product detail
  galvanizewire/      Galvanized wire product detail
  quality/            Quality policy
  capabilities/       Laboratory and testing capabilities
  certificates/       Certificate request information
  csr/                Corporate social responsibility
  brochure/           Brochure landing page
  contact/            Sales contact and quote enquiry
components/          Shared navigation, footer, page hero, product and form components
lib/                  Shared product/company content and SEO helpers
public/images/        SAWP Steel product and industrial photos used throughout the site
```

## Page routes

| Page | Route |
| --- | --- |
| Home | `/` |
| About us | `/about` |
| Management | `/management` |
| M S Wire | `/msproducts` |
| Wire Nails | `/nails` |
| Prestressed Concrete Wire | `/highcarbonwire` |
| Galvanized Wires | `/galvanizewire` |
| Quality Policies | `/quality` |
| Capabilities | `/capabilities` |
| Certificates | `/certificates` |
| CSR | `/csr` |
| Brochure | `/brochure` |
| Contact Us | `/contact` |

## Content and SEO

- Product and company facts are maintained in `lib/site-data.js`.
- Each route defines its own title, description, canonical URL and social metadata.
- `app/sitemap.js`, `app/robots.js` and `app/icon.svg` provide crawler and browser assets.
- Product detail pages include Product structured data; the home page includes Organization structured data.
- The home page product explorer filters products by buyer segment; product pages include expandable FAQs.
- Product photography is served locally from `public/images`, so image rendering does not depend on the old site being online.
- Contact-form requests use a `mailto:` handoff to `info@sawpsteel.com`. A server-side submission endpoint is not configured.
- The brochure currently links to the PDF published on the existing sawpsteel.com site. Certificate image files were not available in this project, so that page asks visitors to request the current documents.

## Product detail review

The product specification content is transcribed from the currently published website. Confirm sizes, standards, capacities and certification status with the SAWP Steel technical team before publishing changes or using the content in quotations.
