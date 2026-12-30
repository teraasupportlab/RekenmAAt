(() => {
// Serverschijf 2000 GB, 85% vol, alarm bij 90%
const SCHIJF = (() => {
  const x0 = 30, w = 580, X = p => x0 + w * p / 100;
  return `<svg viewBox="0 0 640 170" width="100%" role="img" aria-label="Serverschijf van 2000 GB is voor 85 procent vol. Bij 90 procent gaat een alarm af.">
    <text x="${x0}" y="26" font-size="22" font-weight="600" fill="#24163f">Schijf D: · 2000 GB</text>
    <rect x="${x0}" y="44" width="${w}" height="54" rx="12" fill="#fbf8ff" stroke="#4b3f66" stroke-width="2"/>
    <rect x="${x0}" y="44" width="${w * 0.85}" height="54" rx="12" fill="#FF996E"/>
    <text x="${X(42)}" y="79" text-anchor="middle" font-size="22" font-weight="700" fill="#24163f">85% vol</text>
    <line x1="${X(90)}" y1="34" x2="${X(90)}" y2="108" stroke="#e5530a" stroke-width="3" stroke-dasharray="6 5"/>
    <text x="${X(90)}" y="130" text-anchor="middle" font-size="20" font-weight="700" fill="#b84208">⚠ alarm bij 90%</text>
    <text x="${x0}" y="160" font-size="20" fill="#4b3f66">0%</text>
    <text x="${x0 + w}" y="160" text-anchor="end" font-size="20" fill="#4b3f66">100% = 2000 GB</text>
  </svg>`;
})();

LESSEN['procenten'] = {
  start:{ titel:'Hoe lang doet je laptop het nog?', html:'<div class="duo"><div><small>Met een volle accu (100%)</small><b>6 uur</b></div><div><small>Je accu staat nu op</small><b>50%</b></div></div>',
    zeg:'Hoe lang doet je laptop het nog? Met een volle accu doet hij het 6 uur. Je accu staat nu op 50 procent.',
    vraag:'Wat denk jij?', keuze:[['30 minuten','50% is de helft. Wat is de helft van 6 uur?'],['3 uur','50% is de helft. De helft van 6 uur is 3 uur.',1],['5 uur','5 uur is bijna de hele accu. 50% is precies de helft.']] },
  opwarmen:[
    { vraag:'Hoeveel euro is 1% van € 300?', invul:3, eenheid:'euro', tip:'1% is gedeeld door 100.', uitleg:'300 : 100 = 3 euro' },
    { vraag:'Hoeveel euro is 10% van € 80?', invul:8, eenheid:'euro', tip:'10% is gedeeld door 10.', uitleg:'80 : 10 = 8 euro' },
    { vraag:'Hoeveel GB is 25% van 200 GB?', invul:50, eenheid:'GB', tip:'25% is een kwart. Deel door 4.', uitleg:'200 : 4 = 50 GB' } ],
  samen:{ titel:'De server loopt vol', ticket:'#1362', plek:'Monitoring', tekst:'De schijf van de bestandsserver is <b>85% vol</b>. Bij <b>90%</b> gaat er bij beheer een alarm af.', beeld:SCHIJF,
    stappen:[
      { vraag:'Hoeveel GB is 1%?', invul:20, eenheid:'GB', tip:'De schijf is 2000 GB. Deel door 100.', uitleg:'2000 : 100 = 20 GB' },
      { vraag:'Hoeveel GB is al gebruikt? (85%)', invul:1700, eenheid:'GB', tip:'1% is 20 GB. Doe keer 85.', uitleg:'85 × 20 = 1700 GB' },
      { vraag:'Hoeveel GB mag er nog bij tot het alarm?', keuze:[['5 GB','5 is het verschil in procenten. Hoeveel GB is 5%?'],['100 GB','Van 85% naar 90% is 5%. 5 × 20 GB = 100 GB.',1],['300 GB','Dan is de schijf helemaal vol. Het alarm gaat al af bij 90%.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d4/re_mbo2_d4_c01', onderdelen:['100% is het geheel','1% is een honderdste deel van het geheel','10% 25% 50% 100%','Rekenen met %'], onthoud:['50% = de helft','25% = een kwart','10% = een tiende'], regel:'Lastig percentage? Reken eerst 1% uit: deel door 100.' } };
})();
