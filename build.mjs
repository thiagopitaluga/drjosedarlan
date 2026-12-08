import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { doctor as d, contactUrl } from './content.mjs';
import { esc, contactLink, whatsapp } from './ui.mjs';
import { hero, manifesto, serviceGallery, pillars, journey, wordBands, purpose, questions, welcome, location } from './sections.mjs';
const jsonLd={
  '@context':'https://schema.org','@type':'Physician',name:d.fullName,url:d.url,image:`${d.url}/portrait-coat.webp`,telephone:'+55 11 93407-2227',medicalSpecialty:['Neurology'],
  address:{'@type':'PostalAddress',streetAddress:d.address,addressLocality:'Jundiaí',addressRegion:'SP',postalCode:d.postalCode,addressCountry:'BR'},sameAs:[d.instagram],
};
const html=`<!doctype html><html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#173e38">
<title>Dr. José Darlan | Neurologista em Jundiaí</title><meta name="description" content="Neurologia e neurofisiologia clínica em Jundiaí com o Dr. José Darlan. Consulta neurológica, doenças neuromusculares e eletroneuromiografia. Agende pelo WhatsApp.">
<link rel="canonical" href="${d.url}/"><link rel="icon" href="/favicon.png" type="image/png">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:title" content="Dr. José Darlan · Neurologia em Jundiaí"><meta property="og:description" content="Ciência para compreender. Cuidado para acompanhar. Conheça o atendimento e fale com a equipe."><meta property="og:url" content="${d.url}/"><meta property="og:image" content="${d.url}/social-preview.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/bodoni-regular.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="/manrope-regular.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="/styles.css"><script type="module" src="/app.js"></script><script type="application/ld+json">${JSON.stringify(jsonLd)}</script></head>
<body><a class="skip" href="#conteudo">Pular para o conteúdo</a><header class="header glass"><a class="header-place" href="#contato">Jundiaí, SP</a><a class="wordmark" href="#inicio" aria-label="Dr. José Darlan, início"><span class="brand-name">Dr. José Darlan</span><span class="brand-specialty">NEUROLOGIA</span></a>${contactLink('Agendar','button button-small')}<span class="page-progress" aria-hidden="true"></span></header>
<main id="conteudo">${hero()}${manifesto()}${serviceGallery()}${pillars()}${journey()}${wordBands()}${purpose()}${questions()}${welcome()}${location()}</main>
<footer><a class="footer-wordmark" href="#inicio">Dr. José Darlan</a><p>${esc(d.fullName)}<br>${esc(d.crm)} · ${esc(d.rqe)}<br>${esc(d.neuroRqe)}</p><button class="motion-toggle" type="button" aria-pressed="false" hidden>Reduzir animações</button><div class="footer-bottom"><span>© ${new Date().getFullYear()} · Todos os direitos reservados.</span><p>Conteúdo informativo. Em situações de urgência, procure um serviço de emergência.</p></div></footer>
<a class="mobile-contact" href="${esc(contactUrl())}" target="_blank" rel="noopener noreferrer">${whatsapp}<span>Agendar consulta</span></a></body></html>`;
await mkdir('dist',{recursive:true});await writeFile('dist/index.html',html);
const assets=['styles.css','app.js','favicon.png','portrait-suit.webp','portrait-coat.webp','portrait-suit-small.webp','social-preview.jpg','bodoni-regular.ttf','bodoni-italic.ttf','manrope-regular.ttf','manrope-semibold.ttf'];
for(const asset of assets) await copyFile(asset,`dist/${asset}`);
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${d.url}/sitemap.xml\n`);
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${d.url}/</loc></url></urlset>`);
const vercel=JSON.parse(await readFile('vercel.json','utf8'));
const hash=createHash('sha256').update(JSON.stringify(jsonLd)).digest('base64');
const csp=vercel.headers[0].headers.find(h=>h.key==='Content-Security-Policy');csp.value=csp.value.replace(/'sha256-[^']*'/,`'sha256-${hash}'`);
await writeFile('vercel.json',JSON.stringify(vercel,null,2)+'\n');console.log(`Built editorial page and ${assets.length} local assets.`);
