import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { doctor as d, contactUrl, services, steps, faq } from './content.mjs';

const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const whatsapp = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.3-4.1A8 8 0 1 1 20 11.6Z"/><path d="M9 8.4c.3 2.7 2 4.5 4.8 5.4l1.3-1.3 1.4.9c.2 1.3-.6 2.1-1.7 2-4.4-.4-7.6-4.2-7.4-6.5.1-.9.7-1.4 1.6-1.4l.8 1.5-.8 1"/></svg>';
const pin = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
const link = (label, cls = 'button', message) => `<a class="${cls}" href="${esc(contactUrl(message))}" target="_blank" rel="noopener noreferrer">${whatsapp}<span>${label}</span></a>`;

const jsonLd = {
  '@context':'https://schema.org', '@type':'Physician', name:d.fullName,
  url:d.url, image:`${d.url}/portrait-coat.webp`, telephone:'+55 11 93407-2227',
  medicalSpecialty:['Neurology'],
  address:{'@type':'PostalAddress',streetAddress:d.address,addressLocality:'Jundiaí',addressRegion:'SP',postalCode:d.postalCode,addressCountry:'BR'},
  sameAs:[d.instagram],
};

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#173e38">
<title>Dr. José Darlan | Neurologista em Jundiaí</title>
<meta name="description" content="Neurologia e neurofisiologia clínica em Jundiaí com o Dr. José Darlan. Consulta neurológica, doenças neuromusculares e eletroneuromiografia. Agende pelo WhatsApp.">
<link rel="canonical" href="${d.url}/"><link rel="icon" href="/favicon.png" type="image/png">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:title" content="Dr. José Darlan · Neurologia em Jundiaí">
<meta property="og:description" content="Ciência para compreender. Cuidado para acompanhar. Conheça o atendimento e fale com a equipe.">
<meta property="og:url" content="${d.url}/"><meta property="og:image" content="${d.url}/social-preview.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/bodoni-regular.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="/manrope-regular.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="/portrait-suit.webp" as="image" fetchpriority="high">
<link rel="stylesheet" href="/styles.css"><script src="/app.js" defer></script>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="header glass">
  <a class="header-place" href="#contato">Jundiaí, SP</a>
  <a class="wordmark" href="#inicio" aria-label="Dr. José Darlan, início">Dr. José Darlan<span>NEUROLOGIA</span></a>
  ${link('Agendar', 'button button-small')}
</header>
<main id="conteudo">
<section class="hero" id="inicio" aria-labelledby="hero-title">
  <div class="hero-arch" aria-hidden="true"></div><div class="hero-orbit" aria-hidden="true"></div>
  <h1 id="hero-title"><span>Dr.</span> José Darlan</h1>
  <div class="hero-copy">
    <p class="hero-profession">Neurologista e<br>neurofisiologista clínico.</p>
    <p class="hero-promise">Seu cuidado começa com uma boa conversa.</p>
    <p class="hero-description">Avaliação neurológica para adultos, com atenção à sua história e ao que você sente.</p>
    ${link('Agendar consulta')}
    <p class="microcopy">Atendimento presencial em Jundiaí</p>
  </div>
  <img class="hero-portrait" src="/portrait-suit.webp" srcset="/portrait-suit-small.webp 640w, /portrait-suit.webp 1024w" sizes="(max-width: 650px) 365px, 520px" width="1024" height="1536" alt="Dr. José Darlan, sorrindo, de terno azul e gravata clara" fetchpriority="high" decoding="async">
  <div class="hero-aside"><span class="line-symbol" aria-hidden="true"><svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="32"/><path d="M12 40h16l7-15 10 30 8-15h15"/></svg></span><p>Ciência para<br>compreender.<br><em>Cuidado para<br>acompanhar.</em></p></div>
  <div class="hero-note glass"><span>Uma escuta atenta.<br>Um olhar para você.</span><a href="#cuidado" aria-label="Conhecer o cuidado neurológico"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg></a></div>
  <div class="hero-foot"><span>${esc(d.crm)}</span><a href="#sobre">Conheça o médico</a><span>Neurologia · RQE 55704</span></div>
</section>

<section class="manifesto section-pad" id="cuidado" aria-labelledby="manifesto-title">
  <div class="manifesto-head"><p>Cuidar começa por compreender.</p><span>Escuta. Ciência. Presença.</span></div>
  <h2 id="manifesto-title">Antes de olhar os exames,<br><span class="manifesto-highlight">é preciso ouvir a sua história.</span></h2>
  <div class="manifesto-bottom"><span class="fine-orbit" aria-hidden="true"></span><p>Uma queixa não conta tudo sobre uma pessoa. A consulta é o espaço para reunir o que você sente, o seu histórico e a avaliação clínica.</p></div>
</section>

<section class="services section-pad" aria-labelledby="services-title">
  <div class="section-intro"><h2 id="services-title">O sistema nervoso vai<br><em>além do cérebro.</em></h2><p>Um olhar dedicado à neurologia, com atuação em doenças neuromusculares e do sistema nervoso periférico.</p></div>
  <div class="service-list">${services.map(s=>`<article class="service"><h3>${s.title}</h3><div><p>${s.text}</p><span class="service-tags">${s.tags}</span></div><a class="service-contact" href="${esc(contactUrl('Olá! Gostaria de informações sobre '+s.title.toLowerCase()+' com o Dr. José Darlan em Jundiaí.'))}" target="_blank" rel="noopener noreferrer" aria-label="Consultar sobre ${s.title.toLowerCase()}">${whatsapp}</a></article>`).join('')}</div>
  <div class="service-bottom"><p>Tem dúvidas sobre qual atendimento procurar?<br>A equipe pode orientar o seu agendamento.</p>${link('Falar com a equipe','button button-outline')}</div>
