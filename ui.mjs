import { contactUrl } from './content.mjs';
export const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const whatsapp = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.3-4.1A8 8 0 1 1 20 11.6Z"/><path d="M9 8.4c.3 2.7 2 4.5 4.8 5.4l1.3-1.3 1.4.9c.2 1.3-.6 2.1-1.7 2-4.4-.4-7.6-4.2-7.4-6.5.1-.9.7-1.4 1.6-1.4l.8 1.5-.8 1"/></svg>';
export const chevron = direction => `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${direction==='left'?'M14 6l-6 6 6 6':'M10 6l6 6-6 6'}"/></svg>`;
export const pin = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
export const contactLink = (label, cls='button', message) => `<a class="${cls}" href="${esc(contactUrl(message))}" target="_blank" rel="noopener noreferrer">${whatsapp}<span>${esc(label)}</span></a>`;
export const portrait = (kind, cls='', alt='', eager=false) => `<img class="${cls}" src="/portrait-${kind}.webp" ${kind==='suit'?'srcset="/portrait-suit-small.webp 640w, /portrait-suit.webp 1024w" sizes="(max-width:650px) 390px, 540px"':''} width="${kind==='suit'?1024:1122}" height="${kind==='suit'?1536:1402}" alt="${esc(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
export const rings = cls => `<div class="${cls}" aria-hidden="true"><i></i><i></i><i></i></div>`;
