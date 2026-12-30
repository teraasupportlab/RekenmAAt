(() => {
const REISTABEL = `<table class="vtabel klein">
  <thead><tr><th>Trein</th><th>Vertrek</th><th>Aankomst</th></tr></thead>
  <tbody>
    <tr><th>Sprinter</th><td>8:05</td><td>8:38</td></tr>
    <tr><th>Sprinter</th><td>8:20</td><td>8:53</td></tr>
    <tr><th>Sprinter</th><td>8:35</td><td>9:08</td></tr>
  </tbody>
</table>`;

const VOORRAAD = `<table class="vtabel klein">
  <caption>Voorraad ICT-magazijn</caption>
  <thead><tr><th>Product</th><th>Prijs per stuk</th><th>Op voorraad</th></tr></thead>
  <tbody>
    <tr><th>Muis</th><td>€ 12</td><td>25</td></tr>
    <tr><th>Toetsenbord</th><td>€ 25</td><td>8</td></tr>
    <tr><th>Headset</th><td>€ 35</td><td>15</td></tr>
    <tr><th>Monitor</th><td>€ 160</td><td>4</td></tr>
  </tbody>
</table>`;

LESSEN['tabellen'] = {
  start:{ titel:'Welke trein neem je?', beeld:REISTABEL, html:'<p>Je moet om <b>9:00</b> op je stage zijn. Van het station fiets je nog <b>10 minuten</b>.</p>',
    vraag:'Hoe laat vertrek je?', keuze:[['8:05','Je komt aan om 8:38. Na 10 minuten fietsen is het 8:48. Je bent op tijd.',1],['8:20','Je komt aan om 8:53. Na 10 minuten fietsen is het 9:03. Net te laat!'],['8:35','Deze trein komt pas om 9:08 aan. Dat is te laat.']] },
  opwarmen:[
    { vraag:'Een tabel heeft rijen en kolommen. Welke loopt van boven naar beneden?', keuze:[['een rij','Een rij loopt van links naar rechts.'],['een kolom','Een kolom staat rechtop, net als een zuil.',1]] },
    { vraag:'Hoeveel minuten zitten er tussen 8:05 en 8:38?', invul:33, eenheid:'min', tip:'Trek af: 38 − 5.', uitleg:'38 − 5 = 33 minuten' },
    { vraag:'Zet op volgorde van klein naar groot: 34, 12, 27.', keuze:[['12, 27, 34','12 is het kleinste getal en 34 is het grootste.',1],['34, 27, 12','Dit is van groot naar klein.'],['12, 34, 27','27 is kleiner dan 34.']] } ],
  samen:{ titel:'Spullen voor een nieuwe klas', ticket:'#1389', plek:'Magazijn', tekst:'Een klas van <b>12 studenten</b> krijgt ieder een <b>toetsenbord</b> en een <b>headset</b>.', beeld:VOORRAAD,
    stappen:[
      { vraag:'Van welk product zijn er te weinig?', keuze:[['toetsenbord','Er zijn er 8 op voorraad. Je hebt er 12 nodig.',1],['headset','Er zijn er 15. Je hebt er 12 nodig. Dat is genoeg.']] },
      { vraag:'Hoeveel euro kosten 12 headsets?', invul:420, eenheid:'euro', tip:'Zoek de prijs van 1 headset op in de tabel. Doe keer 12.', uitleg:'12 × € 35 = € 420' },
      { vraag:'Hoeveel toetsenborden bestel je bij?', keuze:[['4','12 − 8 = 4 toetsenborden',1],['8','8 is wat er al ligt. Je hebt er 12 nodig.'],['12','Er liggen er al 8. Die kun je gebruiken.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d5/re_mbo2_d5_c01', onderdelen:['Ordenen met tabellen','Gebruik van tabellen','Reistabellen','Rekenen met tabelgegevens'], onthoud:['Rij → van links naar rechts','Kolom ↓ van boven naar beneden'], regel:'Lees eerst de kopjes. Wat staat er in elke kolom?', zegOnthoud:'Een rij loopt van links naar rechts. Een kolom loopt van boven naar beneden. Lees eerst de kopjes. Wat staat er in elke kolom?' } };
})();
