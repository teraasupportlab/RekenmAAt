/* Maakt van lestekst gewone spreektaal voor bAArt: 1,35 m -> 1 komma 35 meter, € 3,60 -> 3 euro 60, 8:05 -> 8 uur 5.
   Moeilijke woorden (laptop, download …) staan als uitspraakregels in het profiel 'baart' van sprAAk. */
window.spreek = t => {
  const E = { mm:'millimeter', cm:'centimeter', dm:'decimeter', km:'kilometer', m:'meter', mg:'milligram', kg:'kilo', g:'gram', ml:'milliliter', cl:'centiliter', dl:'deciliter', l:'liter', ha:'hectare', GB:'gigabyte', MB:'megabyte', min:'minuten', s:'seconden' };
  return t.replace(/\? \((\p{L}|\d)([^)]*)\)/gu,(_,a,b) => '? ' + a.toUpperCase() + b + '.').replace(/<br>/g,' ').replace(/<[^>]+>/g,'').replace(/&gt;/g,'>')
    .replace(/(\d) (?=\d{3}\b)/g,'$1')
    .replace(/\b(\d{1,2}):00\b/g,'$1 uur').replace(/\b(\d{1,2}):0?(\d{1,2})\b/g,'$1 uur $2')
    .replace(/€ 0,0?(\d+)/g,'$1 cent').replace(/€ (\d+),(\d\d)/g,'$1 euro $2').replace(/€ (\d+)/g,'$1 euro')
    .replace(/\b1,5 uur/g,'anderhalf uur').replace(/\b0,5 uur/g,'een half uur')
    .replace(/(\d),(\d)/g,'$1 komma $2')
    .replace(/km²/g,'vierkante kilometer').replace(/m²/g,'vierkante meter').replace(/(d|c)?m³/g,(_,a) => 'kubieke ' + ({d:'deci',c:'centi'}[a]||'') + 'meter')
    .replace(/(\d) ?(mm|cm|dm|km|mg|kg|ml|cl|dl|ha|GB|MB|min|m|g|l|s)(?![\p{L}])/gu,(_,n,e) => n + ' ' + E[e])
    .replace(/(?<![\p{L}])(mm|cm|dm|km|mg|kg|ml|cl|dl|ha|GB|MB)(?![\p{L}])/gu,(_,e) => E[e])
    .replace(/(?<=[ :])[mgl](?=[ .,:])/g,e => E[e])
    .replace(/(\d) uur (\d+) minuten/g,'$1 uur en $2 minuten')
    .replace(/%/g,' procent').replace(/°/g,' graden').replace(/ × /g,' keer ').replace(/ = /g,' is ').replace(/ \+ /g,' plus ').replace(/ [−-] /g,' min ').replace(/ : /g,' gedeeld door ').replace(/ > /g,' is meer dan ')
    .replace(/ …/g,' hoeveel').replace(/[()]/g,', ').replace(/ ,/g,',').replace(/,+\s*([.?!])/g,'$1').replace(/,\s*$/,'.').replace(/\s+/g,' ').trim();
};
