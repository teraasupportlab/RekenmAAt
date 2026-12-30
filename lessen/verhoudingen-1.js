(() => {
const TABEL = `<table class="vtabel">
  <caption>Verhoudingstabel</caption>
  <tr><th>laptops</th><td>4</td><td>1</td><td>10</td></tr>
  <tr><th>prijs (€)</th><td>2400</td><td class="vraag">?</td><td class="vraag">?</td></tr>
</table>`;

LESSEN['verhoudingen-1'] = {
  start:{ titel:'Hoeveel tickets gaan over wachtwoorden?', html:'<p>Bij de servicedesk gaan <b>3 van de 4 tickets</b> over een vergeten wachtwoord. Vandaag komen er <b>20 tickets</b> binnen.</p>',
    vraag:'Hoeveel gaan er over een wachtwoord?', keuze:[['3','3 van de 4 is meer dan de helft. De helft van 20 is al 10.'],['12','Bijna! 20 tickets zijn 5 groepjes van 4. Elk groepje heeft er 3.'],['15','20 is 5 groepjes van 4. 5 × 3 = 15.',1]] },
  opwarmen:[
    { vraag:'Een kabel kost € 4 per stuk. Wat kosten 5 kabels?', invul:20, eenheid:'euro', tip:'Per betekent: voor elke.', uitleg:'5 × € 4 = € 20' },
    { vraag:'2 muizen kosten € 30. Wat kosten 6 muizen?', invul:90, eenheid:'euro', tip:'6 is 3 keer zoveel als 2.', uitleg:'3 × € 30 = € 90' },
    { vraag:'Bij elke 3 laptops hoort 1 dockingstation. Hoeveel heb je er nodig bij 12 laptops?', invul:4, eenheid:'stuks', tip:'Hoeveel groepjes van 3 zitten er in 12?', uitleg:'12 : 3 = 4 dockingstations' } ],
  samen:{ titel:'Laptops bestellen', ticket:'#1311', plek:'Inkoop', tekst:'Vorige keer kostten <b>4 laptops € 2400</b>. Nu wil de afdeling er <b>10</b>. Het budget is <b>€ 5000</b>.', beeld:TABEL,
    stappen:[
      { vraag:'Wat kost 1 laptop?', invul:600, eenheid:'euro', tip:'Deel 2400 door 4.', uitleg:'2400 : 4 = 600 euro' },
      { vraag:'Wat kosten 10 laptops?', invul:6000, eenheid:'euro', tip:'1 laptop kost € 600. Doe keer 10.', uitleg:'10 × 600 = 6000 euro' },
      { vraag:'Hoeveel laptops passen in het budget van € 5000?', keuze:[['8','8 × 600 = € 4800. Een negende past er niet meer bij.',1],['9','9 × 600 = € 5400. Dat is meer dan € 5000.'],['10','10 laptops kosten € 6000. Dat is te duur.']] } ] },
  ff:{ link:'https://ffleren.web.app/re_mbo2/re_mbo2_d3/re_mbo2_d3_c01', onderdelen:['Het woordje per','Vaste verbanden','Rekenen met een verhoudingstabel','Vaste verhoudingen'], onthoud:['3 van de 4 = 3 : 4','Reken eerst naar 1'], regel:'Verhoudingstabel: wat je boven doet, doe je ook onder.', zegOnthoud:'3 van de 4 is de verhouding 3 staat tot 4. In een verhoudingstabel geldt: wat je boven doet, doe je ook onder. Handig: reken eerst uit wat 1 stuk kost.' } };
})();
