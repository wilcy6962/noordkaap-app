export type Place = {
  name: string;
  note?: string;
  price?: string;
  url?: string;
};

export type Day = {
  n: number;
  date: string;
  dayName: string;
  title: string;
  subtitle: string;
  km: number;
  drive: string;
  hero: string;
  image: string; // Unsplash photo URL
  imageCredit?: string;
  route: string;
  highlight: string;
  sleep: {
    camping: Place;
    hotel: Place;
  };
  food: {
    budget: Place;
    splurge: Place;
  };
  fuel: string[];
  tips: string[];
};

export const days: Day[] = [
  {
    n: 1,
    date: "vrijdag 13 juni 2026",
    dayName: "Vrijdag 13 juni",
    title: "Appelscha → Hamburg",
    subtitle: "De reis begint. Eerste grens over, eerste biertje in Sint Pauli.",
    km: 430,
    drive: "4u45",
    hero: "Vertrek!",
    image: "https://images.unsplash.com/photo-1552751753-0fc84ae7e5cc?w=1200&q=75&auto=format",
    imageCredit: "Hamburg Speicherstadt",
    route: "A28 → A1 → A7 Hamburg. Vroeg weg, vol tanken in NL.",
    highlight:
      "De eerste dag is gewoon kilometers maken. De Peugeot 205 op snelheid krijgen, de ploeg in het ritme van lange afstanden rijden. Vanavond eerste biertje op de Reeperbahn of in de Speicherstadt.",
    sleep: {
      hotel: { name: "Motel One Hamburg am Michel", price: "~€90 p.k.", note: "Prima ligging, zuinig, goede bedden", url: "https://www.motel-one.com" },
      camping: { name: "Campingplatz Buchholz", price: "~€25 pp", note: "30 min buiten Hamburg, vroeg inchecken aangeraden" },
    },
    food: {
      budget: { name: "Zum Brandanfang", note: "Duitse klassieker, schnitzel €14", price: "€10-18" },
      splurge: { name: "Fischereihafen Restaurant", note: "Aan de Elbe, lokale vis", price: "€30-60" },
    },
    fuel: ["Laatste NL tank: Shell Meppel A28", "Duitsland: Aral of Shell nabij Bremen"],
    tips: [
      "Tank vol in Nederland — Duitsland is duurder",
      "Geen vignet nodig op Duitse A-wegen",
      "LKW-Maut geldt niet voor personenauto's",
      "Hamburg Reeperbahn ligt op 10 min lopen van Motel One",
    ],
  },
  {
    n: 2,
    date: "zaterdag 14 juni 2026",
    dayName: "Zaterdag 14 juni",
    title: "Hamburg → Stockholm",
    subtitle: "De Øresundbrug-dag. Lang maar legendarisch.",
    km: 990,
    drive: "11u",
    hero: "Drie landen in één dag",
    image: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=1200&q=75&auto=format",
    imageCredit: "Stockholm Gamla Stan",
    route: "A7 → E20 Denemarken → Øresundbrug → E4 Zweden naar Stockholm.",
    highlight:
      "Een pittige dag die lang blijft plakken. Via Denemarken de Øresundbrug over (die van de serie The Bridge) en dan de lange E4 naar Stockholm. Late aankomst, kort dromen over Gamla Stan.",
    sleep: {
      hotel: { name: "Citybox Stockholm Hotel", price: "~€100", note: "Moderne capsule-kamers, zelfcheck-in" },
      camping: { name: "Bredäng Camping Stockholm", price: "~€30 pp", note: "Metro op 10 min, aan meer Mälaren" },
    },
    food: {
      budget: { name: "Max Burgers (Zweedse keten)", note: "Fastfood maar lekker, ~€12 menu", price: "€8-15" },
      splurge: { name: "Kvarnen, Södermalm", note: "Gezellige Zweedse kroeg, köttbullar €22", price: "€25-45" },
    },
    fuel: ["Circle K bij Øresundbrug is laatste DK tank", "Tanken net over grens Zweden goedkoper dan Stockholm"],
    tips: [
      "Øresundbrug tol: ~€60 per auto",
      "Wissel chauffeurs elke 2 uur — dit is het zwaarste stuk",
      "Zweden = SEK, overal pin/Apple Pay",
      "24/7 Zweedse tankstations (automatisch met kaart)",
    ],
  },
  {
    n: 3,
    date: "zondag 15 juni 2026",
    dayName: "Zondag 15 juni",
    title: "Stockholm → Luleå",
    subtitle: "De E4 noordwaarts. Bos, meren, poolcirkel.",
    km: 910,
    drive: "10u",
    hero: "Poolcirkel oversteken",
    image: "https://images.unsplash.com/photo-1520769669658-f07657f5a307?w=1200&q=75&auto=format",
    imageCredit: "Zweeds bos langs de E4",
    route: "E4 langs Zweedse oostkust. Stops: Gävle, Sundsvall, Umeå. ~900 km rechtdoor.",
    highlight:
      "Vanaf vandaag gaan jullie echt voelen hoe groot Scandinavië is. Uren bos, meren, rendieren en zelden een auto. Ergens tussen Umeå en Luleå rijden jullie de poolcirkel over — gewoon een stickertje langs de weg, maar symbolisch groot.",
    sleep: {
      hotel: { name: "Nordkalotten Hotell Luleå", price: "~€110", note: "Buiten centrum, saunacomplex inbegrepen" },
      camping: { name: "Arcus Camping Luleå", price: "~€25 pp", note: "Cabins beschikbaar, bij de snelweg" },
    },
    food: {
      budget: { name: "Tandoor Indian, Luleå", note: "Curry €14, groot porties, na lange dag", price: "€12-20" },
      splurge: { name: "Bistro North", note: "Arctische keuken, rendier €32", price: "€28-55" },
    },
    fuel: ["Gävle Circle K (halverwege)", "Örnsköldsvik Preem", "Luleå OKQ8"],
    tips: [
      "E4 is ongekend rustig, lange rechte stukken",
      "Let op elanden bij schemer (al is het bijna licht)",
      "Eetpauze in Sundsvall of Umeå",
      "Tankstations om de ~80 km",
    ],
  },
  {
    n: 4,
    date: "maandag 16 juni 2026",
    dayName: "Maandag 16 juni",
    title: "Luleå → Nordkapp",
    subtitle: "De laatste doorstoot. Finland en Noorwegen op één dag.",
    km: 950,
    drive: "11u30",
    hero: "We zijn er!",
    image: "https://images.unsplash.com/photo-1601024445121-e5b82f020549?w=1200&q=75&auto=format",
    imageCredit: "Nordkapp klif",
    route: "E4 → grens Finland → Rovaniemi → Inari → grens Noorwegen → E69 Nordkapp.",
    highlight:
      "De dag waar alles om draaide. Door Finland, langs Rovaniemi met Santa Claus Village, dan door de eindeloze Samiland naar het noordelijkste punt van Europa. Aankomst rond 19-20u, nog licht genoeg voor de middernachtzon op de klif.",
    sleep: {
      hotel: { name: "Scandic Nordkapp (Honningsvåg)", price: "~€160", note: "Enige hotel nabij, 35 km terug, duur maar comfort" },
      camping: { name: "Nordkapp Camping", price: "~€25 pp", note: "11 km van de kaap, cabins ook beschikbaar" },
    },
    food: {
      budget: { name: "Kafé Corner, Honningsvåg", note: "Warme soep + brood €12", price: "€10-18" },
      splurge: { name: "Nordkapphallen restaurant", note: "Op de klif zelf, uitzicht onbetaalbaar", price: "€35-60" },
    },
    fuel: ["Rovaniemi ABC (kruispunt)", "Inari Neste", "Olderfjord Uno-X (laatste vóór Nordkapp)"],
    tips: [
      "Nordkapphallen entree €30 pp",
      "Middernachtzon zichtbaar indien helder weer",
      "Oogmasker + oordoppen = onmisbaar",
      "Honningsvåg heeft supermarkt + bier (laatste voor km's)",
    ],
  },
  {
    n: 5,
    date: "dinsdag 17 juni 2026",
    dayName: "Dinsdag 17 juni",
    title: "Nordkapp → Alta",
    subtitle: "Rustdag. Wassen, sauna, bijkomen.",
    km: 240,
    drive: "3u",
    hero: "Bijkomen",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=75&auto=format",
    imageCredit: "Noorse fjord",
    route: "E69 terug vasteland → E6 zuidwaarts naar Alta.",
    highlight:
      "Na drie gekke dagen eindelijk tijd om te landen. Alta heeft UNESCO rotstekeningen van 7000 jaar oud, een noordlichtmuseum en vooral: een goede sauna. Tijd voor wasje, winkelen bij Rema 1000 en even niks.",
    sleep: {
      hotel: { name: "Thon Hotel Alta", price: "~€130", note: "Centraal, ontbijt inbegrepen" },
      camping: { name: "Alta River Camping", price: "~€25 pp", note: "Aan de rivier, visplek, cabines" },
    },
    food: {
      budget: { name: "Pizza Bakeren Alta", note: "Grote pizza €18", price: "€15-22" },
      splurge: { name: "Restaurant Haldde", note: "Arctische keuken, lokale vis", price: "€35-55" },
    },
    fuel: ["Olderfjord Uno-X", "Alta Circle K centrum"],
    tips: [
      "Alta Museum (UNESCO rotstekeningen) €15",
      "Noordlicht-kathedraal is gratis vanbuiten",
      "Sauna bij camping inbegrepen",
      "Vul voorraden bij Rema 1000 of Coop",
    ],
  },
  {
    n: 6,
    date: "woensdag 18 juni 2026",
    dayName: "Woensdag 18 juni",
    title: "Alta → Tromsø",
    subtitle: "Parijs van het noorden. Kabelbaan, kroegen, karakter.",
    km: 410,
    drive: "6u",
    hero: "Arctische hoofdstad",
    image: "https://images.unsplash.com/photo-1601024445121-a2d3b76f68c4?w=1200&q=75&auto=format",
    imageCredit: "Tromsø Ishavskatedralen",
    route: "E6 langs fjorden → E8 naar Tromsø.",
    highlight:
      "Mooie rit langs fjorden richting Tromsø, dé studentenstad van het noorden. Kabelbaan Fjellheisen voor uitzicht, Mack-brouwerij voor bier, Ishavskatedralen voor foto's. Eindelijk weer stedelijke sfeer en keuze in kroegen.",
    sleep: {
      hotel: { name: "Scandic Ishavshotel", price: "~€150", note: "Aan de haven, centraal" },
      camping: { name: "Tromsø Lodge & Camping", price: "~€30 pp", note: "Huisjes beschikbaar, 10 min naar centrum" },
    },
    food: {
      budget: { name: "Raketten Bar & Pølse", note: "Hotdog-bar in kleinste huisje van Tromsø", price: "€8-15" },
      splurge: { name: "Fiskekompaniet", note: "Verse zeevis direct van de kade", price: "€40-70" },
    },
    fuel: ["Storslett Circle K", "Tromsø YX 7-Eleven"],
    tips: [
      "Kabelbaan Fjellheisen €27 retour, uitzicht op 420m",
      "Mack Ølhallen = oudste brouwerij van het noorden",
      "Ishavskatedralen gratis vanbuiten, €5 binnen",
      "Polaria aquarium voor zeehonden €21",
    ],
  },
  {
    n: 7,
    date: "donderdag 19 juni 2026",
    dayName: "Donderdag 19 juni",
    title: "Tromsø → Andenes",
    subtitle: "Eiland-hoppen via Senja. Voorbereiding op walvissafari.",
    km: 330,
    drive: "6u + veer",
    hero: "Op naar de walvissen",
    image: "https://images.unsplash.com/photo-1520769669658-f07657f5a307?w=1200&q=75&auto=format",
    imageCredit: "Senja eiland",
    route: "E8 → E6 → toeristische route Senja → veer Gryllefjord-Andenes (1u40).",
    highlight:
      "Vandaag rijden jullie over Senja, een van Noorwegens mooiste nationale toeristische routes. Veerboot brengt jullie naar Vesterålen. Vanavond rustig aan — morgen om 11:00 vaart de walvissafari uit.",
    sleep: {
      hotel: { name: "Andrikken Hotel Andenes", price: "~€140", note: "Enige hotel, vlak bij haven" },
      camping: { name: "Andenes Camping", price: "~€25 pp", note: "Aan wit zandstrand, huisjes, boek hier ook safari" },
    },
    food: {
      budget: { name: "Moby Dick Café", note: "Aan haven, vissoep €14", price: "€12-20" },
      splurge: { name: "Arresten Restaurant", note: "Vroegere gevangenis, verse vis", price: "€30-55" },
    },
    fuel: ["Finnsnes Uno-X (voor veerboot)", "Andenes YX"],
    tips: [
      "Veer Gryllefjord-Andenes vooraf reserveren!",
      "Senja Tungeneset-uitkijkpunt foto-stop",
      "Andenes lighthouse bezoek is de moeite waard",
      "Whale Safari tickets vanavond al ophalen",
    ],
  },
  {
    n: 8,
    date: "vrijdag 20 juni 2026",
    dayName: "Vrijdag 20 juni",
    title: "Andenes → Reine (Lofoten)",
    subtitle: "Potvissen 's ochtends, rorbu 's avonds.",
    km: 280,
    drive: "5u + veer",
    hero: "Walvissen + Lofoten",
    image: "https://images.unsplash.com/photo-1486916856361-1d39d34b5d05?w=1200&q=75&auto=format",
    imageCredit: "Reine Lofoten",
    route: "Walvissafari 11:00 → E10 door Lofoten naar Reine. Cap over de Hadsel-brug.",
    highlight:
      "De ochtend op zee met potvissen (juni = bijna 100% kans). Middag door de Lofoten — vissersdorpen op stelten, bergen die direct uit zee oprijzen, het blauwste water. Overnacht in een authentieke rorbu (viserhut) in Reine.",
    sleep: {
      hotel: { name: "Reine Rorbuer", price: "~€220/hut", note: "Authentieke rode viserhut, 4 bedden" },
      camping: { name: "Moskenes Camping", price: "~€22 pp", note: "Dichtbij haven Moskenes, eenvoudig" },
    },
    food: {
      budget: { name: "Anita's Sjømat", note: "Sandwich met gerookte zalm €14", price: "€10-18" },
      splurge: { name: "Gammelbua Reine", note: "Verse kabeljauw Lofoten-stijl", price: "€35-65" },
    },
    fuel: ["Andenes YX (voor veerboot)", "Leknes Circle K (Lofoten)"],
    tips: [
      "Whalesafari Andenes 2-4 uur, zeeziektepillen mee",
      "Reine = iconisch fotomoment, vroeg opstaan",
      "Henningsvær voetbalveld op de rotsen als tijd",
      "Haukland strand: wit zand boven de poolcirkel",
    ],
  },
  {
    n: 9,
    date: "zaterdag 21 juni 2026",
    dayName: "Zaterdag 21 juni",
    title: "Reine → Mo i Rana",
    subtitle: "Veerboot Moskenes-Bodø, poolcirkel terug.",
    km: 500,
    drive: "7u + veer",
    hero: "Langzaam zuidwaarts",
    image: "https://images.unsplash.com/photo-1516298252880-b716e51b5c5f?w=1200&q=75&auto=format",
    imageCredit: "Svartisen gletsjer",
    route: "E10 → veer Moskenes-Bodø (3u) → E6 zuid naar Mo i Rana.",
    highlight:
      "Veerboot van Moskenes naar Bodø is episch — je vaart tussen de Lofoten-pieken door de open zee. Vanaf Bodø de E6 zuidwaarts. Mo i Rana ligt bij de Svartisen-gletsjer, indrukwekkende detour mogelijk.",
    sleep: {
      hotel: { name: "Scandic Meyergården Mo i Rana", price: "~€120", note: "Historisch, saunacomplex" },
      camping: { name: "Mo i Rana Camping", price: "~€22 pp", note: "Aan fjord, cabins beschikbaar" },
    },
    food: {
      budget: { name: "Peppes Pizza Mo i Rana", note: "Familie pizza €35 voor 4", price: "€15-25" },
      splurge: { name: "Abelone Mat & Vinhus", note: "Lokaal Helgeland menu", price: "€35-60" },
    },
    fuel: ["Bodø YX (na veerboot)", "Mo i Rana Circle K"],
    tips: [
      "Veer Moskenes-Bodø VOORAF boeken — boetes zijn hoog",
      "Svartisen gletsjer detour: +2u maar waard",
      "Poolcirkel-centrum Saltfjellet langs E6 voor foto-stop",
      "Saltstraumen (sterkste maalstroom) bij Bodø detour",
    ],
  },
  {
    n: 10,
    date: "zondag 22 juni 2026",
    dayName: "Zondag 22 juni",
    title: "Mo i Rana → Åndalsnes",
    subtitle: "Naar de bergen. Trollveggen in zicht.",
    km: 620,
    drive: "9u",
    hero: "Trollstigen nadert",
    image: "https://images.unsplash.com/photo-1601789428229-a20b5fd52d5c?w=1200&q=75&auto=format",
    imageCredit: "Åndalsnes Trollveggen",
    route: "E6 → Trondheim (lunch) → E39/E136 naar Åndalsnes.",
    highlight:
      "Lange dag, maar het einde is spectaculair. Åndalsnes ligt onder Trollveggen — met 1100m de hoogste verticale rotswand van Europa. Morgen staat de koning der bergwegen op het programma.",
    sleep: {
      hotel: { name: "Grand Hotel Bellevue Åndalsnes", price: "~€140", note: "Uitzicht op Trollveggen" },
      camping: { name: "Trollveggen Camping", price: "~€25 pp", note: "Letterlijk onder de rotswand, cabins" },
    },
    food: {
      budget: { name: "Buona Sera Åndalsnes", note: "Pizza + pasta, groepsvriendelijk", price: "€15-25" },
      splurge: { name: "Sødahl's House", note: "Verse fjord-ingrediënten", price: "€35-60" },
    },
    fuel: ["Trondheim Circle K (lunch tank)", "Molde YX"],
    tips: [
      "Trollveggen: 1100m verticaal, hoogste van Europa",
      "Alternatief: kustroute Kystriksveien (mooier maar +3u)",
      "Tanken vóór de bergen, schaars daarboven",
      "Pitstop Trondheim: Nidarosdom is gratis vanbuiten",
    ],
  },
  {
    n: 11,
    date: "maandag 23 juni 2026",
    dayName: "Maandag 23 juni",
    title: "Åndalsnes → Geiranger",
    subtitle: "Trollstigen. 11 haarspelden. De 205 kan het wel.",
    km: 110,
    drive: "3u + veer",
    hero: "Koning der bergwegen",
    image: "https://images.unsplash.com/photo-1601189585669-76cb9b3f2de8?w=1200&q=75&auto=format",
    imageCredit: "Trollstigen haarspeldbochten",
    route: "Trollstigen (11 haarspelden) → veer Linge-Eidsdal → Ørnevegen → Geiranger.",
    highlight:
      "Kort in kilometers, maar elke kilometer is goud. Trollstigen (Trollenladder) is een van de beroemdste bergwegen ter wereld. Daarna fjord oversteken, Ørnevegen afdalen naar Geirangerfjord (UNESCO). Iconische dag.",
    sleep: {
      hotel: { name: "Hotel Union Geiranger", price: "~€200", note: "Grand historisch hotel, uitzicht op fjord" },
      camping: { name: "Geiranger Camping", price: "~€30 pp", note: "Aan fjord, druk in zomer, boek vooraf" },
    },
    food: {
      budget: { name: "Brasserie Posten Geiranger", note: "Vissoep + brood €16", price: "€12-22" },
      splurge: { name: "Restaurant Julehuset", note: "5-gangen fjord-menu", price: "€50-90" },
    },
    fuel: ["Åndalsnes YX (vóór Trollstigen)", "Stranda Circle K (na veer)"],
    tips: [
      "Trollstigen uitkijkpunt bovenaan = beste foto",
      "Veer Linge-Eidsdal elke 20 min, €25 voor auto",
      "Geirangerfjord cruise 90 min ~€45",
      "Dalsnibba uitkijkpunt op 1500m, tol €25 per auto",
    ],
  },
  {
    n: 12,
    date: "dinsdag 24 juni 2026",
    dayName: "Dinsdag 24 juni",
    title: "Geiranger → Lysebotn",
    subtitle: "Gamle Strynefjellsvegen + Lærdalstunnel + 27 haarspelden.",
    km: 550,
    drive: "10u + veer",
    hero: "Epische slotdag",
    image: "https://images.unsplash.com/photo-1604537529428-15bcbeecfe4d?w=1200&q=75&auto=format",
    imageCredit: "Lysefjord",
    route: "Ørnevegen → Gamle Strynefjellsvegen → Lærdalstunnel 24,5km → naar Lysebotn via 27 haarspelden.",
    highlight:
      "Historische bergpas, wereldlangste wegtunnel (met 3 blauwe 'zonsopkomstgrotten' onderweg), en afdaling naar Lysebotn via 27 haarspeldbochten door een donkere tunnel. Brute dag voor de 205, maar onvergetelijk.",
    sleep: {
      hotel: { name: "Lysefjorden Turisthotell", price: "~€140", note: "Enige hotel, boek ruim vooraf" },
      camping: { name: "Lysebotn Turistheim", price: "~€25 pp", note: "Eenvoudig, aan het eind van de fjord" },
    },
    food: {
      budget: { name: "Lysebotn Kafé", note: "Eenvoudig, vissoep/broodjes", price: "€12-18" },
      splurge: { name: "Diner in Lysefjorden Hotell", note: "Enige optie, lokale vis", price: "€35-55" },
    },
    fuel: ["Stryn Circle K", "Lærdal YX (vóór tunnel)", "Sand YX (vóór Lysebotn)"],
    tips: [
      "Gamle Strynefjellsvegen alleen zomer open (juni ok)",
      "Lærdalstunnel 24,5 km = langste ter wereld",
      "Lysebotn-weg tolvrij sinds 2022",
      "Preikestolen optioneel via Stavanger (omweg +4u)",
    ],
  },
  {
    n: 13,
    date: "woensdag 25 juni 2026",
    dayName: "Woensdag 25 juni",
    title: "Lysebotn → Hirtshals",
    subtitle: "Lysefjord-veer + Fjordline-boot.",
    km: 260,
    drive: "4u + 3u15 veer",
    hero: "Veerboot naar Denemarken",
    image: "https://images.unsplash.com/photo-1534371917334-b8a01caf4d30?w=1200&q=75&auto=format",
    imageCredit: "Veerboot Noorse kust",
    route: "Lysebotn-veer → Forsand → Stavanger → Kristiansand → Fjordline Hirtshals.",
    highlight:
      "Ochtend het Lysefjord-veerboot, middag naar Kristiansand voor de Fjordline-catamaran. 3u15 over zee en jullie zijn in Denemarken. Laatste biertje in Hirtshals voor de slotdag morgen.",
    sleep: {
      hotel: { name: "Hotel Skaga Hirtshals", price: "~€95", note: "Aan haven, vroeg vertrek mogelijk" },
      camping: { name: "Hirtshals Camping", price: "~€22 pp", note: "Aan duinen, eenvoudig" },
    },
    food: {
      budget: { name: "Bryggens Spisehus Hirtshals", note: "Aan de haven, vis + friet €18", price: "€15-25" },
      splurge: { name: "Restaurant Den Røde Bro", note: "Deense klassiek, verse vis", price: "€30-55" },
    },
    fuel: ["Stavanger Circle K (voor Kristiansand)", "Kristiansand Shell (bij terminal)"],
    tips: [
      "Fjordline Kristiansand-Hirtshals 3u15 snel",
      "Ticket ~€220 auto + 4 pers (boek vooraf!)",
      "Alternatief DFDS Larvik-Hirtshals (langer)",
      "Diner aan boord redelijk geprijsd",
    ],
  },
  {
    n: 14,
    date: "donderdag 26 juni 2026",
    dayName: "Donderdag 26 juni",
    title: "Hirtshals → Appelscha",
    subtitle: "Laatste etappe. Naar huis, naar bed, naar bier.",
    km: 690,
    drive: "8u",
    hero: "THUIS!",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=75&auto=format",
    imageCredit: "Nederlandse polder",
    route: "E39 → A7 Hamburg → A1 → A28 Appelscha.",
    highlight:
      "Laatste lange dag. Koffers op de oprit, bier in de koelkast, verhalen voor maanden. De 205 verdient een wasbeurt en een verjaardagskaart.",
    sleep: {
      hotel: { name: "Eigen bed", price: "€0", note: "En geen camping meer ruiken" },
      camping: { name: "Eigen bed", price: "€0", note: "Echt niet vanavond" },
    },
    food: {
      budget: { name: "Appelscha friettent", note: "Gewoon thuis aankomen en genieten", price: "€8" },
      splurge: { name: "Diner bij familie/partner", note: "Verdiend", price: "€0" },
    },
    fuel: ["Hamburg Aral", "Bremen Shell (laatste DE tank)"],
    tips: [
      "Tank vol in Duitsland voor de grens",
      "Aankomst ~20u bij vroeg vertrek",
      "Auto wasbeurt = verdiend",
      "Volgende trip plannen onder het biertje",
    ],
  },
];
