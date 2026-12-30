(() => {
// Kantoor 18 m × 12 m met raster van 1 m
const KANTOOR = (() => {
  const s = 26, x0 = 70, y0 = 20;
  let t = '';
  for (let c = 1; c < 18; c++) t += `<line x1="${x0 + c * s}" y1="${y0}" x2="${x0 + c * s}" y2="${y0 + 12 * s}" stroke="#ddd4f0" stroke-width="1"/>`;
  for (let r = 1; r < 12; r++) t += `<line x1="${x0}" y1="${y0 + r * s}" x2="${x0 + 18 * s}" y2="${y0 + r * s}" stroke="#ddd4f0" stroke-width="1"/>`;
  return `<svg viewBox="0 0 620 370" width="100%" style="max-height:220px" role="img" aria-label="Open kantoor van 18 meter bij 12 meter, met een raster van vierkante meters">
    <rect x="${x0}" y="${y0}" width="${18 * s}" height="${12 * s}" fill="#fff"/>
    ${t}
    <rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="#A6EBC7"/>
    <rect x="${x0}" y="${y0}" width="${18 * s}" height="${12 * s}" fill="none" stroke="#24163f" stroke-width="4"/>
    <text x="${x0 + 9 * s}" y="${y0 + 12 * s + 30}" text-anchor="middle" font-size="22" font-weight="700" fill="#24163f">18 m</text>
    <text x="${x0 - 14}" y="${y0 + 6 * s + 8}" text-anchor="end" font-size="22" font-weight="700" fill="#24163f">12 m</text>
    <text x="${x0 + s + 8}" y="${y0 + 19}" font-size="20" fill="#3D6B52">= 1 m²</text>
  </svg>`;
})();

LESSEN['oppervlakte-1'] = {
  start:{ titel:'Wat is groter?', html:'<div class="duo"><div><small>Een voetbalveld van</small><b>105 m × 68 m</b></div><div><small>Een stuk grond van</small><b>1 hectare</b></div></div>',
    zeg:'Wat is groter? Een voetbalveld van 105 bij 68 meter, of een stuk grond van 1 hectare?',
    vraag:'Wat denk jij?', keuze:[['Het voetbalveld','Een voetbalveld is ongeveer 7000 m². 1 hectare is 10 000 m².'],['De hectare','1 hectare is 10 000 m². Een voetbalveld is ongeveer 7000 m².',1]] },
  opwarmen:[
    { vraag:'Een lokaal is 8 m bij 6 m. Hoeveel m² is dat?', invul:48, eenheid:'m²', tip:'Doe lengte keer breedte.', uitleg:'8 × 6 = 48 m²' },
    { vraag:'1 hectare is hoeveel m²?', invul:10000, eenheid:'m²', tip:'Een hectare is een vierkant van 100 m bij 100 m.', uitleg:'100 × 100 = 10 000 m²' },
    { vraag:'1 km² is hoeveel hectare?', invul:100, eenheid:'ha', tip:'In 1 km² passen 10 rijen van 10 hectare.', uitleg:'1 km² = 100 ha' } ],
  samen:{ titel:'Wifi in het nieuwe kantoor', ticket:'#1233', plek:'Klant · verhuizing', tekst:'Het nieuwe kantoor is <b>18 m bij 12 m</b>. De leverancier zegt: reken <b>1 access point per 100 m²</b>.', beeld:KANTOOR,
    stappen:[
      { vraag:'Hoeveel m² is het kantoor?', invul:216, eenheid:'m²', tip:'Doe lengte keer breedte: 18 × 12.', uitleg:'18 × 12 = 216 m²' },
      { vraag:'Hoeveel keer past 100 m² erin?', invul:2.16, eenheid:'keer', tip:'Deel 216 door 100. De komma gaat 2 plaatsen naar links.', uitleg:'216 : 100 = 2,16' },
      { vraag:'Hoeveel access points bestel je?', keuze:[['2','Met 2 access points heb je 200 m². Dan heeft 16 m² geen goede wifi.'],['3','Je rondt hier naar boven af. Dan heeft iedereen goede wifi.',1],['22','Dat is 216 : 10. Het is 1 per 100 m².']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d2/re_mbo2_d2_c02', onderdelen:['Oppervlakte en vierkante meters','Vierkante kilometers en hectares'], onthoud:['1 ha = 10 000 m²','1 km² = 100 ha'], regel:'Oppervlakte = lengte × breedte. Oppervlakte is in m², lengte is in m.', zegOnthoud:'Oppervlakte is lengte keer breedte. 1 hectare is 10000 vierkante meter. 1 vierkante kilometer is 100 hectare.' } };
})();
