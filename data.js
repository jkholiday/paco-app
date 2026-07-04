/* ===========================================================
   Waar is Paco? — content: 20 dagen, 5 t/m 24 juli
   Teksten op AVI E6, langzaam oplopend.
   Paco is een meisje (witte samojeed).
   Aantikbare woorden staan tussen sterretjes: *woord*
   =========================================================== */

const STAGES = [
  { id:'london',      name:'Londen',        sub:'dag 1–3 · Tower of London', days:[1,2,3] },
  { id:'salisbury',   name:'Salisbury',     sub:'dag 4–5 · Stonehenge',      days:[4,5] },
  { id:'bristol',     name:'Bristol',       sub:'dag 6–9 · haven & ballonnen', days:[6,7,8,9] },
  { id:'lakedistrict',name:'Lake District', sub:'dag 10–13 · meren & bergen',days:[10,11,12,13] },
  { id:'glasgow',     name:'Glasgow',       sub:'dag 14–15 · stad van kunst',days:[14,15] },
  { id:'inverness',   name:'Inverness',     sub:'dag 16–17 · Loch Ness',     days:[16,17] },
  { id:'edinburgh',   name:'Edinburgh',     sub:'dag 18–20 · het kasteel',   days:[18,19,20] }
];

/* ---------- zoek & vind scenes ---------- */
const SCENES = {
  tower: {
    label:'de Tower of London',
    svg:`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="240" fill="#241F44"/>
      <rect y="185" width="360" height="55" fill="#332D5E"/>
      <rect x="30" y="70" width="60" height="120" fill="#4A4470"/>
      <rect x="24" y="56" width="72" height="16" fill="#5A5488"/>
      <rect x="36" y="40" width="10" height="20" fill="#5A5488"/><rect x="56" y="40" width="10" height="20" fill="#5A5488"/><rect x="76" y="40" width="10" height="20" fill="#5A5488"/>
      <rect x="140" y="50" width="90" height="140" fill="#55508A"/>
      <rect x="132" y="38" width="106" height="16" fill="#6A64A0"/>
      <rect x="150" y="20" width="12" height="22" fill="#6A64A0"/><rect x="180" y="20" width="12" height="22" fill="#6A64A0"/><rect x="210" y="20" width="12" height="22" fill="#6A64A0"/>
      <rect x="160" y="120" width="22" height="34" rx="10" fill="#241F44"/>
      <rect x="196" y="120" width="22" height="34" rx="10" fill="#241F44"/>
      <rect x="280" y="90" width="52" height="100" fill="#4A4470"/>
      <rect x="274" y="78" width="64" height="14" fill="#5A5488"/>
      <ellipse cx="70" cy="205" rx="26" ry="7" fill="#2A2650"/>
      <circle cx="120" cy="95" r="7" fill="#14121F"/><path d="M120 95 l14 4 -12 4z" fill="#14121F"/>
      <circle cx="255" cy="70" r="7" fill="#14121F"/><path d="M255 70 l14 4 -12 4z" fill="#14121F"/>
      <rect x="248" y="150" width="16" height="40" fill="#E14FA8"/><circle cx="256" cy="144" r="9" fill="#F5C89A"/><rect x="250" y="128" width="12" height="14" fill="#14121F"/>
      <text x="180" y="232" font-size="11" fill="#6A64A0" text-anchor="middle" font-family="sans-serif">Tower of London · zoek de 5 pootafdrukken</text>
    </svg>`,
    paws:[ [60,178],[150,200],[228,168],[300,205],[338,150] ]
  },
  balloons: {
    label:'de haven van Bristol',
    svg:`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="240" fill="#1D2A4E"/>
      <rect y="170" width="360" height="70" fill="#173D5C"/>
      <path d="M0 170 h360 v10 H0z" fill="#52C7F5" opacity="0.35"/>
      <ellipse cx="60" cy="60" rx="26" ry="30" fill="#FF6FC6"/><path d="M48 86 L60 104 L72 86z" fill="#FF6FC6"/><rect x="54" y="104" width="12" height="10" fill="#4A4470"/>
      <ellipse cx="170" cy="42" rx="22" ry="26" fill="#9B6BFF"/><path d="M160 64 L170 80 L180 64z" fill="#9B6BFF"/><rect x="165" y="80" width="10" height="9" fill="#4A4470"/>
      <ellipse cx="280" cy="66" rx="28" ry="32" fill="#FFCF56"/><path d="M266 94 L280 114 L294 94z" fill="#FFCF56"/><rect x="274" y="114" width="12" height="10" fill="#4A4470"/>
      <rect x="20" y="140" width="120" height="30" fill="#2C2440"/><polygon points="20,140 50,118 110,118 140,140" fill="#423C6A"/>
      <rect x="220" y="130" width="14" height="40" fill="#4A4470"/><rect x="200" y="150" width="120" height="20" fill="#2C2440"/>
      <path d="M240 150 q20 -26 60 -18 l0 18z" fill="#E8E4F5"/>
      <text x="180" y="232" font-size="11" fill="#6A64A0" text-anchor="middle" font-family="sans-serif">Bristol · zoek de 5 pootafdrukken</text>
    </svg>`,
    paws:[ [46,190],[130,180],[196,206],[262,184],[330,210] ]
  },
  glasgow: {
    label:'een straat vol muurschilderingen',
    svg:`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="240" fill="#221E3E"/>
      <rect y="190" width="360" height="50" fill="#332D5E"/>
      <rect x="16" y="40" width="100" height="150" fill="#3A3560"/>
      <circle cx="66" cy="90" r="30" fill="#FF6FC6"/><circle cx="56" cy="82" r="5" fill="#221E3E"/><circle cx="76" cy="82" r="5" fill="#221E3E"/><path d="M54 100 q12 10 24 0" stroke="#221E3E" stroke-width="4" fill="none"/>
      <rect x="130" y="20" width="110" height="170" fill="#443E72"/>
      <rect x="146" y="46" width="24" height="30" fill="#52C7F5"/><rect x="186" y="46" width="24" height="30" fill="#52C7F5"/>
      <rect x="146" y="96" width="24" height="30" fill="#9B6BFF"/><rect x="186" y="96" width="24" height="30" fill="#FFCF56"/>
      <rect x="254" y="56" width="90" height="134" fill="#3A3560"/>
      <path d="M270 140 q14 -34 30 0 q14 -30 28 0z" fill="#52C7F5"/>
      <circle cx="300" cy="96" r="18" fill="#FFCF56"/>
      <rect x="60" y="196" width="20" height="30" fill="#E14FA8"/>
      <text x="180" y="232" font-size="11" fill="#6A64A0" text-anchor="middle" font-family="sans-serif">Glasgow · zoek de 5 pootafdrukken</text>
    </svg>`,
    paws:[ [40,210],[112,198],[178,214],[246,200],[322,214] ]
  },
  castle: {
    label:'het kasteel van Edinburgh',
    svg:`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="240" fill="#1E1B38"/>
      <path d="M0 190 Q90 150 180 186 Q270 214 360 180 L360 240 L0 240z" fill="#2E4A38"/>
      <path d="M40 170 L70 100 L110 170z" fill="#3A3560"/>
      <rect x="120" y="90" width="120" height="80" fill="#4A4470"/>
      <rect x="112" y="76" width="136" height="16" fill="#5A5488"/>
      <rect x="128" y="58" width="12" height="20" fill="#5A5488"/><rect x="160" y="58" width="12" height="20" fill="#5A5488"/><rect x="192" y="58" width="12" height="20" fill="#5A5488"/><rect x="224" y="58" width="12" height="20" fill="#5A5488"/>
      <rect x="150" y="120" width="24" height="50" rx="10" fill="#1E1B38"/>
      <rect x="196" y="120" width="24" height="50" rx="10" fill="#1E1B38"/>
      <rect x="260" y="110" width="56" height="60" fill="#3A3560"/>
      <rect x="282" y="60" width="6" height="30" fill="#8A84B8"/><path d="M288 60 l22 6 -22 8z" fill="#52C7F5"/>
      <text x="180" y="232" font-size="11" fill="#6A64A0" text-anchor="middle" font-family="sans-serif">Edinburgh Castle · zoek de 5 pootafdrukken</text>
    </svg>`,
    paws:[ [58,196],[130,206],[186,192],[258,204],[326,192] ]
  }
};

