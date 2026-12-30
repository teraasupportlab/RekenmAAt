(() => {
// Infographic: 8 van de 10 poppetjes oranje
const POPPETJES = (() => {
  let t = '';
  for (let i = 0; i < 10; i++) {
    const x = 30 + i * 56, kl = i < 8 ? '#e5530a' : '#cfc2f2';
    t += `<circle cx="${x + 20}" cy="40" r="14" fill="${kl}"/><path d="M${x} 100 Q${x} 62 ${x + 20} 62 Q${x + 40} 62 ${x + 40} 100 Z" fill="${kl}"/>`;
  }
  return `<svg viewBox="0 0 600 112" width="100%" role="img" aria-label="Tien poppetjes, acht ervan zijn oranje">${t}</svg>`;
})();

// Netwerkschema: router → switch (24 poorten) → lokaal A, lokaal B, printer, access point
const SCHEMA = (() => {
  const doos = (x, y, w, tekst, sub, kl) => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="10" fill="${kl}" stroke="#4b3f66" stroke-width="2"/>
    <text x="${x + w / 2}" y="${y + (sub ? 24 : 33)}" text-anchor="middle" font-size="20" font-weight="700" fill="#24163f">${tekst}</text>
    ${sub ? `<text x="${x + w / 2}" y="${y + 44}" text-anchor="middle" font-size="20" fill="#24163f">${sub}</text>` : ''}`;
  const lijn = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} V${(y1 + y2) / 2} H${x2} V${y2}" fill="none" stroke="#4b3f66" stroke-width="2.5"/>`;
  return `<svg viewBox="0 0 620 250" width="100%" style="max-height:235px" role="img" aria-label="Netwerkschema: internet naar router, router naar een switch met 24 poorten. Op de switch: lokaal A met 8 pc's, lokaal B met 10 pc's, 1 printer en 1 access point.">
    ${lijn(310, 54, 310, 88)}
    ${[80, 235, 385, 540].map(x => lijn(310, 142, x, 186)).join('')}
    ${doos(240, 0, 140, 'Router', 'internet', '#ddd4f0')}
    ${doos(220, 88, 180, 'Switch', '24 poorten', '#ffe0b5')}
    ${doos(10, 186, 140, 'Lokaal A', "8 pc's", '#cfc2f2')}
    ${doos(165, 186, 140, 'Lokaal B', "10 pc's", '#cfc2f2')}
    ${doos(325, 186, 120, 'Printer', '1', '#A6EBC7')}
    ${doos(460, 186, 150, 'Access point', '1', '#A6EBC7')}
  </svg>`;
})();

LESSEN['grafische-informatie'] = {
  start:{ titel:'Hoe ontstaan de meeste datalekken?', beeld:POPPETJES, html:'<p><b>8 van de 10</b> datalekken bij een bedrijf kwamen door een menselijke fout. Bijvoorbeeld een mail naar de verkeerde persoon.</p>',
    vraag:'Hoeveel procent is dat?', keuze:[['8%','8% is 8 van de 100. Hier is het 8 van de 10.'],['20%','8 van de 10 is meer dan de helft.'],['80%','8 van de 10 is hetzelfde als 80 van de 100.',1]] },
  opwarmen:[
    { vraag:'Het weer: maximaal 28°, minimaal 14°. Hoeveel graden verschil is dat?', zeg:'Het wordt vandaag maximaal 28 graden. Vannacht wordt het minimaal 14 graden. Hoeveel graden verschil is dat?', invul:14, eenheid:'graden', tip:'Trek af: 28 − 14.', uitleg:'28 − 14 = 14 graden' },
    { vraag:'3 van de 4 studenten hebben een eigen laptop. Hoeveel procent is dat?', invul:75, eenheid:'%', tip:'1 van de 4 is 25%. Doe keer 3.', uitleg:'3 × 25 = 75%' },
    { vraag:'Wat laten de lijnen in een schema zien?', keuze:[['wat verbonden is','Volg de lijnen. Dan zie je wat met wat verbonden is.',1],['hoe groot iets is','Een schema laat geen echte maten zien.']] } ],
  samen:{ titel:'Past het nog op de switch?', ticket:'#1467', plek:'Netwerk', tekst:"In lokaal C komen <b>6 nieuwe pc's</b>. Ze moeten op dezelfde switch. Kijk in het netwerkschema.", beeld:SCHEMA,
    stappen:[
      { vraag:'Hoeveel poorten zijn er al in gebruik?', invul:20, eenheid:'poorten', tip:"Tel alles onder de switch op: de pc's, de printer en het access point.", uitleg:'8 + 10 + 1 + 1 = 20 poorten' },
      { vraag:'Hoeveel poorten zijn er nog vrij?', invul:4, eenheid:'poorten', tip:'De switch heeft 24 poorten. Er zijn er 20 in gebruik.', uitleg:'24 − 20 = 4 poorten' },
      { vraag:"Passen de 6 nieuwe pc's erbij?", keuze:[['Ja',"Er zijn maar 4 poorten vrij voor 6 pc's."],['Nee','Je komt 2 poorten tekort. Er is een extra switch nodig.',1]] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d5/re_mbo2_d5_c04', onderdelen:['Plaatjes met informatie','Het weer','Onderzoeksresultaten',"Schema's met informatie"], onthoud:['8 van de 10 = 80%'], regel:'Lees eerst de titel en de uitleg. Bij een schema: volg de lijnen en tel wat eraan vastzit.' } };
})();
