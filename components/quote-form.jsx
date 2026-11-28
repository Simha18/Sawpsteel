'use client';

import { useEffect, useState } from 'react';

const productOptions = ['M S Wire', 'Prestressed Concrete Wire', 'Galvanized Wires', 'Wire Nails', 'Multiple products'];

export default function QuoteForm() {
  const [status, setStatus] = useState('');
  const [initialProduct, setInitialProduct] = useState('');

  useEffect(() => {
    const requestedProduct = new URLSearchParams(window.location.search).get('product') || '';
    if (productOptions.includes(requestedProduct)) setInitialProduct(requestedProduct);
  }, []);

  function submitEnquiry(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Sales enquiry: ${form.get('product')}`;
    const lines = [
      `Name: ${form.get('name')}`,
      `Company: ${form.get('company') || 'Not provided'}`,
      `Email: ${form.get('email')}`,
      `Phone: ${form.get('phone')}`,
      `Product: ${form.get('product')}`,
      `Estimated quantity: ${form.get('quantity') || 'Not provided'}`,
      '',
      'Requirement details:',
      form.get('details') || 'Not provided',
    ];
    setStatus('Opening your email app with the enquiry details…');
    window.location.href = `mailto:info@sawpsteel.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  }

  return (
    <form className="quote-form" onSubmit={submitEnquiry}>
      <div className="form-head"><div><p className="eyebrow eyebrow-dark">Quick enquiry</p><h2>Request a quote</h2></div><span className="required-note">* Required fields</span></div>
      <div className="form-row"><label>Your name *<input name="name" autoComplete="name" required placeholder="Full name" /></label><label>Company<input name="company" autoComplete="organization" placeholder="Company name" /></label></div>
      <div className="form-row"><label>Work email *<input type="email" name="email" autoComplete="email" required placeholder="you@company.com" /></label><label>Phone *<input type="tel" name="phone" autoComplete="tel" required placeholder="Country code + number" /></label></div>
      <div className="form-row"><label>Product of interest *<select name="product" required value={initialProduct} onChange={(event) => setInitialProduct(event.target.value)}><option value="" disabled>Select a product</option>{productOptions.map((product) => <option key={product}>{product}</option>)}</select></label><label>Estimated quantity<input name="quantity" placeholder="Quantity and unit" /></label></div>
      <label>Requirement details<textarea name="details" rows="4" placeholder="Size, grade, finish, application or delivery location" /></label>
      <button className="button button-dark" type="submit">Prepare enquiry <span>↗</span></button>
      <p className="form-foot">Your email app will open with the enquiry details ready to send.</p>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
