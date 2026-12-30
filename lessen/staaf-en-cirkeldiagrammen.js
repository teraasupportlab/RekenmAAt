(() => {
// Staafdiagram: tickets per dag
const STAAF = (() => {
  const data = [['ma', 34], ['di', 21], ['wo', 27], ['do', 19], ['vr', 12]];
  const x0 = 60, y0 = 200, h = 4.6, bw = 70, gap = 30;
  let t = '';
  for (const v of [0, 10, 20, 30, 40]) {
    t += `<line x1="${x0}" y1="${y0 - v * h}" x2="${x0 + 5 * (bw + gap)}" y2="${y0 - v * h}" stroke="#ddd4f0" stroke-width="1.5"/>
      <text x="${x0 - 10}" y="${y0 - v * h + 6}" text-anchor="end" font-size="20" fill="#4b3f66">${v}</text>`;
  }
  data.forEach(([d, v], i) => {
    const x = x0 + gap / 2 + i * (bw + gap);
    t += `<rect x="${x}" y="${y0 - v * h}" width="${bw}" height="${v * h}" rx="6" fill="#7a4be0"/>
      <text x="${x + bw / 2}" y="${y0 + 24}" text-anchor="middle" font-size="22" font-weight="600" fill="#24163f">${d}</text>`;
  });
  return `<svg viewBox="0 -28 580 262" width="100%" style="max-height:240px" role="img" aria-label="Staafdiagram tickets per dag: maandag 34, dinsdag 21, woensdag 27, donderdag 19, vrijdag 12">
    ${t}<line x1="${x0}" y1="${y0}" x2="${x0 + 5 * (bw + gap)}" y2="${y0}" stroke="#24163f" stroke-width="2"/>
    <text x="10" y="-10" font-size="20" fill="#4b3f66">tickets</text>
  </svg>`;
})();

// Cirkeldiagram: tickets per onderwerp
const CIRKEL = (() => {
  const data = [['Wachtwoord', 50, '#FF996E'], ['Printer', 25, '#7a4be0'], ['Wifi', 15, '#26C373'], ['Overig', 10, '#D594FF']];
  const cx = 120, cy = 120, r = 105;
  let a = 0, t = '', leg = '';
  data.forEach(([naam, p, kl], i) => {
    const a1 = a, a2 = a + p / 100 * 2 * Math.PI; a = a2;
    const P = ang => `${(cx + r * Math.sin(ang)).toFixed(1)} ${(cy - r * Math.cos(ang)).toFixed(1)}`;
    t += `<path d="M${cx} ${cy} L${P(a1)} A${r} ${r} 0 ${p > 50 ? 1 : 0} 1 ${P(a2)} Z" fill="${kl}" stroke="#fff" stroke-width="3"/>`;
    const m = (a1 + a2) / 2;
    t += `<text x="${(cx + r * 0.62 * Math.sin(m)).toFixed(1)}" y="${(cy - r * 0.62 * Math.cos(m) + 7).toFixed(1)}" text-anchor="middle" font-size="22" font-weight="700" fill="#24163f">${p}%</text>`;
    leg += `<rect x="270" y="${48 + i * 40}" width="22" height="22" rx="5" fill="${kl}"/><text x="302" y="${66 + i * 40}" font-size="22" fill="#24163f">${naam}</text>`;
  });
  return `<svg viewBox="0 0 440 240" width="100%" style="max-height:230px" role="img" aria-label="Cirkeldiagram tickets per onderwerp: wachtwoord 50 procent, printer 25 procent, wifi 15 procent, overig 10 procent">${t}${leg}</svg>`;
})();

LESSEN['staaf-en-cirkeldiagrammen'] = {
  start:{ titel:'Wanneer is het druk op de servicedesk?', beeld:STAAF, html:'<p>Op één dag komt er een extra collega bij. Kijk naar de staven.</p>',
    vraag:'Welke dag kies je?', keuze:[['maandag','De hoogste staaf is maandag, met 34 tickets.',1],['woensdag','Woensdag is druk, maar er is een dag met een hogere staaf.'],['vrijdag','Vrijdag is juist de rustigste dag, met 12 tickets.']] },
  opwarmen:[
    { vraag:'Hoeveel procent is een hele cirkel?', invul:100, eenheid:'%', tip:'Het is het geheel.', uitleg:'Een hele cirkel is 100%.' },
    { vraag:'Hoeveel procent is een kwart van de cirkel?', invul:25, eenheid:'%', tip:'Deel 100 door 4.', uitleg:'100 : 4 = 25%' },
    { vraag:'Wat zie je aan de hoogte van een staaf?', keuze:[['het aantal','Hoe hoger de staaf, hoe meer het er zijn.',1],['de tijd','De tijd staat vaak onder de staven.'],['de kleur','De kleur zegt niets over hoeveel het is.']] } ],
  samen:{ titel:'Waar gaan de tickets over?', ticket:'#1414', plek:'Teamleider', tekst:'Vorige maand kwamen er <b>240 tickets</b> binnen. De teamleider wil per onderwerp weten hoeveel.', beeld:CIRKEL,
    stappen:[
      { vraag:'Hoeveel tickets gaan over wachtwoorden?', invul:120, eenheid:'tickets', tip:'50% is de helft van 240.', uitleg:'240 : 2 = 120 tickets' },
      { vraag:'Hoeveel tickets gaan over de printer?', invul:60, eenheid:'tickets', tip:'25% is een kwart. Deel 240 door 4.', uitleg:'240 : 4 = 60 tickets' },
      { vraag:'Hoeveel tickets gaan over wifi? (15%)', keuze:[['15','15 is het percentage, niet het aantal tickets.'],['36','10% is 24 en 5% is 12. Samen is dat 36.',1],['60','60 is een kwart, dat is de printer. Wifi is een kleiner stuk.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d5/re_mbo2_d5_c02', onderdelen:['Informatie ordenen','Het staafdiagram','Maken van staafdiagram','Het cirkeldiagram','Rekenen met gegevens uit cirkeldiagram'], onthoud:['Hogere staaf = meer','Hele cirkel = 100%'], regel:'Aantal uit een cirkel? Neem het percentage van het totaal.', zegOnthoud:'Hoe hoger de staaf, hoe meer. Een hele cirkel is 100 procent. Wil je een aantal weten? Neem dan het percentage van het totaal.' } };
})();
