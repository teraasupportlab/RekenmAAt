(() => {
const TABEL = `<table class="vtabel">
  <caption>Verhoudingstabel · 50 MB per seconde</caption>
  <tr><th>seconden</th><td>1</td><td>60</td><td class="vraag">?</td></tr>
  <tr><th>MB</th><td>50</td><td class="vraag">?</td><td>9000</td></tr>
</table>`;

LESSEN['gekoppelde-grootheden'] = {
  start:{ titel:'Hoe lang duurt deze printopdracht?', html:`<div class="duo"><div><small>De printer print per minuut</small><b>30 pagina's</b></div><div><small>Jouw verslag heeft</small><b>90 pagina's</b></div></div>`,
    zeg:"Hoe lang duurt deze printopdracht? De printer print 30 pagina's per minuut. Jouw verslag heeft 90 pagina's. Duurt dat 1, 3 of 30 minuten?",
    vraag:'Wat denk jij?', keuze:[['1 minuut',"In 1 minuut komen er 30 pagina's uit. Voor 90 heb je meer tijd nodig."],['3 minuten','30 + 30 + 30 = 90. Dat is 3 keer een minuut.',1],['30 minuten',"Dat is veel te lang. Elke minuut komen er al 30 pagina's uit."]] },
  opwarmen:[
    { vraag:'Benzine kost € 2 per liter. Wat kost 5 liter?', invul:10, eenheid:'euro', tip:'Per betekent: voor elke. Dus voor elke liter € 2.', uitleg:'5 × € 2 = € 10' },
    { vraag:'Je fietst 15 km per uur. Hoe ver kom je in 2 uur?', invul:30, eenheid:'km', tip:'In elk uur fiets je 15 km.', uitleg:'2 × 15 = 30 km' },
    { vraag:'Een pak papier kost € 4. Wat kosten 3 pakken?', invul:12, eenheid:'euro', tip:'Elk pak is even duur.', uitleg:'3 × € 4 = € 12' } ],
  samen:{ titel:'Een back-up kopiëren', ticket:'#1184', plek:'Administratie', tekst:'Een back-up van <b>9000 MB</b> moet naar een externe schijf. De schijf schrijft <b>50 MB per seconde</b>. Hoe lang duurt dat?', beeld:TABEL,
    stappen:[
      { vraag:'Hoeveel MB schrijft de schijf in 1 minuut?', invul:3000, eenheid:'MB', tip:'1 minuut is 60 seconden. Elke seconde 50 MB.', uitleg:'60 × 50 = 3000 MB' },
      { vraag:'Hoeveel seconden duurt 9000 MB?', invul:180, eenheid:'s', tip:'Deel 9000 door 50.', uitleg:'9000 : 50 = 180 seconden' },
      { vraag:'Wat zeg je tegen de collega?', keuze:[['3 minuten','180 seconden gedeeld door 60 is 3 minuten.',1],['18 minuten','Tijd telt per 60. Hoeveel is 180 : 60?'],['180 minuten','180 is het aantal seconden. Reken nog om naar minuten.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d1/re_mbo2_d1_c06', onderdelen:['Het woordje per','Vaste verbanden'], onthoud:['per = voor elke'], regel:'Bijvoorbeeld € 2 per liter, of 50 MB per seconde. Twijfel je? Zet het in een verhoudingstabel.', zegOnthoud:'Per betekent: voor elke. Bijvoorbeeld 2 euro per liter, of 50 megabyte per seconde. Twijfel je? Zet het in een verhoudingstabel.' } };
})();