/* ---------- schuifpuzzel-afbeeldingen (300x300) ---------- */
const SLIDE_IMAGES = {
  stonehenge:`<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="300" fill="#3A2F63"/>
    <circle cx="230" cy="60" r="34" fill="#FFCF56"/>
    <path d="M0 210 Q80 186 150 206 Q230 226 300 200 L300 300 L0 300z" fill="#2E4A38"/>
    <rect x="40" y="120" width="30" height="90" rx="6" fill="#8A84B8"/>
    <rect x="95" y="115" width="30" height="95" rx="6" fill="#9891C0"/>
    <rect x="35" y="96" width="96" height="24" rx="6" fill="#A9A2CE"/>
    <rect x="170" y="125" width="30" height="85" rx="6" fill="#8A84B8"/>
    <rect x="225" y="120" width="30" height="90" rx="6" fill="#9891C0"/>
    <rect x="165" y="100" width="96" height="24" rx="6" fill="#A9A2CE"/>
    <ellipse cx="150" cy="252" rx="26" ry="10" fill="#FFFFFF"/>
    <circle cx="166" cy="240" r="12" fill="#FFFFFF"/>
    <circle cx="170" cy="238" r="2.4" fill="#2C2440"/>
  </svg>`,
  lake:`<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="300" fill="#274067"/>
    <path d="M0 150 L80 60 L150 140 L210 50 L300 150z" fill="#3A3560"/>
    <path d="M62 82 L80 60 L98 82z" fill="#EDEAF8"/>
    <path d="M192 74 L210 50 L228 74z" fill="#EDEAF8"/>
    <rect y="150" width="300" height="150" fill="#3E7EA8"/>
    <path d="M0 150 h300 v8 H0z" fill="#52C7F5" opacity="0.5"/>
    <path d="M60 216 q20 -18 52 -12 l6 16 q-34 8 -58 -4z" fill="#C9C3E6"/>
    <rect x="86" y="192" width="6" height="20" fill="#8A84B8"/>
    <path d="M92 192 l18 6 -18 8z" fill="#FF6FC6"/>
    <ellipse cx="212" cy="236" rx="22" ry="9" fill="#FFFFFF"/>
    <circle cx="226" cy="226" r="10" fill="#FFFFFF"/>
  </svg>`,
  lochness:`<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="300" fill="#1E2C50"/>
    <path d="M0 130 L70 70 L140 130 L200 60 L300 140z" fill="#2E2A4C"/>
    <rect y="140" width="300" height="160" fill="#1B4965"/>
    <path d="M0 140 h300 v8 H0z" fill="#52C7F5" opacity="0.4"/>
    <path d="M70 210 q14 -34 40 0" stroke="#2FB873" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M140 216 q14 -40 40 -4" stroke="#2FB873" stroke-width="14" fill="none" stroke-linecap="round"/>
    <circle cx="212" cy="192" r="16" fill="#2FB873"/>
    <circle cx="218" cy="188" r="3" fill="#14121F"/>
    <ellipse cx="60" cy="262" rx="24" ry="9" fill="#FFFFFF"/>
    <circle cx="74" cy="250" r="11" fill="#FFFFFF"/>
    <circle cx="78" cy="248" r="2.2" fill="#2C2440"/>
  </svg>`
};

/* ---------- plattegrond-optie svg's ---------- */
function mapOpt(path, extra=''){
  return `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="90" rx="8" fill="#262244"/>
    <circle cx="18" cy="18" r="7" fill="#14121F"/><text x="18" y="22" font-size="9" fill="#9C93BE" text-anchor="middle">R</text>
    <rect x="94" y="64" width="16" height="16" rx="3" fill="#52C7F5"/>
    ${extra}
    <path d="${path}" stroke="#FF6FC6" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/>
  </svg>`;
}

/* ===========================================================
   DE 20 DAGEN
   story = delen; elk deel = lijst alinea's. 1 deel = gewone dag.
   =========================================================== */

