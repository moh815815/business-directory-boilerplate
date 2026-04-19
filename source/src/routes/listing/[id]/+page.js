import { listings } from '$lib/data/store.js';
import { error } from '@sveltejs/kit';

export function load({ params }) {
  const listing = listings.find(l => l.id === params.id);
  if (!listing) throw error(404, 'النشاط التجاري غير موجود');
  return { listing };
}

export function entries() {
  return listings.map(l => ({ id: l.id }));
}
