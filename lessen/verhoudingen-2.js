(() => {
// Route school → klant, 90 km, met bus-gegevens
const ROUTE = `<svg viewBox="0 0 640 200" width="100%" style="max-height:220px" role="img" aria-label="Route van school naar de klant: 90 kilometer. Bus rijdt 1 op 15, gemiddeld 60 kilometer per uur, diesel kost 1 euro 80 per liter.">
  <rect x="10" y="30" width="130" height="70" rx="12" fill="#cfc2f2" stroke="#4b3f66" stroke-width="2"/>
  <text x="75" y="72" text-anchor="middle" font-size="22" font-weight="600" fill="#24163f">School</text>
  <rect x="500" y="30" width="130" height="70" rx="12" fill="#ffe0b5" stroke="#CD963C" stroke-width="2"/>
  <text x="565" y="72" text-anchor="middle" font-size="22" font-weight="600" fill="#24163f">Klant</text>
  <path d="M140 65 H500" stroke="#7a4be0" stroke-width="6" stroke-dasharray="14 9"/>
  <rect x="270" y="44" width="100" height="40" rx="20" fill="#fff" stroke="#e5530a" stroke-width="2"/>
  <text x="320" y="71" text-anchor="middle" font-size="20" font-weight="700" fill="#24163f">90 km</text>
  <g font-size="22" font-weight="600" fill="#24163f" text-anchor="middle">
    <rect x="40" y="128" width="170" height="44" rx="22" fill="#e6dcfa"/><text x="125" y="156">1 op 15</text>
    <rect x="235" y="128" width="170" height="44" rx="22" fill="#e6dcfa"/><text x="320" y="156">60 km per uur</text>
    <rect x="430" y="128" width="170" height="44" rx="22" fill="#e6dcfa"/><text x="515" y="156">€ 1,80 per liter</text>
  </g>
</svg>`;

LESSEN['verhoudingen-2'] = {
  start:{ titel:'Welke USB-sticks zijn goedkoper?', html:'<div class="duo"><div><small>Winkel A</small><b>3 voor € 12</b></div><div><small>Winkel B</small><b>5 voor € 18</b></div></div>',
    zeg:'Welke USB-sticks zijn goedkoper? In winkel A krijg je er 3 voor 12 euro. In winkel B krijg je er 5 voor 18 euro.',
    vraag:'Wat denk jij?', keuze:[['Winkel A','Je betaalt minder, maar je krijgt ook minder sticks. Reken de prijs per stuk uit.'],['Winkel B','Winkel A kost € 4 per stuk. Winkel B kost € 3,60 per stuk.',1]] },
  opwarmen:[
    { vraag:'Een pak van 500 vel kost € 5. Hoeveel cent kost 1 vel?', invul:1, eenheid:'cent', tip:'€ 5 is 500 cent. Deel door 500.', uitleg:'500 cent : 500 = 1 cent' },
    { vraag:'Een auto rijdt 1 op 15. Hoe ver kom je met 4 liter?', invul:60, eenheid:'km', tip:'1 op 15 betekent: 15 km met 1 liter.', uitleg:'4 × 15 = 60 km' },
    { vraag:'Je rijdt 60 km per uur. Hoe ver kom je in een half uur?', invul:30, eenheid:'km', tip:'Een half uur is de helft van een uur.', uitleg:'60 : 2 = 30 km' } ],
  samen:{ titel:'Storing bij een klant', ticket:'#1338', plek:'Buitendienst', tekst:'De server bij een klant doet het niet. Jij rijdt er met de bus heen. Je teamleider wil weten wat het kost en hoe lang het duurt.', beeld:ROUTE,
    stappen:[
      { vraag:'Hoeveel liter diesel heb je nodig voor de heenweg?', invul:6, eenheid:'l', tip:'De bus rijdt 1 op 15. Deel 90 door 15.', uitleg:'90 : 15 = 6 liter' },
      { vraag:'Hoeveel euro kost die diesel?', invul:10.8, eenheid:'euro', tip:'1 liter kost € 1,80. Je hebt 6 liter nodig.', uitleg:'6 × € 1,80 = € 10,80' },
      { vraag:'Hoe lang ben je onderweg?', keuze:[['54 min','In 1 uur rij je 60 km. Voor 90 km heb je meer tijd nodig.'],['1 uur 30 min','60 km duurt 1 uur. 30 km duurt een half uur.',1],['1 uur 50 min','90 : 60 = 1,5 uur. Een half uur is 30 minuten, niet 50.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d3/re_mbo2_d3_c02', onderdelen:['Prijsinformatie/eenheid','Brandstofverbruik','Snelheid'], onthoud:['1 op 15 = 15 km met 1 l','60 km per uur'], regel:'Prijs per stuk = prijs : aantal.', zegOnthoud:'1 op 15 betekent: 15 kilometer met 1 liter. 60 kilometer per uur betekent: in 1 uur rij je 60 kilometer. De prijs per stuk is de prijs gedeeld door het aantal.' } };
})();
