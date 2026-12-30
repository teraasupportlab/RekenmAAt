(() => {
// Weegschaal met laptop, display 1,850 kg
const WEEGSCHAAL = `<svg viewBox="0 0 640 210" width="100%" role="img" aria-label="Weegschaal met een laptop erop, het scherm toont 1,850 kilogram">
  <path d="M250 40 L390 40 L395 118 L245 118 Z" fill="#cfc2f2" stroke="#4b3f66" stroke-width="3" stroke-linejoin="round"/>
  <rect x="262" y="52" width="116" height="56" rx="4" fill="#7a4be0"/>
  <path d="M215 118 H425 L415 132 H225 Z" fill="#4b3f66"/>
  <rect x="150" y="132" width="340" height="18" rx="6" fill="#ddd4f0" stroke="#4b3f66" stroke-width="2"/>
  <rect x="170" y="150" width="300" height="50" rx="10" fill="#fbf8ff" stroke="#4b3f66" stroke-width="2"/>
  <rect x="245" y="158" width="150" height="34" rx="6" fill="#24163f"/>
  <text x="320" y="183" text-anchor="middle" font-size="22" font-weight="700" fill="#90F87B" font-family="Consolas,monospace">1,850 kg</text>
</svg>`;

LESSEN['gewicht'] = {
  start:{ titel:'Wat is zwaarder?', html:'<div class="duo"><div><small>Een laptop van</small><b>1,8 kg</b></div><div><small>Een monitor van</small><b>3500 g</b></div></div>',
    zeg:'Wat is zwaarder? Een laptop van 1 komma 8 kilo, of een monitor van 3500 gram?',
    vraag:'Wat denk jij?', keuze:[['De laptop','Kijk goed naar de eenheden: kg en g. 1,8 kg = 1800 g.'],['De monitor','3500 g = 3,5 kg. Dat is meer dan 1,8 kg.',1]] },
  opwarmen:[
    { vraag:'1 kilogram is hoeveel gram?', invul:1000, eenheid:'g', tip:'Kilo betekent duizend.', uitleg:'1 kg = 1000 g' },
    { vraag:'1 gram is hoeveel milligram?', invul:1000, eenheid:'mg', tip:'Milli betekent een duizendste.', uitleg:'1 g = 1000 mg' },
    { vraag:'2,4 kg is hoeveel gram?', invul:2400, eenheid:'g', tip:'Doe keer 1000. De komma gaat 3 plaatsen naar rechts.', uitleg:'2,4 kg = 2400 g' } ],
  samen:{ titel:'Laptops opsturen voor reparatie', ticket:'#1103', plek:'Servicedesk', tekst:'Laptops met oplader gaan in één doos naar de leverancier. De doos mag maximaal <b>10 kg</b> wegen. Eén oplader weegt <b>350 g</b>.', beeld:WEEGSCHAAL,
    stappen:[
      { vraag:'Lees de weegschaal af. Hoeveel gram weegt de laptop?', invul:1850, eenheid:'g', tip:'Er staat 1,850 kg. Doe keer 1000.', uitleg:'1,850 kg = 1850 g' },
      { vraag:'Hoeveel kg wegen laptop en oplader samen?', invul:2.2, eenheid:'kg', tip:'Tel eerst de grammen op: 1850 + 350. Maak er daarna kg van.', uitleg:'1850 + 350 = 2200 g. Dat is 2,2 kg.' },
      { vraag:'Hoeveel sets mogen in de doos? (maximaal 10 kg)', keuze:[['3','Dat mag, maar er past er nog één bij: 3 × 2,2 = 6,6 kg.'],['4','4 × 2,2 = 8,8 kg. Een vijfde maakt 11 kg. Dat is te zwaar.',1],['5','5 × 2,2 = 11 kg. Dat is meer dan 10 kg.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d1/re_mbo2_d1_c03', onderdelen:['Wegen en meeteenheden','Gewicht met komma','Rekenen met kilogram en gram','Rekenen met gram en milligram'], onthoud:['1 kg = 1000 g','1 g = 1000 mg'], regel:'Van kg naar g: keer 1000. Van g naar kg: gedeeld door 1000.' } };
})();
