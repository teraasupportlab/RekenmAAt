(() => {
// Plattegrond lokaal: 5 kolommen (A–E) × 3 rijen, 1 hokje = 2 m. Printer in E1, netwerkpunt in A3.
const PLATTEGROND = (() => {
  const s = 92, x0 = 60, y0 = 36, kol = 'ABCDE';
  let t = '';
  for (let c = 0; c < 5; c++) t += `<text x="${x0 + c * s + s / 2}" y="26" text-anchor="middle" font-size="22" font-weight="700" fill="#24163f">${kol[c]}</text>`;
  for (let r = 0; r < 3; r++) t += `<text x="38" y="${y0 + r * s + s / 2 + 6}" text-anchor="middle" font-size="22" font-weight="700" fill="#24163f">${r + 1}</text>`;
  for (let c = 1; c < 5; c++) t += `<line x1="${x0 + c * s}" y1="${y0}" x2="${x0 + c * s}" y2="${y0 + 3 * s}" stroke="#cfc2f2" stroke-width="1.5"/>`;
  for (let r = 1; r < 3; r++) t += `<line x1="${x0}" y1="${y0 + r * s}" x2="${x0 + 5 * s}" y2="${y0 + r * s}" stroke="#cfc2f2" stroke-width="1.5"/>`;
  const px = x0 + 4 * s, py = y0;           // E1
  const nx = x0, ny = y0 + 2 * s;           // A3
  return `<svg viewBox="0 0 600 346" width="100%" style="max-height:225px" role="img" aria-label="Plattegrond van een lokaal, 5 vakken breed (A tot E) en 3 vakken diep. Printer in vak E1, netwerkpunt in vak A3.">
    <rect x="${x0}" y="${y0}" width="${5 * s}" height="${3 * s}" fill="#fbf8ff" stroke="#24163f" stroke-width="4"/>
    ${t}
    <rect x="${px + 16}" y="${py + 22}" width="60" height="44" rx="6" fill="#cfc2f2" stroke="#4b3f66" stroke-width="2"/>
    <rect x="${px + 26}" y="${py + 14}" width="40" height="10" fill="#fff" stroke="#4b3f66" stroke-width="2"/>
    <text x="${px + 46}" y="${py + 84}" text-anchor="middle" font-size="20" fill="#4b3f66">printer</text>
    <rect x="${nx + 6}" y="${ny + 30}" width="30" height="30" rx="4" fill="#ffe0b5" stroke="#CD963C" stroke-width="2"/>
    <text x="${nx + 7}" y="${ny + 82}" font-size="20" fill="#4b3f66">netwerkpunt</text>
    <text x="${x0 + 5 * s}" y="${y0 + 3 * s + 26}" text-anchor="end" font-size="20" fill="#4b3f66">1 hokje = 2 m</text>
  </svg>`;
})();

LESSEN['2d-3d'] = {
  start:{ titel:'Welke vorm heeft een pc-kast?', html:'<p>Denk aan de pc onder je bureau. Welk ruimtelijk figuur is het?</p>',
    vraag:'Wat denk jij?', keuze:[['Kubus','Bij een kubus zijn alle zijden even lang. Een pc-kast is hoger en dieper dan breed.'],['Balk','Een balk heeft 6 rechthoekige vlakken. Van bovenaf zie je alleen een rechthoek.',1],['Cilinder','Een cilinder is rond, zoals een blikje. Een pc-kast heeft rechte hoeken.']] },
  opwarmen:[
    { vraag:'Hoeveel vlakken heeft een balk?', invul:6, eenheid:'vlakken', tip:'Tel: boven, onder, voor, achter, links, rechts.', uitleg:'Een balk heeft 6 vlakken.' },
    { vraag:'Wat betekent vak C2 op een plattegrond?', keuze:[['kolom C, rij 2','Eerst de letter, dan het cijfer. Net als bij zeeslag.',1],['rij C, kolom 2','De letters staan boven de kolommen.'],['2 keer vak C','Het is één vak: een letter en een cijfer.']] },
    { vraag:'De schaal is 1 : 100. Op papier is het 5 cm. Hoeveel meter is het echt?', zeg:'De schaal is 1 op 100. Op papier is het 5 centimeter. Hoeveel meter is het echt?', invul:5, eenheid:'m', tip:'1 cm op papier is 100 cm in het echt.', uitleg:'5 × 100 = 500 cm. Dat is 5 m.' } ],
  samen:{ titel:'Een access point plaatsen', ticket:'#1207', plek:'Lokaal B1.08', tekst:'De wifi is slecht in het lokaal. Er komt een access point <b>precies in het midden</b>. Eén hokje is <b>2 m</b>.', beeld:PLATTEGROND,
    stappen:[
      { vraag:'In welk vak staat de printer?', keuze:[['A1','In kolom A staat het netwerkpunt.'],['E1','Kolom E, rij 1.',1],['E3','Kolom E klopt. Kijk nog eens naar de rij.']] },
      { vraag:'Hoeveel meter is het lokaal lang?', invul:10, eenheid:'m', tip:'Tel de hokjes van A tot en met E. Elk hokje is 2 m.', uitleg:'5 × 2 = 10 m' },
      { vraag:'In welk vak komt het access point?', keuze:[['B2','Dat ligt links van het midden. Tel de kolommen nog eens.'],['C2','C is de middelste kolom en 2 is de middelste rij.',1],['C3','Rij 3 is de achterste rij. Het midden is rij 2.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d2/re_mbo2_d2_c01', onderdelen:['Van 3D naar plattegrond','Plattegronden en coördinaten','Schaal','Schaalmodellen','Ruimtelijke figuren'], onthoud:['3D = ruimtelijk','2D = plat'], regel:'Schaal 1 : 100 betekent: 1 cm op papier is 1 m in het echt.', zegOnthoud:'3 D is ruimtelijk, met lengte, breedte en hoogte. 2 D is plat, zoals een plattegrond. Schaal 1 op 100 betekent: 1 centimeter op papier is 1 meter in het echt.' } };
})();
