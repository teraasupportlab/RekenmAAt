(() => {
const BEELD = `<svg viewBox="0 0 640 210" role="img" aria-label="Route van serverruimte naar kantine: 0,15 kilometer. Kabelgoot van 4 centimeter breed, een kabel is 6 millimeter dik.">
<rect x="4" y="30" width="160" height="70" rx="12" fill="#cfc2f2" stroke="#4a2f91" stroke-width="2"/><text x="84" y="72" text-anchor="middle" font-size="21" font-weight="700" fill="#24163f">Serverruimte</text>
<rect x="476" y="30" width="160" height="70" rx="12" fill="#ffe0b5" stroke="#CD963C" stroke-width="2"/><text x="556" y="72" text-anchor="middle" font-size="21" font-weight="700" fill="#24163f">Kantine</text>
<path d="M164 65H476" stroke="#7a4be0" stroke-width="6" stroke-dasharray="14 9"/><rect x="252" y="42" width="136" height="44" rx="22" fill="#fff" stroke="#e5530a" stroke-width="2"/><text x="320" y="72" text-anchor="middle" font-size="24" font-weight="800" fill="#24163f">0,15 km</text>
<text x="6" y="160" font-size="21" font-weight="700" fill="#24163f">Kabelgoot</text><path d="M170 122V172H490V122" fill="#fbf8ff" stroke="#4b3f66" stroke-width="4"/>
<circle cx="195" cy="148" r="22" fill="#7a4be0"/><text x="195" y="153" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">6 mm</text>
<path d="M170 192H490M170 185V199M490 185V199" stroke="#e5530a" stroke-width="2.5"/><rect x="290" y="180" width="80" height="26" fill="#fff"/><text x="330" y="200" text-anchor="middle" font-size="22" font-weight="800" fill="#24163f">4 cm</text></svg>`;

LESSEN['lengte'] = {
  start: { titel:'Hoe lang mag een netwerkkabel zijn?', zeg:'Hoe lang mag een netwerkkabel zijn? Is de kabel te lang? Dan wordt het signaal te zwak. Wat denk jij? 10 meter, 100 meter of 1 kilometer?',
    html:'<p>Een gewone netwerkkabel (UTP) heeft een maximale lengte. Is de kabel langer? Dan wordt het signaal te zwak.</p>',
    vraag:'Wat denk jij?', keuze:[['10 m','Te kort gedacht. Hij mag veel langer.'],['100 m','Maximaal 100 m. Dat is 0,1 km. Langer? Gebruik glasvezel of een switch ertussen.',1],['1 km','Te lang. 1 km = 1000 m. Daarvoor gebruik je glasvezel.']], zegGoed:'Goed! Een netwerkkabel mag maximaal 100 meter zijn.' },
  opwarmen: [
    { vraag:'1 kilometer is hoeveel meter?', zeg:'1 kilometer is hoeveel meter?', invul:1000, eenheid:'m', tip:'Kilo betekent duizend.', uitleg:'1 km = 1000 m', zegGoed:'Goed! 1 kilometer is 1000 meter.' },
    { vraag:'1 centimeter is hoeveel millimeter?', zeg:'1 centimeter is hoeveel millimeter?', invul:10, eenheid:'mm', tip:'Kijk naar de kleine streepjes op een liniaal.', uitleg:'1 cm = 10 mm', zegGoed:'Goed! 1 centimeter is 10 millimeter.' },
    { vraag:'Wat is langer?', zeg:'Wat is langer? 2 en een halve meter, of 240 centimeter?', keuze:[['2,5 m','2,5 m = 250 cm. Dat is meer dan 240 cm.',1],['240 cm','Maak eerst dezelfde eenheid. Hoeveel cm is 2,5 m?']], zegGoed:'Goed! 2 en een halve meter is 250 centimeter.' }
  ],
  samen: { titel:'Netwerk naar de kantine', ticket:'#1077', plek:'Kantine',
    tekst:'De kantine wil een netwerkaansluiting. De kabel gaat vanaf de serverruimte door een kabelgoot.',
    zeg:'De kantine wil een netwerkaansluiting. De kabel gaat vanaf de serverruimte door een kabelgoot.', beeld:BEELD,
    stappen:[
      { vraag:'De route is 0,15 km. Hoeveel meter is dat?', zeg:'De route is 0 komma 15 kilometer. Hoeveel meter is dat?', invul:150, eenheid:'m', tip:'1 km = 1000 m. Doe keer 1000.', uitleg:'0,15 × 1000 = 150 m', zegGoed:'Goed! Het is 150 meter.' },
      { vraag:'Kan dat met één UTP-kabel? (maximaal 100 m)', zeg:'Kan dat met één netwerkkabel? Die mag maximaal 100 meter zijn.', keuze:[['Ja','150 m is meer dan 100 m. Het signaal wordt te zwak.'],['Nee','150 m is meer dan 100 m. Gebruik glasvezel, of een switch halverwege.',1]], zegGoed:'Goed! 150 meter is te lang. Gebruik glasvezel, of zet halverwege een switch.' },
      { vraag:'De goot is 4 cm breed, een kabel is 6 mm. Hoeveel kabels passen naast elkaar?', zeg:'De goot is 4 centimeter breed. Een kabel is 6 millimeter dik. Hoeveel kabels passen naast elkaar?', invul:6, eenheid:'kabels', tip:'Maak eerst van 4 cm millimeters.', uitleg:'4 cm = 40 mm. 6 × 6 = 36 mm past. 7 × 6 = 42 mm past niet.', zegGoed:'Goed! Er passen 6 kabels naast elkaar.' }
    ] },
  ff: { link:'https://ffleren.web.app/re_mbo2/re_mbo2_d1/re_mbo2_d1_c02', onderdelen:['Lengtematen','Rekenen met meter en kilometer','Rekenen met meter en centimeter','Rekenen met centimeter en millimeter'],
    onthoud:['1 km = 1000 m','1 m = 100 cm','1 cm = 10 mm'], regel:'Eerst dezelfde eenheid, dan pas vergelijken of rekenen.',
    zeg:'Onthoud: 1 kilometer is 1000 meter. 1 meter is 100 centimeter. 1 centimeter is 10 millimeter. Maak eerst dezelfde eenheid. Ga nu zelf oefenen in ffRekenen. Succes!' }
};
})();
