(() => {
// Eenvoudig lijndiagram: labels onder, waarden, raster
function lijn({ labels, waarden, max, stap, eenheid, kleur, label, extra = '' }) {
  const x0 = 70, y0 = 210, bw = 520, hh = 180;
  const X = i => x0 + i * bw / (labels.length - 1), Y = v => y0 - v / max * hh;
  let t = '';
  for (let v = 0; v <= max; v += stap) t += `<line x1="${x0}" y1="${Y(v)}" x2="${x0 + bw}" y2="${Y(v)}" stroke="#ddd4f0" stroke-width="1.5"/>
    <text x="${x0 - 10}" y="${Y(v) + 5}" text-anchor="end" font-size="20" fill="#4b3f66">${v}</text>`;
  labels.forEach((l, i) => t += `<text x="${X(i)}" y="${y0 + 24}" text-anchor="middle" font-size="20" font-weight="600" fill="#24163f">${l}</text>`);
  const pts = waarden.map((v, i) => `${X(i)},${Y(v)}`).join(' ');
  t += `<polyline points="${pts}" fill="none" stroke="${kleur}" stroke-width="4" stroke-linejoin="round"/>`;
  waarden.forEach((v, i) => t += `<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="#fff" stroke="${kleur}" stroke-width="3"/>`);
  return `<svg viewBox="0 -30 640 278" width="100%" style="max-height:240px" role="img" aria-label="${label}">
    ${t}<line x1="${x0}" y1="${y0}" x2="${x0 + bw}" y2="${y0}" stroke="#24163f" stroke-width="2"/>
    <text x="10" y="-10" font-size="20" fill="#4b3f66">${eenheid}</text>${extra(X, Y)}</svg>`;
}

const VERKEER = lijn({
  labels: ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'],
  waarden: [300, 800, 600, 650, 350, 700, 600, 400, 150], max: 1000, stap: 250,
  eenheid: 'Mbit/s', kleur: '#e5530a', label: 'Lijndiagram internetverkeer op school per uur, het hoogste punt is om 9:00',
  extra: () => ''
});

const OPSLAG = lijn({
  labels: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun'],
  waarden: [1300, 1400, 1500, 1600, 1700, 1800], max: 2000, stap: 500,
  eenheid: 'GB gebruikt', kleur: '#7a4be0', label: 'Lijndiagram opslag op de server: januari 1300 GB, elke maand 100 GB erbij, juni 1800 GB. De schijf is 2000 GB.',
  extra: (X, Y) => `<line x1="${X(0)}" y1="${Y(2000)}" x2="${X(5)}" y2="${Y(2000)}" stroke="#e5530a" stroke-width="3" stroke-dasharray="8 6"/>
    <text x="${X(5)}" y="${Y(2000) - 9}" text-anchor="end" font-size="20" font-weight="700" fill="#b84208">schijf vol: 2000 GB</text>`
});

LESSEN['lijndiagrammen'] = {
  start:{ titel:'Wanneer is het internet op school het drukst?', beeld:VERKEER, html:'<p>Dit is het internetverkeer op school op een gewone dinsdag.</p>',
    vraag:'Hoe laat is het het drukst?', keuze:[['9:00','Daar is het hoogste punt van de lijn. Iedereen start dan op.',1],['12:00','Dan is het pauze. De lijn zakt juist.'],['16:00','Dan is iedereen naar huis. Dat is het laagste punt.']] },
  opwarmen:[
    { vraag:'Wat staat meestal onder een lijndiagram, van links naar rechts?', keuze:[['de tijd','Je leest van links naar rechts, van vroeg naar laat.',1],['het aantal','Het aantal staat meestal aan de zijkant.'],['de titel','De titel staat meestal boven het diagram.']] },
    { vraag:'De lijn gaat omhoog. Wat betekent dat?', keuze:[['Het wordt minder','Dan gaat de lijn omlaag.'],['Het blijft gelijk','Dan loopt de lijn vlak.'],['Het wordt meer','De lijn stijgt, dus het wordt meer.',1]] },
    { vraag:'Wat zie je goed in een lijndiagram?', keuze:[['hoe iets verandert','Je ziet hoe iets verandert in de tijd.',1],['delen van een geheel','Dat zie je juist goed in een cirkeldiagram.']] } ],
  samen:{ titel:'Wanneer is de server vol?', ticket:'#1440', plek:'Beheer', tekst:'De schijf van de server is <b>2000 GB</b>. Beheer wil weten wanneer hij vol is, als het zo doorgaat.', beeld:OPSLAG,
    stappen:[
      { vraag:'Hoeveel GB is er in maart gebruikt?', invul:1500, eenheid:'GB', tip:'Ga bij mrt recht omhoog tot de lijn. Kijk dan naar links.', uitleg:'In maart is er 1500 GB gebruikt.', zegTip:'Ga bij maart recht omhoog tot de lijn. Kijk dan naar links.' },
      { vraag:'In april is het 1600 GB. Hoeveel GB komt er elke maand bij?', invul:100, eenheid:'GB', tip:'Vergelijk maart en april.', uitleg:'1600 − 1500 = 100 GB' },
      { vraag:'In juni is het 1800 GB. In welke maand is de schijf vol?', keuze:[['juli','In juli is het 1900 GB. Dan is hij nog niet vol.'],['augustus','In juli 1900 GB en in augustus 2000 GB. Tijd voor een grotere schijf!',1],['december','Dat is te laat. Er komt elke maand 100 GB bij.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d5/re_mbo2_d5_c03', onderdelen:['Van staaf- naar lijn','Aflezen van een lijndiagram','Tijddiagrammen'], onthoud:['Lijn omhoog = meer','Lijn omlaag = minder'], regel:'Aflezen: ga vanaf de tijd recht omhoog tot de lijn. Kijk dan opzij naar de waarde.', zegOnthoud:'Gaat de lijn omhoog? Dan wordt het meer. Gaat de lijn omlaag? Dan wordt het minder. Bij het aflezen ga je vanaf de tijd recht omhoog tot de lijn. Kijk dan opzij naar de waarde.' } };
})();
