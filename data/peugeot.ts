export type Problem = {
  symptom: string;
  possibleCauses: string[];
  diagnosis: string;
  fix: string;
  urgency: "laag" | "midden" | "hoog";
};

export const peugeot = {
  specs: [
    ["Model", "Peugeot 205"],
    ["Motor", "1.1 / 1.4 / 1.6 / 1.9 (afhankelijk van uitvoering)"],
    ["Brandstof", "Benzine (check klepspeling voor lange rit!)"],
    ["Gewicht", "~800-900 kg"],
    ["Tankinhoud", "50 liter"],
    ["Verbruik", "~6-7 L/100km op lange afstand"],
    ["Actieradius", "~700-750 km per tank"],
  ] as [string, string][],

  prevention: {
    title: "Voor vertrek (ABC-check)",
    checks: [
      { label: "Olie", detail: "Niveau + kleur. Vervang vóór vertrek als > 5.000 km geleden. Neem 1L reserve mee (juiste viscositeit 10W40)." },
      { label: "Koelvloeistof", detail: "Reservoir koud controleren. Tussen MIN en MAX. Neem 1L antivries-mengsel mee." },
      { label: "Remvloeistof", detail: "Niveau controleren. Als laag: vervang vóór vertrek." },
      { label: "Stuurbekrachtiging", detail: "Als aanwezig: niveau + kleur (mag niet donkerbruin zijn)." },
      { label: "Ruitenwisservloeistof", detail: "Vol. Neem fles bij (muggen boven de poolcirkel!)." },
      { label: "Banden", detail: "Druk volgens handleiding + 0,2 bar voor bepakking. Profiel min 3mm. Check reserveband!" },
      { label: "Accu", detail: "Polen schoon, klemmen vast. Laat accu testen bij garage (ouder dan 4 jaar = vervangen)." },
      { label: "Riemen", detail: "Distributieriem check — deze MAG NIET breken onderweg. Bij twijfel: vervang vooraf." },
      { label: "V-snaar", detail: "Check op scheurtjes. Neem reserve-V-snaar mee." },
      { label: "Lampen", detail: "Alle lampen (ook kenteken) werkend. Neem reserveset mee (verplicht in NO)." },
      { label: "Remmen", detail: "Remblokken min 3mm. Test remwerking op rustige weg vóór vertrek." },
      { label: "Uitlaat", detail: "Geen roest/gaten. Beugels vast." },
    ],
  },

  toolkit: [
    "Ringsleutels 8-19 mm",
    "Dopsleutels 8-19 mm + verlenging",
    "Kruiskopschroevendraaier + platte",
    "Inbussleutels 4-10 mm",
    "Waterpomptang",
    "Combinatietang",
    "Multimeter (simpel)",
    "Krik + wielsleutel (goede, niet de OEM)",
    "Zaklamp + hoofdlamp",
    "Werkhandschoenen (2 paar)",
    "Doeken + schone vodden",
    "Tie-wraps (diverse maten)",
    "Ducttape (groot!)",
    "Isolatietape",
    "IJzerdraad",
    "WD-40",
    "Contactspray",
    "Startkabels (dik, minimaal 3m)",
    "Sleepkabel + 2 sleepogen",
    "Reservezekeringen (aanwezig in zekeringenkast)",
    "Reservelampen set (verplicht NO)",
    "Reserveslang 1m + slangklemmen",
    "Reserve-V-snaar",
    "Radiatorlekdicht (noodoplossing)",
    "Bandenreparatieset + compressor",
    "Reservekoelvloeistof 1L",
    "Reserveolie 1L (juiste type)",
    "Remolie klein flesje",
    "Bougiesleutel + reservebougies",
  ],

  problems: [
    {
      symptom: "Auto start niet, alleen klik-klik",
      possibleCauses: ["Lege accu", "Startmotor kapot", "Slechte verbinding accupolen"],
      diagnosis: "Koplampen aanzetten. Branden ze zwak? Accu. Helemaal niet? Check accupolen. Lampen helder maar geen start? Startmotor.",
      fix: "Accu: starten met kabels van andere auto (rood op plus, zwart op massa). Accupolen: schoonmaken met soda + borstel. Startmotor: tik zachtjes met hamer op startmotor terwijl iemand probeert te starten (klassieke truc 205). Werkt het? Dan moet je starter vervangen worden bij eerste gelegenheid.",
      urgency: "hoog",
    },
    {
      symptom: "Auto oververhit (temperatuurmeter in rood)",
      possibleCauses: ["Koelvloeistof te laag", "Thermostaat vast", "Koelventilator kapot", "Gebarsten koelslang"],
      diagnosis: "Direct stoppen! Motor UIT, kap open, laat afkoelen (min 20 min, niet op dop drukken als heet). Check koelvloeistofniveau en zoek lekkage onder de auto.",
      fix: "Laag niveau: vul bij met koelvloeistof of in nood gewoon water. Lekkende slang: afbinden met ducttape + tie-wraps als noodoplossing. Thermostaat vast: rij op lage snelheid, kachel vol open naar max (koelt motor!). Bij volledige oververhit: NIET doorrijden — grote kans op kop- of blokschade.",
      urgency: "hoog",
    },
    {
      symptom: "Motor slaat af bij stationair",
      possibleCauses: ["Vervuilde stationairklep", "Lucht in brandstofsysteem", "Bougie(s) defect"],
      diagnosis: "Motor start wel maar slaat bij het loslaten gas af. Luister: slaat af met sputter of abrupt?",
      fix: "Stationairklep: spray contactspray in luchtinlaat bij draaiende motor. Werkt kort? Reiniging nodig. Bougie: demonteer en kijk — zwart + nat = slechte verbranding, wit/grijs = te heet. Vervang indien mogelijk.",
      urgency: "midden",
    },
    {
      symptom: "Vreemd geluid bij remmen (gepiep of gegrom)",
      possibleCauses: ["Remblokken versleten", "Schijven verkromd", "Steentje tussen blok en schijf"],
      diagnosis: "Piep: meestal indicatie-pen versleten blokken. Gegrom: blokken op. Trillend pedaal: schijven verkromd.",
      fix: "Piepen is waarschuwing — vervang bij eerste garage (Noorwegen duur, Zweden goedkoper). Gegrom: NIET langer rijden dan nodig — remmen kunnen falen. Zoek snelste garage.",
      urgency: "hoog",
    },
    {
      symptom: "Motor loopt onregelmatig / inhoudt vermogen",
      possibleCauses: ["Vervuild brandstoffilter", "Bougie(s) defect", "Bobine kapot", "Lucht in brandstofleiding"],
      diagnosis: "Hapert bij versnellen? Bougies/bobine. Inhoudt op hoge snelheid? Filter. Start slecht koud? Bougies.",
      fix: "Bougies: los draaien, kijk naar kleur, schoonmaken met schuurpapier of vervangen. Brandstoffilter: bij verdenking — vervang bij eerstvolgende garage. Tip: tijdelijk oplossen met gas losjes geven ipv trappen.",
      urgency: "midden",
    },
    {
      symptom: "Olielampje brandt",
      possibleCauses: ["Te weinig olie", "Oliepomp zwak", "Oliedruk-sensor kapot"],
      diagnosis: "DIRECT STOPPEN. Motor uit. Check olieniveau met peilstok.",
      fix: "Laag niveau: bijvullen met juiste olie tot MAX. Olie op peil maar lampje brandt: niet doorrijden, bel ANWB. Doorrijden met laag olie = blok gaat stuk.",
      urgency: "hoog",
    },
    {
      symptom: "Accu lamp brandt tijdens rijden",
      possibleCauses: ["V-snaar gebroken", "Dynamo defect", "Slechte massa-aansluiting"],
      diagnosis: "Open kap tijdens (veilig!) stilstaan. V-snaar los/kapot? Dynamo draait niet meer.",
      fix: "V-snaar gebroken: monteer reserve. Dynamo: je kunt nog ~100 km rijden op accu alléén. Minimaal verbruikers uitzetten (radio, ruitenwisser). Zoek garage snel. Let op: accu gaat leeg, dan stopt de motor.",
      urgency: "hoog",
    },
    {
      symptom: "Stuur trekt naar één kant",
      possibleCauses: ["Zachte band", "Verschil bandenspanning", "Verkeerd uitgelijnd"],
      diagnosis: "Check alle 4 banden visueel en met meter.",
      fix: "Corrigeer bandenspanning (zie handleiding). Platte band: reserveband monteren. Verkeerd uitgelijnd: zoek garage, niet urgent maar versleten banden.",
      urgency: "midden",
    },
    {
      symptom: "Bandlek",
      possibleCauses: ["Spijker", "Gescheurde zijkant", "Lekke klepjes"],
      diagnosis: "Visueel checken — spijker zichtbaar? Zeepsop over band: waar bubbels = lek.",
      fix: "Klein gaatje in loopvlak: bandenreparatieset (plakker). Zijwand kapot: reserveband monteren (vervang originele ZSM). Noord-Noorwegen: garages ver uit elkaar, hou reserveband op spanning.",
      urgency: "midden",
    },
    {
      symptom: "Kortsluiting / rookvorming onder dashboard",
      possibleCauses: ["Doorgebrande bedrading", "Kortgesloten component"],
      diagnosis: "DIRECT STOPPEN, motor uit, accu afklemmen (minklem!). Brandgevaar.",
      fix: "Niet zelf aan beginnen. Bel hulpdienst. Accu afgeklemd + even tijd nemen voor hulp arriveert.",
      urgency: "hoog",
    },
  ] as Problem[],

  emergency: [
    { title: "ANWB Alarmcentrale", number: "+31 70 314 14 14", note: "24/7, werkt vanuit alle reislanden" },
    { title: "Pechhulp Noorwegen (Viking)", number: "+47 06 000", note: "Goed netwerk in hele NO" },
    { title: "Pechhulp Zweden (Assistancekåren)", number: "+46 771 91 10 10", note: "24/7 Zweden" },
    { title: "Algemeen noodnummer EU", number: "112", note: "Alleen bij levensbedreigend" },
  ],
};
