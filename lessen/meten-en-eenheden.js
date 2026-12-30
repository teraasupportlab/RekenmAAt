/* zeg = wat bAArt voorleest. Schrijf eenheden daar voluit (centimeter, niet cm).
   Vraag: keuze = [[antwoord, uitleg, goed?], …] of invul = getal + eenheid. */
(() => {
const x = cm => 30 + (cm - 100) * 16; let t = '';
for (let cm = 100; cm <= 150; cm++) {
  const h = cm % 10 === 0 ? 34 : cm % 5 === 0 ? 24 : 14;
  t += `<line x1="${x(cm)}" y1="96" x2="${x(cm)}" y2="${96+h}" stroke="#1E2426" stroke-width="${cm%10===0?2:1.2}"/>`;
  if (cm % 10 === 0) t += `<text x="${x(cm)}" y="156" text-anchor="middle" font-size="26" font-weight="700" fill="#1E2426">${cm}</text>`;
}
const k = x(135);
const ROLMAAT = `<svg viewBox="0 0 880 180" role="img" aria-label="Rolmaat van 100 tot 150 centimeter. De kabel eindigt vijf streepjes na 130.">
<rect x="4" y="92" width="872" height="78" rx="10" fill="#FADE29" stroke="#CD963C" stroke-width="2"/>${t}
<path d="M10 40H${k-26}" stroke="#7a4be0" stroke-width="14" stroke-linecap="round"/><rect x="${k-30}" y="24" width="30" height="32" rx="4" fill="#cfc2f2" stroke="#4a2f91" stroke-width="2"/>
<line x1="${k}" y1="14" x2="${k}" y2="132" stroke="#e5530a" stroke-width="4" stroke-dasharray="7 5"/><text x="${k+12}" y="48" font-size="24" fill="#4b3f66">netwerkkabel</text></svg>`;

LESSEN['meten-en-eenheden'] = {
  start: { titel:'Is deze kabel lang genoeg?', zeg:'Is deze kabel lang genoeg? Je collega vraagt om een kabel van 250 centimeter. In de kast ligt een kabel van 3 meter. Wat denk jij?',
    html:'<div class="duo"><div><small>Je collega vraagt om</small><b>250 cm</b></div><div><small>In de kast ligt</small><b>3 m</b></div></div>',
    vraag:'Wat denk jij?', keuze:[['Ja, lang genoeg','3 m = 300 cm. Dat is meer dan 250 cm.',1],['Nee, te kort','Kijk goed naar de eenheden: m en cm. Hoeveel cm is 3 m?']], zegGoed:'Goed! 3 meter is 300 centimeter. Dat is meer dan 250 centimeter.' },
  opwarmen: [
    { vraag:'De lengte van een netwerkkabel meet je in …', zeg:'De lengte van een netwerkkabel meet je in: meter, kilogram of liter?', keuze:[['meter','Lengte meet je in meter (m).',1],['kilogram','Kilogram is voor gewicht.'],['liter','Liter is voor inhoud, zoals water.']], zegGoed:'Goed! Lengte meet je in meter.' },
    { vraag:'1 meter is hoeveel centimeter?', zeg:'1 meter is hoeveel centimeter?', invul:100, eenheid:'cm', tip:'Denk aan een liniaal van 30 cm. Een meter is ruim 3 linialen.', uitleg:'1 m = 100 cm', zegGoed:'Goed! 1 meter is 100 centimeter.' },
    { vraag:'Een laptop weegt 1,5 kg. Hoeveel gram is dat?', zeg:'Een laptop weegt anderhalve kilo. Hoeveel gram is dat?', invul:1500, eenheid:'g', tip:'1 kg = 1000 g. En een halve kg?', uitleg:'1,5 kg = 1000 g + 500 g = 1500 g', zegGoed:'Goed! Anderhalve kilo is 1500 gram.' }
  ],
  samen: { titel:'Een nieuwe werkplek aansluiten', ticket:'#1042', plek:'Lokaal B1.08',
    tekst:'Er komt een pc bij. De netwerkkabel gaat van de pc naar de muur. Jij meet de afstand met een rolmaat.',
    zeg:'Er komt een pc bij. De netwerkkabel gaat van de pc naar de muur. Jij meet de afstand met een rolmaat.', beeld:ROLMAAT,
    stappen:[
      { vraag:'Lees de rolmaat af. Hoeveel cm is het?', zeg:'Lees de rolmaat af. Hoeveel centimeter is het?', invul:135, eenheid:'cm', tip:'Zoek de oranje lijn. Elk streepje is 1 cm.', uitleg:'De lijn staat 5 streepjes na 130. Dat is 135 cm.', zegGoed:'Goed! Het is 135 centimeter.' },
      { vraag:'Hoeveel meter is 135 cm?', zeg:'Hoeveel meter is 135 centimeter?', invul:1.35, eenheid:'m', tip:'100 cm = 1 m. Deel door 100.', uitleg:'135 : 100 = 1,35 m', zegGoed:'Goed! Je deelt door 100. Het is 1 komma 35 meter.' },
      { vraag:'Welke kabel pak je uit de kast?', zeg:'Welke kabel pak je uit de kast? 1 meter, 2 meter of 5 meter?', keuze:[['1 m','1 m = 100 cm. Dat is korter dan 135 cm.'],['2 m','2 m = 200 cm. Lang genoeg, en niet veel over.',1],['5 m','Hij past wel, maar je houdt 3,65 m over. Dat wordt rommel.']], zegGoed:'Goed! De kabel van 2 meter is lang genoeg, en je houdt niet veel over.' }
    ] },
  ff: { link:'https://ffleren.web.app/re_mbo2/re_mbo2_d1/re_mbo2_d1_c01', onderdelen:['Standaardeenheden','Kleinere meeteenheden','Meters aflezen'],
    onthoud:['1 m = 100 cm','1 kg = 1000 g'], regel:'Zet altijd de eenheid achter je antwoord: 135 cm, niet 135.',
    zeg:'Onthoud: 1 meter is 100 centimeter. 1 kilogram is 1000 gram. Zet altijd de eenheid achter je antwoord. Ga nu zelf oefenen in ffRekenen. Succes!' }
};
})();
