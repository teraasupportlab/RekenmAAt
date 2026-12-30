(() => {
// Maatbeker 0–1 l met streepjes per dl, gevuld tot 3 dl
const MAATBEKER = (() => {
  const y = dl => 200 - dl * 16;            // 0 dl = y 200, 10 dl = y 40
  let t = '';
  for (let dl = 1; dl <= 10; dl++) {
    const lang = dl === 5 || dl === 10;
    t += `<line x1="250" y1="${y(dl)}" x2="${lang ? 290 : 274}" y2="${y(dl)}" stroke="#24163f" stroke-width="${lang ? 2.5 : 1.5}"/>`;
    t += `<text x="300" y="${y(dl) + 6}" font-size="${lang ? 17 : 14}" font-weight="${lang ? 700 : 400}" fill="#24163f">${dl === 10 ? '1 l' : dl === 5 ? '5 dl' : dl}</text>`;
  }
  return `<svg viewBox="60 14 430 204" width="100%" style="max-height:250px" role="img" aria-label="Maatbeker van 1 liter met streepjes per deciliter, gevuld tot 3 deciliter">
    <rect x="250" y="${y(3)}" width="180" height="${200 - y(3)}" fill="#A6EBC7"/>
    <path d="M250 24 V200 Q250 210 260 210 H420 Q430 210 430 200 V24" fill="none" stroke="#4b3f66" stroke-width="4"/>
    <path d="M430 60 Q470 60 470 100 Q470 140 430 140" fill="none" stroke="#4b3f66" stroke-width="4"/>
    ${t}
    <text x="120" y="${y(3) + 30}" text-anchor="middle" font-size="20" fill="#4b3f66">koelvloeistof</text>
    <path d="M168 ${y(3) + 25} H245" stroke="#3D6B52" stroke-width="2"/>
  </svg>`;
})();

LESSEN['inhoud'] = {
  start:{ titel:'Koffie over het toetsenbord!', html:'<p>Een collega gooit een vol bekertje koffie over het toetsenbord. Hoeveel koffie is dat ongeveer?</p>',
    vraag:'Wat denk jij?', keuze:[['2 ml','2 ml is maar een paar druppels.'],['200 ml','Een bekertje is ongeveer 200 ml. Dat is 2 dl.',1],['2 l','2 l is een grote fles frisdrank. Dat is veel te veel.']] },
  opwarmen:[
    { vraag:'1 liter is hoeveel deciliter?', invul:10, eenheid:'dl', tip:'Deci betekent een tiende.', uitleg:'1 l = 10 dl' },
    { vraag:'1 liter is hoeveel centiliter?', invul:100, eenheid:'cl', tip:'Centi betekent een honderdste, net als bij centimeter.', uitleg:'1 l = 100 cl' },
    { vraag:'1 centiliter is hoeveel milliliter?', invul:10, eenheid:'ml', tip:'Net als bij centimeter en millimeter.', uitleg:'1 cl = 10 ml' } ],
  samen:{ titel:'Waterkoeling bijvullen', ticket:'#1131', plek:'Mediaklas', tekst:'De pc met waterkoeling wordt te heet. Er moet <b>0,75 l</b> koelvloeistof in. Je tapt af wat er nog in zit.', beeld:MAATBEKER,
    stappen:[
      { vraag:'Lees de maatbeker af. Hoeveel cl zit erin?', invul:30, eenheid:'cl', tip:'Het staat op 3 dl. 1 dl = 10 cl.', uitleg:'3 dl = 30 cl' },
      { vraag:'Er moet 0,75 l in. Hoeveel cl moet er nog bij?', invul:45, eenheid:'cl', tip:'0,75 l = 75 cl. Er zit al 30 cl in.', uitleg:'75 − 30 = 45 cl' },
      { vraag:'Een flesje is 250 ml. Hoeveel flesjes heb je nodig?', keuze:[['1','45 cl = 450 ml. Eén flesje van 250 ml is te weinig.'],['2','45 cl = 450 ml. 2 × 250 = 500 ml. Dat is genoeg.',1],['3','3 × 250 = 750 ml. Dat is meer dan nodig.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d1/re_mbo2_d1_c04', onderdelen:['Maatgevoel','Inhoudsmaten','Rekenen met liter, deciliter en centiliter','Rekenen met centiliter en milliliter'], onthoud:['1 l = 10 dl','1 l = 100 cl','1 l = 1000 ml'], regel:'Een bekertje koffie is ongeveer 2 dl. Een pak melk is 1 l.' } };
})();