</section>

<section class="about section-pad" id="sobre" aria-labelledby="about-title">
  <div class="about-photo"><div class="about-arch" aria-hidden="true"></div><img src="/portrait-coat.webp" width="1122" height="1402" alt="Dr. José Darlan de jaleco branco, com as mãos juntas" loading="lazy" decoding="async"><div class="photo-note glass">Conhecimento técnico.<br><em>Presença humana.</em></div></div>
  <div class="about-copy"><h2 id="about-title">Prazer,<br>sou José Darlan.</h2><p class="lead">Neurologista e neurofisiologista clínico, com atuação em doenças neuromusculares e do sistema nervoso periférico.</p><p>Avaliar cada pessoa exige reunir conhecimento médico, atenção aos detalhes e uma conversa que faça sentido para quem está do outro lado.</p><dl class="credentials"><div><dt>Neurologia</dt><dd>Academia Brasileira de Neurologia</dd></div><div><dt>Neurofisiologia clínica</dt><dd>Formação pela Unicamp</dd></div><div><dt>Registro profissional</dt><dd>${esc(d.crm)}<br>RQE 55704 · RQE 557041</dd></div></dl>${link('Agendar com o Dr. Darlan','text-contact')}</div>
</section>

<div class="ribbons" aria-hidden="true"><p class="ribbon ribbon-one">Escutar para compreender. <i>Cuidar para acompanhar.</i> Escutar para compreender.</p><p class="ribbon ribbon-two">Neurologia. <i>Ciência.</i> Presença. <i>Neurologia.</i> Ciência. Presença.</p></div>

<section class="method section-pad" aria-labelledby="method-title"><div class="section-intro"><h2 id="method-title">Uma consulta.<br><em>A sua história inteira.</em></h2><p>Do primeiro contato às orientações, entenda como se preparar para o seu atendimento.</p></div><ol class="steps">${steps.map((s,i)=>`<li><span class="step-index">${String(i+1).padStart(2,'0')}</span><h3>${s.title}</h3><p>${s.text}</p></li>`).join('')}</ol></section>

<section class="purpose section-pad" aria-labelledby="purpose-title"><div class="purpose-orbit" aria-hidden="true"></div><h2 id="purpose-title">Conhecer a sua história<br>para cuidar do que<br><em>importa para você.</em></h2><p>Investigar suas queixas e orientar o cuidado para que você compreenda os próximos passos, participe das decisões e se sinta acompanhado.</p><a class="button button-light" href="#agendar">Vamos conversar</a></section>

<section class="faq section-pad" aria-labelledby="faq-title"><div class="faq-intro"><h2 id="faq-title">Antes da<br><em>sua consulta.</em></h2><p>Informações para chegar com mais tranquilidade.</p></div><div class="faq-list">${faq.map((f,i)=>`<details${i===0?' open':''}><summary>${f.question}<span class="plus" aria-hidden="true"></span></summary><div class="faq-answer"><p>${f.answer}</p></div></details>`).join('')}</div></section>

<section class="contact section-pad" id="agendar" aria-labelledby="contact-title"><div class="contact-intro"><h2 id="contact-title">O próximo passo<br>pode ser <em>uma conversa.</em></h2><p>Fale com a equipe, esclareça suas dúvidas e encontre um horário para cuidar de você.</p>${link('Agendar pelo WhatsApp')}<p class="microcopy">A recepção confirma as informações e a disponibilidade.</p></div><div class="contact-info" id="contato"><div class="location-title">${pin}<h3>Esperamos você em Jundiaí.</h3></div><address>${esc(d.address)}<br>${esc(d.neighborhood)}<br>CEP ${esc(d.postalCode)}</address><a class="underlined" href="${esc(d.maps)}" target="_blank" rel="noopener noreferrer">Ver localização no mapa</a><div class="contact-hours"><p>${esc(d.hours)}</p><a href="tel:+${d.phone}">${esc(d.phoneLabel)}</a></div><a class="underlined" href="${esc(d.instagram)}" target="_blank" rel="noopener noreferrer">@omeuneurologista</a></div></section>
</main>
<footer><a class="footer-wordmark" href="#inicio">Dr. José Darlan</a><p>${esc(d.fullName)}<br>${esc(d.crm)} · ${esc(d.rqe)}<br>${esc(d.neuroRqe)}</p><div class="footer-bottom"><span>© ${new Date().getFullYear()} · Todos os direitos reservados.</span><p>Conteúdo informativo. Em situações de urgência, procure um serviço de emergência.</p></div></footer>
<a class="mobile-contact" href="${esc(contactUrl())}" target="_blank" rel="noopener noreferrer">${whatsapp}<span>Agendar consulta</span></a>
</body></html>`;

await mkdir('dist',{recursive:true});
await writeFile('dist/index.html',html);
const assets = ['styles.css','app.js','favicon.png','portrait-suit.webp','portrait-coat.webp','portrait-suit-small.webp','social-preview.jpg','bodoni-regular.ttf','bodoni-italic.ttf','manrope-regular.ttf','manrope-semibold.ttf'];
for(const asset of assets) await copyFile(asset,`dist/${asset}`);
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${d.url}/sitemap.xml\n`);
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${d.url}/</loc></url></urlset>`);
const vercel = JSON.parse(await readFile('vercel.json','utf8'));
const hash = createHash('sha256').update(JSON.stringify(jsonLd)).digest('base64');
const csp = vercel.headers[0].headers.find(h=>h.key==='Content-Security-Policy');
csp.value = csp.value.replace(/'sha256-[^']*'/,`'sha256-${hash}'`);
await writeFile('vercel.json',JSON.stringify(vercel,null,2)+'\n');
console.log(`Built static page and ${assets.length} local assets.`);
