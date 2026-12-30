(() => {
// Pc-kast als balk: 2 dm breed, 4 dm diep, 5 dm hoog
const PCKAST = `<svg viewBox="0 0 480 312" width="100%" style="max-height:240px" role="img" aria-label="Pc-kast als balk: 2 decimeter breed, 4 decimeter diep en 5 decimeter hoog">
  <path d="M150 80 L230 80 L330 20 L250 20 Z" fill="#ddd4f0" stroke="#4b3f66" stroke-width="3" stroke-linejoin="round"/>
  <path d="M230 80 L330 20 L330 220 L230 280 Z" fill="#cfc2f2" stroke="#4b3f66" stroke-width="3" stroke-linejoin="round"/>
  <rect x="150" y="80" width="80" height="200" fill="#fbf8ff" stroke="#4b3f66" stroke-width="3"/>
  <circle cx="190" cy="110" r="9" fill="none" stroke="#4b3f66" stroke-width="3"/>
  <rect x="165" y="140" width="50" height="8" rx="2" fill="#ddd4f0"/>
  <text x="190" y="304" text-anchor="middle" font-size="22" font-weight="700" fill="#24163f" dy="-4">2 dm</text>
  <text x="138" y="186" text-anchor="end" font-size="22" font-weight="700" fill="#24163f">5 dm</text>
  <text x="300" y="258" font-size="22" font-weight="700" fill="#24163f">4 dm</text>
</svg>`;

LESSEN['kubieke-inhoud'] = {
  start:{ titel:'Hoeveel water past erin?', html:'<p>Een doosje is <b>1 dm lang, 1 dm breed en 1 dm hoog</b>. Dat is 10 cm bij 10 cm bij 10 cm.</p>',
    vraag:'Hoeveel water past erin?', keuze:[['100 ml','Dat is te weinig. 100 ml is een heel klein flesje.'],['1 liter','1 dm³ = 1 liter. Dat is precies een pak melk.',1],['10 liter','Dat is te veel. 10 liter is een emmer.']] },
  opwarmen:[
    { vraag:'1 dm³ is hoeveel liter?', invul:1, eenheid:'l', tip:'Denk aan het doosje van de startvraag.', uitleg:'1 dm³ = 1 l' },
    { vraag:'1 m³ is hoeveel dm³?', invul:1000, eenheid:'dm³', tip:'Reken uit: 10 × 10 × 10.', uitleg:'1 m³ = 1000 dm³' },
    { vraag:'1 cc is hoeveel ml?', zeg:'1 cc is hoeveel milliliter?', invul:1, eenheid:'ml', tip:'cc is hetzelfde als cm³. Het is ook hetzelfde als ml.', uitleg:'1 cc = 1 ml' } ],
  samen:{ titel:"Oude pc's opruimen", ticket:'#1286', plek:'Magazijn', tekst:'Oude pc-kasten gaan in een container van <b>1 m³</b> naar de recycling. Zo groot is één pc-kast:', beeld:PCKAST,
    stappen:[
      { vraag:'Hoeveel dm³ is één pc-kast?', invul:40, eenheid:'dm³', tip:'Doe lengte keer breedte keer hoogte.', uitleg:'2 × 4 × 5 = 40 dm³. Dat is 40 liter.' },
      { vraag:'De container is 1 m³. Hoeveel dm³ is dat?', invul:1000, eenheid:'dm³', tip:'10 × 10 × 10', uitleg:'1 m³ = 1000 dm³' },
      { vraag:'Hoeveel pc-kasten passen er maximaal in?', keuze:[['2,5','Dan reken je met 100 dm³. Het is 1000 dm³.'],['25','1000 : 40 = 25 pc-kasten, als je ze netjes stapelt.',1],['250','Dan reken je met 10 000 dm³. Het is 1000 dm³.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d2/re_mbo2_d2_c04', onderdelen:['Liters en kubieke decimeters','Kubieke meters','cc en milliliters'], onthoud:['1 dm³ = 1 l','1 m³ = 1000 l','1 cc = 1 ml'], regel:'Inhoud = lengte × breedte × hoogte.', zegOnthoud:'1 kubieke decimeter is 1 liter. 1 kubieke meter is 1000 liter. 1 cc is 1 milliliter. Inhoud is lengte keer breedte keer hoogte.' } };
})();
