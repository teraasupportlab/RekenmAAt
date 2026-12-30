(() => {
// L-vormige serverruimte: 8 m × 6 m, rechtsboven 3 m × 2 m eruit. Hulplijn op 5 m.
const SERVERRUIMTE = (() => {
  const s = 40, x0 = 80, y0 = 30, X = m => x0 + m * s, Y = m => y0 + m * s;
  return `<svg viewBox="0 0 480 330" width="100%" style="max-height:225px" role="img" aria-label="L-vormige serverruimte: onder 8 meter, links 6 meter, boven 5 meter, dan 2 meter omlaag en 3 meter naar rechts, rechts 4 meter. Een stippellijn verdeelt de ruimte in deel A en deel B.">
    <path d="M${X(0)} ${Y(0)} H${X(5)} V${Y(2)} H${X(8)} V${Y(6)} H${X(0)} Z" fill="#fff" stroke="#24163f" stroke-width="4" stroke-linejoin="round"/>
    <path d="M${X(5)} ${Y(2)} V${Y(6)}" stroke="#e5530a" stroke-width="3" stroke-dasharray="9 7"/>
    <text x="${X(2.5)}" y="${Y(3.2)}" text-anchor="middle" font-size="34" font-weight="700" fill="#26C373">A</text>
    <text x="${X(6.5)}" y="${Y(4.2)}" text-anchor="middle" font-size="34" font-weight="700" fill="#9447F0">B</text>
    <text x="${X(2.5)}" y="${Y(0) - 8}" text-anchor="middle" font-size="22" font-weight="700" fill="#24163f">5 m</text>
    <text x="${X(5) + 10}" y="${Y(1) + 6}" font-size="22" font-weight="700" fill="#24163f">2 m</text>
    <text x="${X(6.5)}" y="${Y(2) - 8}" text-anchor="middle" font-size="22" font-weight="700" fill="#24163f">3 m</text>
    <text x="${X(8) + 10}" y="${Y(4) + 6}" font-size="22" font-weight="700" fill="#24163f">4 m</text>
    <text x="${X(4)}" y="${Y(6) + 28}" text-anchor="middle" font-size="22" font-weight="700" fill="#24163f">8 m</text>
    <text x="${X(0) - 12}" y="${Y(3) + 6}" text-anchor="end" font-size="22" font-weight="700" fill="#24163f">6 m</text>
  </svg>`;
})();

LESSEN['oppervlakte-2'] = {
  start:{ titel:'Omtrek of oppervlakte?', html:'<p>Je legt een <b>kabelgoot langs alle muren</b> van een lokaal. Wat moet je dan uitrekenen?</p>',
    vraag:'Wat denk jij?', keuze:[['De omtrek','Langs de rand is de omtrek, in meter. De hele vloer is de oppervlakte, in m².',1],['De oppervlakte','Oppervlakte is de hele vloer. Een kabelgoot ligt alleen langs de rand.']] },
  opwarmen:[
    { vraag:'Een rechthoek is 7 m bij 4 m. Hoe groot is de oppervlakte?', invul:28, eenheid:'m²', tip:'Doe lengte keer breedte.', uitleg:'7 × 4 = 28 m²' },
    { vraag:'Dezelfde rechthoek: 7 m bij 4 m. Hoe groot is de omtrek?', invul:22, eenheid:'m', tip:'Tel alle 4 de zijden bij elkaar op.', uitleg:'7 + 4 + 7 + 4 = 22 m' },
    { vraag:'Een vierkant heeft zijden van 5 m. Hoe groot is de oppervlakte?', invul:25, eenheid:'m²', tip:'Alle zijden zijn even lang: 5 m bij 5 m.', uitleg:'5 × 5 = 25 m²' } ],
  samen:{ titel:'De serverruimte inrichten', ticket:'#1259', plek:'Serverruimte', tekst:'De serverruimte krijgt een nieuwe vloer. Langs alle muren komt een kabelgoot.', beeld:SERVERRUIMTE,
    stappen:[
      { vraag:'De stippellijn maakt 2 rechthoeken. Hoe groot is deel A?', invul:30, eenheid:'m²', tip:'Deel A is 5 m breed en 6 m hoog.', uitleg:'5 × 6 = 30 m²' },
      { vraag:'Hoeveel m² vloer bestel je voor A en B samen?', invul:42, eenheid:'m²', tip:'Deel B is 3 m bij 4 m. Tel A erbij op.', uitleg:'Deel B: 3 × 4 = 12 m². Samen: 30 + 12 = 42 m².' },
      { vraag:'Hoeveel meter kabelgoot heb je nodig?', keuze:[['22 m','Je mist muren. Tel ze alle 6.'],['28 m','5 + 2 + 3 + 4 + 8 + 6 = 28 m',1],['42 m','42 is de oppervlakte. Een kabelgoot gaat langs de rand.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d2/re_mbo2_d2_c03', onderdelen:['Oppervlakte van rechthoeken','Hulplijnen trekken','Gecombineerde rechthoeken','Omtrek en oppervlakte'], onthoud:['Omtrek = de rand (m)','Oppervlakte = het vlak (m²)'], regel:'Rare vorm? Trek een hulplijn en maak er rechthoeken van.', zegOnthoud:'De omtrek is de rand, in meters. De oppervlakte is het hele vlak, in vierkante meters. Is het een rare vorm? Trek dan een hulplijn en maak er rechthoeken van.' } };
})();
