(() => {
// Klok 13:00 + 8 pc's van 25 minuten
const PLANNING = (() => {
  let pcs = '';
  for (let i = 0; i < 8; i++) {
    const x = 200 + (i % 4) * 108, yy = i < 4 ? 22 : 112;
    pcs += `<rect x="${x}" y="${yy}" width="92" height="58" rx="8" fill="#cfc2f2" stroke="#4b3f66" stroke-width="2"/>
      <rect x="${x + 36}" y="${yy + 58}" width="20" height="10" fill="#4b3f66"/>
      <text x="${x + 46}" y="${yy + 36}" text-anchor="middle" font-size="20" font-weight="600" fill="#24163f">25 min</text>`;
  }
  return `<svg viewBox="0 0 640 190" width="100%" role="img" aria-label="Start om 13:00, acht pc's van elk 25 minuten">
    <rect x="10" y="62" width="160" height="66" rx="12" fill="#24163f"/>
    <text x="90" y="108" text-anchor="middle" font-size="34" font-weight="700" fill="#90F87B" font-family="Consolas,monospace">13:00</text>
    <text x="90" y="50" text-anchor="middle" font-size="20" fill="#4b3f66">start</text>
    ${pcs}
  </svg>`;
})();

LESSEN['tijd'] = {
  start:{ titel:'Hoe lang duurt deze download?', html:'<div class="duo"><div><small>De computer zegt: nog</small><b>1,5 uur</b></div></div>',
    zeg:'Hoe lang duurt deze download? De computer zegt: nog 1 komma 5 uur. Hoe lang is dat? 1 uur en 50 minuten, of 1 uur en 30 minuten?',
    vraag:'Hoe lang is dat?', keuze:[['1 uur 50 min','Pas op: een uur heeft 60 minuten, niet 100.'],['1 uur 30 min','Een half uur is 30 minuten. Dus 1,5 uur = 90 minuten.',1]] },
  opwarmen:[
    { vraag:'1 uur is hoeveel minuten?', invul:60, eenheid:'min', tip:'Kijk naar de klok. De grote wijzer gaat één keer rond.', uitleg:'1 uur = 60 min' },
    { vraag:'1 minuut is hoeveel seconden?', invul:60, eenheid:'s', tip:'Het is hetzelfde getal als bij uren en minuten.', uitleg:'Een minuut is 60 seconden.' },
    { vraag:'Het is 9:45. Hoe laat is het over 30 minuten?', keuze:[['9:75','Een uur heeft maar 60 minuten. Na 9:59 komt 10:00.'],['10:15','Over 15 minuten is het 10:00. Daarna nog 15 minuten.',1],['10:30','Dat is 45 minuten later.']] } ],
  samen:{ titel:'Software installeren in een lokaal', ticket:'#1158', plek:'Lokaal B1.12', tekst:"Op <b>8 pc's</b> moet nieuwe software. Per pc ben je <b>25 minuten</b> bezig. Je begint om <b>13:00</b>. Kan het lokaal om 16:30 weer open?", beeld:PLANNING,
    stappen:[
      { vraag:'Hoeveel minuten ben je bezig?', invul:200, eenheid:'min', tip:"Er zijn 8 pc's van 25 minuten.", uitleg:'8 × 25 = 200 minuten' },
      { vraag:'Hoeveel uur en minuten is dat?', keuze:[['2 uur','2 uur is 120 minuten. Je hebt er 200.'],['3 uur 20 min','3 uur is 180 minuten. Er blijven 20 minuten over.',1],['3 uur 40 min','3 uur is 180 minuten. Hoeveel blijft er over tot 200?']] },
      { vraag:'Hoe laat ben je klaar?', keuze:[['15:20','Tel nog eens: 3 uur na 13:00 is het 16:00.'],['16:20','Je bent klaar om 16:20. Om 16:30 kan het lokaal weer open.',1],['16:40','200 minuten is 3 uur en 20 minuten, niet 3 uur en 40 minuten.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d1/re_mbo2_d1_c05', onderdelen:['Uur, minuut en seconde','Rekenen met minuten en uren','Rekenen met seconden en minuten','Rekenen met de klok'], onthoud:['1 uur = 60 min','1 min = 60 s'], regel:'Tijd telt per 60, niet per 100. 1,5 uur = 1 uur 30 min.', zegOnthoud:'1 uur is 60 minuten. Een minuut is 60 seconden. Tijd telt per 60, niet per 100. Anderhalf uur is dus 1 uur en 30 minuten.' } };
})();