const DAYS = [

/* ---------- DAG 1 · 5 juli · Londen (treindag) ---------- */
{
  day:1, date:'5 juli', location:'Londen', place:'Tower of London', train:true,
  teaser:'"Het is misgegaan. Echt helemaal misgegaan..."',
  clue:'Natte pootafdrukken',
  story:[
    [
      "Het is misgegaan. Echt helemaal misgegaan.",
      "We zijn vandaag met de trein naar Londen gereisd. Een trein die onder de zee door gaat! Paco lag lekker te slapen in haar mand.",
      "In Londen gingen we meteen filmen. Bij de Tower of London. Dat is een oud kasteel aan de rivier. Er wonen daar zes zwarte *raven*. Dat zijn grote zwarte vogels."
    ],
    [
      "Paco zag een raaf. En toen... rende ze er achteraan!",
      "De riem glipte uit mijn hand. Weg was ze.",
      "We zochten overal. Bij de poort. Bij de muur. Bij de *kroonjuwelen*. Geen Paco."
    ],
    [
      "Maar kijk! Bij de uitgang vonden we een spoor: natte *pootafdrukken*. En een half opgegeten broodje worst.",
      "Dat is Paco. Honderd procent zeker.",
      "Help je ons zoeken? Kijk goed naar het spoor. Dan weet je waar ze heen rent."
    ]
  ],
  words:{
    raven:"Een raaf is een grote zwarte vogel, familie van de kraai.",
    kroonjuwelen:"De kronen en schatten van de koning. Ze liggen in de Tower.",
    pootafdrukken:"Afdrukken van Paco's poten, net als voetstappen."
  },
  puzzle:{
    ui:'seekfind', kind:'ZOEK & VIND', scene:'tower',
    title:'Volg het spoor van Paco',
    intro:'Paco rende door de Tower. Vind haar 5 natte pootafdrukken. Het spoor begint bij de raven.',
    hint:'Begin links onderaan, bij de grote toren.',
    reveal:'De pootafdrukken wijzen naar buiten. Paco rent de stad in!'
  },
  bingo:['🐑 Schaap','🌊 Zee','🚉 Station','🌉 Brug','🐄 Koe','🚜 Tractor','⛪ Kerk','🛶 Boot','🏰 Kasteel'],
  bonus:{
    q:"Ik ben groot en zwart. Ik woon bij de Tower. Vlieg ik weg, dan is Engeland in gevaar. Wat ben ik?",
    opts:['Een raaf','Een kat','Een draak'], a:0
  }
},

/* ---------- DAG 2 · 6 juli · Londen ---------- */
{
  day:2, date:'6 juli', location:'Londen', place:'de metro',
  teaser:'"Paco is gezien! In de metro nog wel..."',
  clue:'Een kapotgebeten metrokaartje',
  story:[
    [
      "Groot nieuws! Paco is gezien!",
      "Een man zag een witte hond in de *metro*. Dat is een trein die onder de grond rijdt. Heel Londen ligt vol met die tunnels.",
      "We renden naar het station. En ja hoor: op de grond lag een kaartje. Helemaal kapot gebeten. Typisch Paco.",
      "De man zei: de hond stapte in bij station Tower Hill. Ze reed twee stations ver. Toen stapte ze uit en rende naar een groot park.",
      "In de metro mag een hond gratis mee. Dat wist Paco vast niet. Zij kocht ook geen kaartje... ze at er een op!",
      "Kun jij op het kaartje zien welke route Paco nam? Dan weten we bij welk park we moeten zoeken."
    ]
  ],
  words:{
    metro:"Een trein die onder de grond door de stad rijdt."
  },
  puzzle:{
    ui:'mc', kind:'RUIMTELIJK',
    title:'Welke route klopt?',
    intro:'Paco stapte in bij R (rechtsboven het bolletje). Ze reed twee stations en ging toen naar het park (blauw). Welke kaart klopt met het verhaal?',
    hint:'Tel de stations op de roze lijn. Het moeten er twee zijn tussen start en einde.',
    opts:[
      { svg:mapOpt('M18 26 C30 60 60 70 94 70', '<circle cx="48" cy="58" r="4" fill="#9B6BFF"/><circle cx="72" cy="66" r="4" fill="#9B6BFF"/>'), label:'Kaart A' },
      { svg:mapOpt('M18 26 C50 20 90 30 104 60', '<circle cx="55" cy="23" r="4" fill="#9B6BFF"/>'), label:'Kaart B' },
      { svg:mapOpt('M18 26 C20 60 50 84 94 74', '<circle cx="24" cy="50" r="4" fill="#9B6BFF"/><circle cx="40" cy="72" r="4" fill="#9B6BFF"/><circle cx="66" cy="80" r="4" fill="#9B6BFF"/>'), label:'Kaart C' }
    ],
    a:0,
    reveal:'Twee stations en dan het park in. Paco rent nu tussen de eekhoorns!'
  }
},

/* ---------- DAG 3 · 7 juli · Londen ---------- */
{
  day:3, date:'7 juli', location:'Londen', place:'het park van de koning',
  teaser:'"Witte pluisjes op een bankje. Raad eens van wie..."',
  clue:'Witte pluisjes haar',
  story:[
    [
      "Vandaag zochten we in het grote park. Vlak bij het *paleis* van de koning.",
      "Overal renden eekhoorns. Als Paco één ding leuk vindt, dan is het eekhoorns achterna zitten. Ze wint nooit. Maar ze blijft het proberen.",
      "Bij een bankje lagen witte pluisjes. Wit en zacht. Paco verliest altijd haar haren als ze druk is. Ze was hier dus echt!",
      "Een mevrouw met een hoedje zei: die witte hond rende naar de *wisseling van de wacht*. Dat is een show bij het paleis. Soldaten met hoge zwarte mutsen lopen dan in een rij.",
      "Paco liep gewoon met de soldaten mee. Iedereen lachte. De soldaten mogen niet lachen. Dat is hun werk. Maar één soldaat moest toch een beetje.",
      "Daarna rende ze weg, richting het station. Waar gaat ze toch heen? Wij denken dat we het weten. Morgen rijden wij ook met de trein. Naar het westen!"
    ]
  ],
  words:{
    paleis:"Het huis van de koning. Heel groot, met gouden hekken.",
    'wisseling van de wacht':"Een show waarbij nieuwe soldaten het paleis komen bewaken."
  },
  puzzle:{
    ui:'pairs', kind:'VERBANDEN',
    title:'Wat hoort bij wat?',
    intro:'Paco zag vandaag van alles in Londen. Verbind elk ding met de goede plek. Tik links en dan rechts.',
    hint:'De raven wonen bij het oude kasteel aan de rivier.',
    pairs:[
      ['Raven','Tower of London'],
      ['Soldaat met zwarte muts','Paleis van de koning'],
      ['Eekhoorns','Het grote park'],
      ['Kapot kaartje','De metro']
    ],
    reveal:'Alles klopt! En Paco? Die zit al in de trein naar het westen...'
  }
},

/* ---------- DAG 4 · 8 juli · Salisbury ---------- */
{
  day:4, date:'8 juli', location:'Salisbury', place:'de oude stad',
  teaser:'"Een stad met een hele hoge kerk. En één natte hond."',
  clue:'Een omgevallen emmer water',
  story:[
    [
      "Wij zijn nu ook in Salisbury. Wat een mooie oude stad!",
      "Hier staat een beroemde kerk. De *kathedraal*. De toren is de hoogste van heel Engeland. Je nek doet pijn als je naar de top kijkt.",
      "En Paco? Die was hier al geweest. Hoe we dat weten?",
      "Bij de bakker lag een omgevallen emmer water. De bakker was boos én moest lachen. Een witte hond had uit de emmer gedronken. Daarna rende ze weg met een *scone* in haar bek. Dat is een Engels broodje.",
      "Een meisje op een fiets zag alles. Ze vertelde precies wat Paco deed. Maar ze vertelde het door elkaar!",
      "Kun jij het verhaal in de goede volgorde zetten? Dan weten we waar Paco nu is."
    ]
  ],
  words:{
    kathedraal:"Een hele grote en belangrijke kerk.",
    scone:"Een Engels broodje. Je eet het met jam en dikke room."
  },
  puzzle:{
    ui:'order', kind:'VOLGORDE',
    title:'Wat deed Paco eerst?',
    intro:'Zet de stappen van Paco in de goede volgorde. Tik ze aan van eerst naar laatst. Lees het verhaal nog eens als je het niet meer weet.',
    hint:'Eerst drinken, dan eten, dan rennen.',
    items:[
      'Paco dronk water uit de emmer',
      'De emmer viel om',
      'Ze pakte een scone bij de bakker',
      'Ze rende weg, het veld in'
    ],
    correct:[1,0,2,3],
    reveal:'Het veld in! En weet je wat daar staat? Hele grote, oude stenen...'
  }
},

/* ---------- DAG 5 · 9 juli · Stonehenge ---------- */
{
  day:5, date:'9 juli', location:'Stonehenge', place:'de reuzenstenen',
  teaser:'"Stenen van 4000 jaar oud. En vers ijs op de grond."',
  clue:'Een omgevallen ijsje (aardbei)',
  story:[
    [
      "Vandaag stonden we bij Stonehenge. Dat is een kring van reuzegrote stenen, midden in een veld.",
      "De stenen staan er al meer dan *vierduizend* jaar. Niemand weet precies waarom. Misschien was het een kalender. Misschien een tempel. Het is een raadsel.",
      "Sommige stenen zijn zwaarder dan zes olifanten. En toch heeft iemand ze hierheen gesleept. Zonder vrachtwagen!",
      "Maar nu het echte nieuws. Bij het ijskraampje lag een ijsje op de grond. Aardbei. En er zaten hondenharen op het wafeltje.",
      "De ijsman zei: een witte hond sprong omhoog en ving het ijsje! Ze at alles op. Bijna alles dan. En toen rende ze naar de weg naar Bristol.",
      "Paco houdt dus van aardbeienijs. Dat is goed om te weten. Proef jij onderweg ook ijsjes? Schrijf ze op in de app. Dan weten we welk ijsje Paco het lekkerst zou vinden!"
    ]
  ],
  words:{
    vierduizend:"4000. Zo lang geleden bestonden er nog geen auto's, boeken of fietsen."
  },
  puzzle:{
    ui:'slide', kind:'SCHUIFPUZZEL', image:'stonehenge',
    title:'Schuif Stonehenge in elkaar',
    intro:'De foto van Stonehenge is door elkaar geschoven. Schuif de stukjes op de goede plek. Tik op een stukje naast het lege vak om te schuiven.',
    hint:'Maak eerst de bovenste rij af. Kijk goed: de zon is geel en zit rechtsboven.',
    reveal:'Daar staat Paco, tussen de reuzenstenen! Op naar Bristol.'
  }
},

/* ---------- DAG 6 · 10 juli · Bristol ---------- */
{
  day:6, date:'10 juli', location:'Bristol', place:'de haven',
  teaser:'"Een stad met boten, bruggen en een blaffende verstekeling."',
  clue:'Blaffen op een oud schip',
  story:[
    [
      "Bristol! Deze stad ligt aan het water. Overal zijn boten en bruggen.",
      "In de haven ligt een beroemd oud schip: de SS Great Britain. Meer dan honderd jaar geleden was dit het grootste schip van de wereld. Het voer helemaal naar Australië. Dat duurde twee maanden!",
      "En raad eens. Vanmorgen hoorde de kapitein geblaf op het schip. Een witte hond rende over het *dek*. Ze was een *verstekeling*!",
      "Paco dacht vast: dit schip gaat varen. Maar het schip is nu een museum. Het vaart nooit meer.",
      "Ze sprong van boord en zwom naar de kant. Een natte witte hond rende de stad in. Richting de kleurige huisjes op de heuvel.",
      "Wist je dat honden goed kunnen zwemmen? Paco is er dol op. Na het zwemmen schudt ze zich altijd uit. Iedereen die dan te dichtbij staat, wordt nat."
    ]
  ],
  words:{
    dek:"De vloer van een schip, waar je buiten kunt lopen.",
    verstekeling:"Iemand die stiekem meereist op een schip, zonder kaartje."
  },
  puzzle:{
    ui:'pairs', kind:'VERBANDEN',
    title:'Welk woord hoort bij welk woord?',
    intro:'Alles hier hoort bij de haven. Maak de goede paren.',
    hint:'Een verstekeling heeft geen kaartje.',
    pairs:[
      ['Verstekeling','Reist stiekem mee'],
      ['Dek','Vloer van het schip'],
      ['Kapitein','Baas van het schip'],
      ['Museum','Hier kijk je naar oude dingen']
    ],
    reveal:'Goed gedaan! Morgen zoeken we tussen de kleurige huisjes.'
  }
},

/* ---------- DAG 7 · 11 juli · Bristol ---------- */
{
  day:7, date:'11 juli', location:'Bristol', place:'de straat van de kunst',
  teaser:'"Iemand heeft Paco geschilderd. Op een muur!"',
  clue:'Een muurschildering met een witte hond',
  story:[
    [
      "Bristol is de stad van *straatkunst*. Dat zijn schilderingen op muren, soms zo groot als een heel huis.",
      "De beroemdste kunstenaar hier heet Banksy. Niemand weet wie hij is. Hij schildert 's nachts en verdwijnt dan weer. Net een spook met een kwast.",
      "Vandaag zagen we iets geks. Op een muur stond een verse schildering: een witte, pluizige hond die achter een raaf aan rent.",
      "Dat is Paco! Iemand heeft haar gezien en meteen geschilderd.",
      "Een schilder op een trapje wees naar het noorden. De hond rende die kant op, zei hij. Naar het grote groene veld, waar morgen de *luchtballonnen* opstijgen.",
      "Luchtballonnen? Oh nee. Als Paco in een mand springt, vliegt ze straks nog weg ook..."
    ]
  ],
  words:{
    straatkunst:"Kunst op muren en straten, gemaakt met verf en spuitbussen.",
    luchtballonnen:"Grote ballonnen met een mand eronder. Ze zweven door de lucht met hete lucht erin."
  },
  puzzle:{
    ui:'mc', kind:'WELKE IS ANDERS',
    title:'Welke hond is Paco?',
    intro:'Op de muur staan vier honden. Paco is wit, heeft een krulstaart en spitse oren. Welke is zij?',
    hint:'Lees goed: wit, krulstaart, spitse oren. Eén hond heeft alle drie.',
    opts:[
      { svg:`<svg viewBox="0 0 120 90"><rect width="120" height="90" rx="8" fill="#262244"/><ellipse cx="60" cy="60" rx="26" ry="17" fill="#8A6B4F"/><circle cx="82" cy="46" r="13" fill="#8A6B4F"/><path d="M74 36 l4 -10 6 9z" fill="#6B4F37"/><path d="M88 36 l4 -10 6 9z" fill="#6B4F37"/><path d="M34 58 q-10 4 -6 14" stroke="#8A6B4F" stroke-width="6" fill="none"/></svg>`, label:'Hond A' },
      { svg:`<svg viewBox="0 0 120 90"><rect width="120" height="90" rx="8" fill="#262244"/><ellipse cx="60" cy="60" rx="26" ry="17" fill="#F5F1FA"/><circle cx="82" cy="46" r="13" fill="#F5F1FA"/><path d="M74 36 l4 -10 6 9z" fill="#E3DCF0"/><path d="M88 36 l4 -10 6 9z" fill="#E3DCF0"/><path d="M36 54 q-12 -6 -4 -16" stroke="#F5F1FA" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`, label:'Hond B' },
      { svg:`<svg viewBox="0 0 120 90"><rect width="120" height="90" rx="8" fill="#262244"/><ellipse cx="60" cy="60" rx="26" ry="17" fill="#F5F1FA"/><circle cx="82" cy="46" r="13" fill="#F5F1FA"/><ellipse cx="76" cy="38" rx="4" ry="9" fill="#E3DCF0"/><ellipse cx="90" cy="38" rx="4" ry="9" fill="#E3DCF0"/><path d="M34 58 q-10 4 -6 14" stroke="#F5F1FA" stroke-width="6" fill="none"/></svg>`, label:'Hond C' },
      { svg:`<svg viewBox="0 0 120 90"><rect width="120" height="90" rx="8" fill="#262244"/><ellipse cx="60" cy="60" rx="26" ry="17" fill="#3B3B3B"/><circle cx="82" cy="46" r="13" fill="#3B3B3B"/><path d="M74 36 l4 -10 6 9z" fill="#2A2A2A"/><path d="M88 36 l4 -10 6 9z" fill="#2A2A2A"/><path d="M36 54 q-12 -6 -4 -16" stroke="#3B3B3B" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`, label:'Hond D' }
    ],
    a:1,
    reveal:'Ja! Wit, krulstaart én spitse oren. Dat is onze Paco.'
  }
},

/* ---------- DAG 8 · 12 juli · Bristol ---------- */
{
  day:8, date:'12 juli', location:'Bristol', place:'het ballonnenveld',
  teaser:'"Honderd ballonnen in de lucht. En Paco ertussen?!"',
  clue:'Pootafdrukken bij een ballonmand',
  story:[
    [
      "Vanmorgen heel vroeg stegen de luchtballonnen op. Honderd ballonnen tegelijk! De lucht zat vol met stippen in alle kleuren.",
      "Bristol is beroemd om zijn ballonnen. Elk jaar in augustus is hier het grootste ballonnenfeest van Europa. Wij waren er net op tijd bij.",
      "Wij keken omhoog. Maar we moesten naar beneden kijken!",
      "Bij een lege ballonmand stonden verse pootafdrukken. En in de mand lag... een half broodje worst. Alweer!",
      "De ballonvaarder lachte. Die witte hond sprong in mijn mand, zei hij. Maar toen de *brander* aanging, schrok ze. Ze sprong eruit en rende naar het oosten.",
      "Gelukkig maar. Een vliegende Paco, dat was ons te veel geweest. Zoek jij haar spoor op het veld?"
    ]
  ],
  words:{
    brander:"De grote vlam die de lucht in de ballon heet maakt. Zo stijgt de ballon op."
  },
  puzzle:{
    ui:'seekfind', kind:'ZOEK & VIND', scene:'balloons',
    title:'Zoek het spoor op het ballonnenveld',
    intro:'Paco rende tussen de manden door. Vind haar 5 pootafdrukken.',
    hint:'Eén afdruk staat vlak bij de witte boot, onderaan.',
    reveal:'Het spoor loopt naar het oosten. Daar ligt het station... en de bergen!'
  }
},

/* ---------- DAG 9 · 13 juli · trein naar Lake District (lange treindag) ---------- */
{
  day:9, date:'13 juli', location:'Naar de bergen', place:'de lange trein naar het noorden', train:true,
  teaser:'"Uren in de trein. Paco zit twee wagons verderop. Denken we."',
  clue:'Een conducteur met hondenharen op zijn jas',
  story:[
    [
      "Vandaag is een reisdag. Een lange! We zitten uren in de trein naar het noorden. Naar het Lake District. Dat betekent: het land van de meren.",
      "En nu moet je goed lezen. Want dit is echt gebeurd.",
      "De *conducteur* kwam langs. Op zijn jas zaten witte haren. Hondenharen. Wij vroegen: heeft u een hond gezien?"
    ],
    [
      "Hij zei: ja! Een witte pluizige hond stapte in Bristol in. Ze lag heel stil onder een stoel. Pas bij de kaartjescontrole zag ik haar.",
      "Ze had geen kaartje, zei hij streng. Maar toen keek ze mij aan met van die lieve oogjes. En toen heb ik haar maar een plekje gegeven bij het raam.",
      "Paco zit dus in een trein! Misschien wel in ónze trein, twee wagons verderop. We durven bijna niet te kijken. Als ze ons ziet, rent ze misschien weer weg."
    ],
    [
      "We hebben een plan. Bij het meer van Windermere stappen we heel zachtjes uit. En dan vangen we haar bij het water.",
      "Windermere is het grootste meer van Engeland. Er varen bootjes, en eromheen liggen groene bergen met schapen. Heel veel schapen. Meer schapen dan mensen!",
      "Duurt de reis jou ook zo lang? Speel dan de treinbingo hieronder. En kijk goed uit het raam. Misschien zie jij Paco wel op een station staan."
    ]
  ],
  words:{
    conducteur:"De baas in de trein. Hij kijkt of iedereen een kaartje heeft."
  },
  puzzle:{
    ui:'order', kind:'VOLGORDE',
    title:'Het verhaal van de conducteur',
    intro:'Wat gebeurde er in de trein? Zet het verhaal in de goede volgorde.',
    hint:'Eerst stapte ze in. Wat deed ze daarna, vóór de controle?',
    items:[
      'Paco stapte in Bristol in de trein',
      'Ze verstopte zich onder een stoel',
      'De conducteur zag haar bij de controle',
      'Ze kreeg een plekje bij het raam'
    ],
    correct:[0,1,2,3],
    reveal:'Precies zo ging het. Volgende halte: het grote meer!'
  },
  bingo:['🐑 Schaap','🚇 Tunnel','🌊 Rivier','🚜 Tractor','🏰 Kasteel','🐄 Koe','🌉 Brug','⛰️ Berg','🐴 Paard'],
  bonus:{
    q:"Ik rijd op ijzeren strepen. Ik heb wagons en een kop. Soms ga ik onder de grond. Wat ben ik?",
    opts:['Een bus','Een trein','Een fiets'], a:1
  }
},

/* ---------- DAG 10 · 14 juli · Windermere ---------- */
{
  day:10, date:'14 juli', location:'Lake District', place:'het meer van Windermere',
  teaser:'"Ons plan is mislukt. Maar wat een plek is dit!"',
  clue:'Een spoor van natte poten op de steiger',
  story:[
    [
      "Ons plan is mislukt. Natuurlijk.",
      "Op het station van Windermere sprong Paco uit de trein. Recht langs onze benen! Voor we iets konden doen, was ze al weg. Richting het meer.",
      "Op de *steiger* vonden we natte pootafdrukken. Ze heeft gezwommen. In het grootste meer van Engeland. Dat is zo groot dat je de overkant bijna niet ziet.",
      "Een visser zag haar aan de overkant uit het water klimmen. Ze schudde zich uit en rende de heuvel op, zei hij. Recht tussen de schapen door.",
      "De schapen hier zijn trouwens bijzonder. Het zijn Herdwick-schapen. De lammetjes zijn zwart. Als ze groot zijn, worden ze grijs. Alsof ze een oma-jas aantrekken.",
      "Wij blijven hier een paar dagen. In een huisje aan het meer. Ergens op die berg loopt Paco. We gaan haar vinden. Maar eerst... moet deze foto van het meer weer heel. Hij is in stukjes geschoven!"
    ]
  ],
  words:{
    steiger:"Een houten pad over het water. Bootjes leggen er aan."
  },
  puzzle:{
    ui:'slide', kind:'SCHUIFPUZZEL', image:'lake',
    title:'Schuif het meer in elkaar',
    intro:'Schuif de stukjes tot je het meer, de bergen en het bootje ziet.',
    hint:'De bergtoppen met sneeuw horen bovenaan.',
    reveal:'Kijk, daar zwemt Paco! Naar de overkant van het meer.'
  }
},

/* ---------- DAG 11 · 15 juli · Lake District ---------- */
{
  day:11, date:'15 juli', location:'Lake District', place:'de bergen',
  teaser:'"Een boer zag Paco. Zijn hond bracht haar bijna thuis..."',
  clue:'Een blij zwaaiende herdershond',
  story:[
    [
      "Vandaag klommen we de berg op. Wat is het hier mooi! Groene heuvels, stenen muurtjes, en overal schapen.",
      "Halverwege staat een boerderij. De boer daar heeft een *herdershond*. Dat is een hond die schapen bij elkaar drijft. Hij is er heel goed in.",
      "De boer vertelde: vannacht sliep er een witte hond in mijn schuur. Mijn herdershond vond haar. Hij dreef haar naar de stal, net of ze een schaap was!",
      "Maar vanmorgen was ze alweer weg. Door een gat in het hek. De herdershond keek er nog steeds beteuterd naar.",
      "De boer wees ons drie *paden*. Eén pad gaat over de top. Eén pad gaat om de berg heen, langs het water. En één pad loopt terug naar het dorp.",
      "Bij het pad langs het water vonden we hondenharen op een hekje. Kijk goed op de kaart. Welk pad moeten wij nemen?"
    ]
  ],
  words:{
    herdershond:"Een hond die schapen bij elkaar drijft voor de boer.",
    paden:"Smalle weggetjes waar je kunt lopen."
  },
  puzzle:{
    ui:'mc', kind:'RUIMTELIJK',
    title:'Welk pad langs het water?',
    intro:'R is de boerderij (bolletje linksboven). Het blauwe vak is het meer. Welk pad gaat om de berg heen, langs het water?',
    hint:'Het goede pad blijft laag en raakt bijna het blauwe vak.',
    opts:[
      { svg:mapOpt('M18 26 C60 6 90 20 104 56','<path d="M40 50 L60 30 L80 50z" fill="#3A3560"/>'), label:'Pad A · over de top' },
      { svg:mapOpt('M18 26 C10 60 50 86 100 76','<path d="M40 50 L60 30 L80 50z" fill="#3A3560"/>'), label:'Pad B · langs het water' },
      { svg:mapOpt('M18 26 C40 40 30 60 12 70','<path d="M40 50 L60 30 L80 50z" fill="#3A3560"/>'), label:'Pad C · terug naar het dorp' }
    ],
    a:1,
    reveal:'Laag langs het meer. Daar rende ze heen. Morgen verder!'
  }
},

/* ---------- DAG 12 · 16 juli · Lake District ---------- */
{
  day:12, date:'16 juli', location:'Lake District', place:'het land van Beatrix Potter',
  teaser:'"Paco heeft een nieuwe vriend. Een heel klein varkentje."',
  clue:'Twee soorten sporen in de modder',
  story:[
    [
      "Vandaag hoorden we het gekste verhaal tot nu toe.",
      "We kwamen langs een oude boerderij. Vroeger woonde hier een beroemde schrijfster: Beatrix Potter. Ze schreef boekjes over Pieter Konijn. Die boekjes zijn al meer dan honderd jaar oud, en kinderen lezen ze nog steeds.",
      "Beatrix Potter hield van dieren. Ze had konijnen, egels, eenden en varkens. Haar boerderij is nu een museum.",
      "En bij dat museum, in de modder, vonden we sporen. Twee soorten! Grote poten én kleine hoefjes.",
      "De vrouw van het museum zei: die witte hond speelde de hele ochtend met ons *minivarkentje*. Ze renden rondjes om de vijver. Daarna vielen ze samen in slaap onder de appelboom.",
      "Paco heeft dus een vriendje. Maar toen wij aankwamen, was ze alweer weg. Het varkentje keek heel sip. Wij ook."
    ]
  ],
  words:{
    minivarkentje:"Een varkentje dat klein blijft, ook als het groot is."
  },
  puzzle:{
    ui:'pairs', kind:'VERBANDEN',
    title:'Dieren en hun sporen',
    intro:'Welk spoor hoort bij welk dier? Maak de paren.',
    hint:'Een vogel heeft dunne tenen, een hond heeft kussentjes.',
    pairs:[
      ['Hond','Vier tenen met kussentjes'],
      ['Varkentje','Twee hoefjes'],
      ['Eend','Dunne tenen met zwemvlies'],
      ['Konijn','Twee lange, twee korte afdrukken']
    ],
    reveal:'Jij zou een goede speurder zijn! Het spoor wijst naar het noorden. Naar Schotland!'
  }
},

/* ---------- DAG 13 · 17 juli · trein naar Glasgow (treindag) ---------- */
{
  day:13, date:'17 juli', location:'Naar Glasgow', place:'de trein naar Schotland', train:true,
  teaser:'"We rijden Schotland binnen! En Paco? Die lift mee met..."',
  clue:'Een foto van een vrachtwagen met een witte kop erin',
  story:[
    [
      "Vandaag steken we de *grens* over. Van Engeland naar Schotland! Het is één land (het heet samen: Groot-Brittannië), maar Schotland voelt anders. Eigen vlag, eigen woorden, en heel veel bergen.",
      "De vlag van Schotland is blauw met een wit kruis. Zie je hem hangen? Dan ben je er echt."
    ],
    [
      "Maar nu Paco. Een vrouw op het station liet ons een foto zien. Op de foto: een vrachtwagen vol hooi. En boven op het hooi... een witte pluizige kop met een blije tong.",
      "Paco lift naar Glasgow! Op een hooiwagen!",
      "De foto is genomen bij de brug over de rivier. Maar vanaf welke kant? Dat moet jij uitzoeken. Dan weten we welke weg de vrachtwagen nam."
    ],
    [
      "Glasgow is de grootste stad van Schotland. Er is daar veel kunst en muziek. En op de muren zijn reuzegrote schilderingen. Net als in Bristol!",
      "Zit jij ook in de trein? Kijk uit het raam. Zie je een hooiwagen? Speel de bingo en doe het bonusraadsel. De reis duurt nog wel even."
    ]
  ],
  words:{
    grens:"De lijn waar het ene land stopt en het andere begint."
  },
  puzzle:{
    ui:'mc', kind:'RUIMTELIJK',
    title:'Vanaf welke kant is de foto?',
    intro:'Op de foto staat de brug. De toren staat LINKS van de brug en de boom RECHTS. Vanaf welke plek (A, B of C) is de foto gemaakt?',
    hint:'Ga in gedachten op elk bolletje staan. Waar zie je de toren links?',
    opts:[
      { svg:`<svg viewBox="0 0 120 90"><rect width="120" height="90" rx="8" fill="#262244"/><rect x="20" y="34" width="80" height="8" fill="#8A84B8"/><rect x="30" y="14" width="10" height="20" fill="#5A5488"/><circle cx="86" cy="24" r="9" fill="#2FB873"/><rect x="84" y="30" width="4" height="10" fill="#5B4632"/><circle cx="60" cy="70" r="8" fill="#FF6FC6"/><text x="60" y="74" font-size="9" fill="#fff" text-anchor="middle">A</text></svg>`, label:'Plek A' },
      { svg:`<svg viewBox="0 0 120 90"><rect width="120" height="90" rx="8" fill="#262244"/><rect x="20" y="46" width="80" height="8" fill="#8A84B8"/><rect x="78" y="26" width="10" height="20" fill="#5A5488"/><circle cx="34" cy="36" r="9" fill="#2FB873"/><rect x="32" y="42" width="4" height="10" fill="#5B4632"/><circle cx="60" cy="16" r="8" fill="#FF6FC6"/><text x="60" y="20" font-size="9" fill="#fff" text-anchor="middle">B</text></svg>`, label:'Plek B' },
      { svg:`<svg viewBox="0 0 120 90"><rect width="120" height="90" rx="8" fill="#262244"/><rect x="34" y="20" width="8" height="56" fill="#8A84B8"/><rect x="52" y="30" width="10" height="20" fill="#5A5488"/><circle cx="20" cy="60" r="9" fill="#2FB873"/><circle cx="100" cy="46" r="8" fill="#FF6FC6"/><text x="100" y="50" font-size="9" fill="#fff" text-anchor="middle">C</text></svg>`, label:'Plek C' }
    ],
    a:0,
    reveal:'Vanaf plek A zie je de toren links en de boom rechts. De hooiwagen rijdt naar het centrum!'
  },
  bingo:['🏴 Vlag','🐑 Schaap','⛰️ Berg','🌊 Meer','🚜 Tractor','🌾 Hooi','🐄 Koe','🌉 Brug','🏰 Kasteel'],
  bonus:{
    q:"Ik ben blauw met een wit kruis. Ik wapper in de wind. Je ziet mij overal in Schotland. Wat ben ik?",
    opts:['Een handdoek','De Schotse vlag','Een tent'], a:1
  }
},

/* ---------- DAG 14 · 18 juli · Glasgow ---------- */
{
  day:14, date:'18 juli', location:'Glasgow', place:'de straten vol kunst',
  teaser:'"Paco is beroemd. Ze staat in de krant van Glasgow!"',
  clue:'Een krant met een bekende witte hond',
  story:[
    [
      "Paco is beroemd! Ze staat in de krant van Glasgow.",
      "Op de foto rent ze door het park, met een *doedelzak*-speler erachter. Onder de foto staat: WIE IS DEZE HOND? Ze at de lunch op van de muzikant en luisterde daarna heel netjes naar zijn muziek.",
      "Een doedelzak is het beroemdste instrument van Schotland. Het klinkt heel bijzonder. Een beetje als een koe die zingt. Maar dan mooier. Een beetje.",
      "We zochten de hele dag in de stad. Glasgow staat vol met reuzegrote muurschilderingen. Op één muur is een meisje geschilderd met een vergrootglas. Zo groot als het hele gebouw!",
      "Bij die muur zagen mensen een witte hond. Ze zat er een tijdje heel stil, alsof ze naar de kunst keek.",
      "Zoek jij haar sporen in de straat van de schilderingen?"
    ]
  ],
  words:{
    doedelzak:"Een Schots muziekinstrument. Je blaast in een zak met pijpen."
  },
  puzzle:{
    ui:'seekfind', kind:'ZOEK & VIND', scene:'glasgow',
    title:'Sporen in de straat van kunst',
    intro:'Paco liep langs de muurschilderingen. Vind haar 5 pootafdrukken.',
    hint:'Er staat er één vlak bij de roze brievenbus.',
    reveal:'Het spoor loopt naar het station. Ze is alweer verder. Naar het noorden, de bergen in!'
  }
},

/* ---------- DAG 15 · 19 juli · trein naar Inverness (treindag) ---------- */
{
  day:15, date:'19 juli', location:'De Hooglanden', place:'de trein naar Inverness', train:true,
  teaser:'"Bergen, herten en harige koeien. Dit is de mooiste treinrit ooit."',
  clue:'Een harige koe die de verkeerde kant op kijkt',
  story:[
    [
      "Dit is de mooiste treinrit van de hele reis. We rijden door de *Hooglanden*: hoge bergen, paarse heide en bijna geen huizen.",
      "Kijk goed uit het raam. Misschien zie je een hert. Of een Hooglander: dat is een koe met lang rood haar en een enorme pony voor haar ogen. Hoe die koeien iets kunnen zien, is een raadsel."
    ],
    [
      "Op een klein station stopte de trein even. En daar hoorden we een verhaal van de machinist.",
      "Bij het vorige station rende een witte hond over het *perron*. Ze sprong in de bagagewagen van de trein vóór ons!",
      "Die trein gaat naar Inverness. Dat is de stad bij het beroemde meer: Loch Ness. Loch is het Schotse woord voor meer.",
      "En in dat meer woont... nou ja, dat zeggen sommige mensen... een monster. Nessie heet ze. Al honderd jaar zoeken mensen naar haar. Er zijn wazige foto's, maar niemand weet het zeker."
    ],
    [
      "Een hond die een monster gaat zoeken. Dat kan alleen Paco zijn.",
      "Zet jij het verhaal van vandaag in de goede volgorde? En vergeet de bingo niet. Deze rit duurt lang, maar het uitzicht is een cadeautje."
    ]
  ],
  words:{
    Hooglanden:"Het wilde noorden van Schotland, met bergen en heide. In het Engels: Highlands.",
    perron:"De plek op het station waar je op de trein wacht."
  },
  puzzle:{
    ui:'order', kind:'VOLGORDE',
    title:'De reis van Paco naar het noorden',
    intro:'Zet de gebeurtenissen in de goede volgorde.',
    hint:'Ze rende eerst, sprong toen, en het verhaal eindigt bij het meer.',
    items:[
      'Paco rende over het perron',
      'Ze sprong in de bagagewagen',
      'De trein reed naar Inverness',
      'Bij Inverness ligt het meer van het monster'
    ],
    correct:[0,1,2,3],
    reveal:'Op naar Loch Ness. Wie vinden we eerst: Paco of het monster?'
  },
  bingo:['🦌 Hert','🐄 Harige koe','⛰️ Berg','💜 Paarse heide','🌊 Meer','🏚️ Oud huisje','🐑 Schaap','🌉 Brug','🦅 Roofvogel'],
  bonus:{
    q:"Ik ben een koe. Maar mijn haar is lang en rood. Mijn pony hangt voor mijn ogen. Waar woon ik?",
    opts:['In de Hooglanden','In een flat','Op het strand'], a:0
  }
},

/* ---------- DAG 16 · 20 juli · Loch Ness ---------- */
{
  day:16, date:'20 juli', location:'Loch Ness', place:'het meer van het monster',
  teaser:'"Er is iets gezien in het meer. Iets WITS."',
  clue:'Een wit hoofdje boven het water',
  story:[
    [
      "Vandaag stonden we aan Loch Ness. Het meer is reuzendiep: op sommige plekken wel 230 meter! Het water is er donker als thee. Perfect om je in te verstoppen. Als je een monster bent.",
      "Overal staan mensen met verrekijkers. Ze hopen allemaal Nessie te zien, het monster van het meer.",
      "En toen riep iemand: DAAR! IETS WITS IN HET WATER!",
      "Iedereen keek. Camera's klikten. Was het het monster? Nee. Het was een witte, pluizige kop met een blije tong. PACO. Zwemmend in Loch Ness, tussen de verrekijkers en de camera's door.",
      "Ze klom op de kant, schudde zich uit (drie mensen werden nat) en rende naar de *ruïne* van het kasteel aan het meer. Urquhart Castle heet dat. Het is al honderden jaren kapot, maar het is nog steeds prachtig.",
      "Morgen gaan we daar zoeken. Eerst deze foto in elkaar schuiven. Er staat iets geks op..."
    ]
  ],
  words:{
    ruïne:"Een gebouw dat kapot is van ouderdom. Vaak heel oud en een beetje spannend."
  },
  puzzle:{
    ui:'slide', kind:'SCHUIFPUZZEL', image:'lochness',
    title:'Wat zwemt daar in Loch Ness?',
    intro:'Schuif de foto in elkaar. Dan zie je wat er in het meer zwemt.',
    hint:'De groene bochten horen bij elkaar, in het midden.',
    reveal:'Zie je dat?! Naast Paco... zijn dat nou bulten in het water? Zou het echt...?'
  }
},

/* ---------- DAG 17 · 21 juli · trein naar Edinburgh (treindag) ---------- */
{
  day:17, date:'21 juli', location:'Naar Edinburgh', place:'de trein naar de hoofdstad', train:true,
  teaser:'"Paco heeft een briefje achtergelaten. Nou ja... een kauwspoor."',
  clue:'Een aangevreten treinkaartje naar Edinburgh',
  story:[
    [
      "Bij het kasteel aan Loch Ness vonden we vanmorgen iets bijzonders. Een treinkaartje. Aangevreten, natuurlijk. Er stond nog net op: EDINBURGH.",
      "Paco gaat naar Edinburgh! Dat is de *hoofdstad* van Schotland. En wij? Wij zitten alweer in de trein. Achter haar aan."
    ],
    [
      "Edinburgh is een stad als een sprookjesboek. Boven op een grote rots staat een kasteel. Daaronder loopt een lange oude straat: de Royal Mile. En elk jaar in augustus is er het grootste theaterfeest van de wereld.",
      "Er is zelfs een beroemd hondje in Edinburgh: Bobby. Die bleef veertien jaar lang bij het graf van zijn baasje. Er staat nu een standbeeld van hem. Mensen aaien zijn neus voor geluk. De neus glimt helemaal.",
      "Wij denken: Paco gaat naar dat standbeeld. Honden ruiken zulke dingen. Denken wij. Nou ja, we hopen het.",
      "Nog één stad. Nog drie dagen vakantie. We gaan haar vangen. Doe je mee met de laatste puzzels?"
    ]
  ],
  words:{
    hoofdstad:"De belangrijkste stad van een land. Daar wordt het land bestuurd."
  },
  puzzle:{
    ui:'pairs', kind:'VERBANDEN',
    title:'Wat weet jij al van Schotland?',
    intro:'Jij bent nu bijna een echte Schotland-kenner. Maak de paren!',
    hint:'Loch is het Schotse woord voor meer.',
    pairs:[
      ['Loch','Meer'],
      ['Nessie','Monster van het meer'],
      ['Doedelzak','Schotse muziek'],
      ['Edinburgh','Hoofdstad van Schotland']
    ],
    reveal:'Knap! Morgen: de stad van het kasteel op de rots.'
  },
  bingo:['🏰 Kasteel','🐑 Schaap','🌊 Zee','🌉 Brug','⛰️ Berg','🚉 Station','🐄 Koe','⛪ Kerk','🎡 Reuzenrad'],
  bonus:{
    q:"Ik ben een hondje van steen. Mijn neus glimt, want iedereen aait hem. In welke stad sta ik?",
    opts:['Londen','Glasgow','Edinburgh'], a:2
  }
},

/* ---------- DAG 18 · 22 juli · Edinburgh ---------- */
{
  day:18, date:'22 juli', location:'Edinburgh', place:'de Royal Mile',
  teaser:'"Zo dichtbij! We zagen haar staart om de hoek verdwijnen."',
  clue:'Een wapperende witte staart',
  story:[
    [
      "We zagen haar! Echt bijna!",
      "Op de Royal Mile, de oude straat naar het kasteel, verdween net een witte krulstaart om de hoek. We renden erheen. Weg. Alweer.",
      "Maar ze blijft nu in de buurt. Dat weten we zeker. Bij het standbeeld van Bobby het hondje lag een verse *snack*. Iemand had hem aan Paco gegeven. Ze at de helft op en legde de rest... bij Bobby's pootjes. Alsof ze wilde delen.",
      "De mensen op straat kennen haar al. De witte hond? zeggen ze. Die liep vanmorgen mee met de *stadsgids*. Een hele groep toeristen erachteraan, en Paco voorop. Alsof zij de gids was.",
      "Edinburgh past bij haar. Overal muziek, overal mensen, overal wat te eten.",
      "Nog twee dagen. Morgen proberen we het bij het kasteel. Maar eerst: welke van deze vier dingen hoort niet bij Edinburgh? Dan mag jij het stukje van vandaag leggen."
    ]
  ],
  words:{
    snack:"Iets lekkers voor tussendoor.",
    stadsgids:"Iemand die toeristen rondleidt en alles over de stad vertelt."
  },
  puzzle:{
    ui:'mc', kind:'WELKE HOORT ER NIET BIJ',
    title:'Wat hoort niet bij Edinburgh?',
    intro:'Drie dingen horen bij Edinburgh. Eén ding hoort ergens anders. Welke?',
    hint:'Denk aan dag 5. Waar stonden die grote stenen ook alweer?',
    opts:[
      { label:'Het kasteel op de rots' },
      { label:'Bobby het hondje' },
      { label:'Stonehenge' },
      { label:'De Royal Mile' }
    ],
    a:2,
    reveal:'Stonehenge staat in Engeland, bij Salisbury. Weet je nog? Daar at Paco het aardbeienijsje!'
  }
},

/* ---------- DAG 19 · 23 juli · Edinburgh ---------- */
{
  day:19, date:'23 juli', location:'Edinburgh', place:'het kasteel op de rots',
  teaser:'"Het kanon knalde. En toen gebeurde er iets geks."',
  clue:'Pootafdrukken op het kasteelplein',
  story:[
    [
      "Elke dag om één uur knalt bij het kasteel van Edinburgh een echt *kanon*. Boem! Zo wisten mensen vroeger precies hoe laat het was. Schepen op zee zetten er hun klok op gelijk.",
      "Wij stonden vandaag op het kasteelplein toen het kanon afging.",
      "En toen gebeurde er iets geks. Uit een hoekje van het plein schoot een witte flits. Paco! Ze schrok zich een hoedje en rende rondjes over het plein. Recht door een groep soldaten in *kilts*. Dat zijn Schotse rokken met ruitjes. Ook voor mannen. Vooral voor mannen, eigenlijk.",
      "De soldaten sprongen opzij. Een toerist liet zijn ijsje vallen (Paco nam het mee, uiteraard). En toen was ze weer weg. Maar nu weten we waar ze zich verstopt: ergens op het kasteelplein!",
      "Morgen is de laatste dag. Dan vliegen we naar huis. Het MOET morgen lukken.",
      "Zoek vandaag haar afdrukken op het plein. Dan weten we precies waar haar verstopplek is."
    ]
  ],
  words:{
    kanon:"Een groot oud schietwapen. Bij het kasteel schiet het elke dag één keer, zonder kogel.",
    kilts:"Schotse geruite rokken. Mannen dragen ze bij feesten en parades."
  },
  puzzle:{
    ui:'seekfind', kind:'ZOEK & VIND', scene:'castle',
    title:'Afdrukken op het kasteelplein',
    intro:'Paco rende rondjes over het plein. Vind haar 5 pootafdrukken. Dan vinden we haar verstopplek.',
    hint:'Begin bij de vlag en werk naar links.',
    reveal:'Alle sporen komen samen bij het poortje rechts. DAAR verstopt ze zich. Morgen vangen we haar!'
  }
},

/* ---------- DAG 20 · 24 juli · Edinburgh (laatste dag) ---------- */
{
  day:20, date:'24 juli', location:'Edinburgh', place:'de laatste dag',
  teaser:'"De laatste dag. Het grote plan. En één doos broodjes worst."',
  clue:'Eén ijsje (aardbei) en heel veel geduld',
  story:[
    [
      "De laatste dag. Vanavond vliegen we naar huis. Het was nu of nooit.",
      "We hadden een plan bedacht. Het Grote Paco Plan. Wat heeft Paco de hele reis gestolen? Precies: broodjes worst. En wat vindt ze het lekkerst? Aardbeienijs.",
      "Dus gingen we bij het poortje op het kasteelplein zitten. Met een doos broodjes worst. En één aardbeienijsje. En toen... wachtten we. Heel stil.",
      "Eén minuut. Vijf minuten. Tien minuten.",
      "En toen kwam er een wit neusje om de hoek. En nog een stukje kop. En toen heel Paco.",
      "Ze keek naar ons. Wij keken naar haar. En toen rende ze niet weg. Ze sprong boven op Rutger en likte zijn hele gezicht af. Daarna at ze drie broodjes worst en het hele ijsje op.",
      "WE HEBBEN HAAR TERUG!",
      "Weet je wat wij denken? Paco wilde gewoon ook een keer op vakantie. En eerlijk is eerlijk: ze heeft precies dezelfde reis gemaakt als jij. Door heel Engeland en Schotland.",
      "Leg het laatste stukje van de kaart. Dan is jouw speurtocht af. Bedankt voor het zoeken, speurneus. Zonder jou was het nooit gelukt!",
      "Groetjes, Thomas, Rutger... en PACO! (die net wéér een broodje steelt)"
    ]
  ],
  words:{},
  puzzle:{
    ui:'order', kind:'DE HELE REIS',
    title:'De reis van Paco',
    intro:'Jij weet alles van deze reis. Zet de plekken in de volgorde van de reis. Van het begin tot het eind!',
    hint:'Het begon bij de Tower. Toen de grote stenen, toen de ballonnen-stad...',
    items:[
      'Londen · de Tower',
      'Stonehenge · de reuzenstenen',
      'Bristol · de ballonnen',
      'Lake District · het grote meer',
      'Loch Ness · het monster',
      'Edinburgh · Paco gevangen!'
    ],
    correct:[0,1,2,3,4,5],
    reveal:'DE KAART IS AF! Paco is terecht, en jij hebt de hele reis opgelost. Je bent een super-speurneus!'
  }
}
];

/* ---------- Paco's reacties op ijsjes ---------- */
const PACO_REACTIONS = {
  high:["10?! Die had ik ook willen proeven! WOEF!","Bewaar de volgende voor mij!","Mijn tong hangt al uit mijn bek. Woef!"],
  mid:["Klinkt best lekker. Voor mensen dan.","Hmm, ik ruik het bijna door het scherm."],
  low:["Oei. Zelfs ik zou hem laten liggen. En ik eet ALLES.","Die hoef ik niet, hoor. Woef."]
};

const MEAL_TYPES = [
  { id:'ijs',     label:'🍦 IJsje' },
  { id:'ontbijt', label:'Ontbijt' },
  { id:'lunch',   label:'Lunch' },
  { id:'diner',   label:'Diner' },
  { id:'snack',   label:'Snack' }
];
