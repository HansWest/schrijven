/**
 * Google Apps Script om automatisch de complete 26-delige Google Slides masterclass
 * "Oldskool BDSM: wat willen we bewaren - en wat laten we achter?"
 * (ook wel old school BDSM of historisch old school S/M genoemd)
 * aan te maken in jouw Google Drive.
 * 
 * HOE TE GEBRUIKEN:
 * 1. Ga naar https://script.google.com/
 * 2. Klik op "Nieuw project"
 * 3. Plak deze code in de editor
 * 4. Selecteer de functie "createOldskoolBDSMSlides" en klik op "Uitvoeren" (Run)
 * 5. Geef eenmalig Google-toestemming -> De complete presentatie staat direct in jouw Google Drive!
 */

function createOldskoolBDSMSlides() {
  var title = "Oldskool BDSM • Wat willen we bewaren - en wat laten we achter? (26 slides)";
  var deck = SlidesApp.create(title);
  
  // Slide 1: Titelslide
  var slide1 = deck.getSlides()[0];
  slide1.getBackground().setSolidFill("#13171F");
  
  var tBox = slide1.insertTextBox("OLDSKOOL BDSM\nWat willen we bewaren - en wat laten we achter?", 50, 45, 620, 110);
  tBox.getText().getTextStyle().setForegroundColor("#F8FAFC").setFontSize(24).setBold(true);
  
  var subBox = slide1.insertTextBox(
    "Old school BDSM / Old school S/M: Eer, respect, protocollen en verantwoordelijkheid in BDSM.\n" +
    "Begeleiding: Hans West | Kink-Aware Coach\n\n" +
    "De route van deze masterclass:\n" +
    "• De mythe van de 'Old Guard': nostalgie versus historische realiteit van old school S/M\n" +
    "• Guy Baldwin: voorbij het primitieve 'één-nul digitaal denken' (surrogaat-familie vs. binaire dogma's)\n" +
    "• De hanky code: van cruise-signaal naar moderne gespreksstarter (signaal ≠ consent)\n" +
    "• Eer en respect: de Twee O's (Overgave van de sub ontmoet Ontferming van de Dom)\n" +
    "• Verantwoordelijkheden: wat vraagt meesterschap van de Dom én de Sub?\n" +
    "• De driedeling van structuur: Contract (Grondwet) vs. Protocol (Handleiding) vs. Ritueel (Anker)\n" +
    "• Raven Kaldera & Master Spot: 'Da Rulz', het teammodel en protocollen als vlees en bot\n" +
    "• De drie versnellingen (Low, Medium, High) en het nood-protocol tegen burnout\n" +
    "• Het driekolommenmodel: behouden (goud), aanpassen (ambacht), dumpen (afval)", 
    50, 160, 620, 220
  );
  subBox.getText().getTextStyle().setForegroundColor("#94A3B8").setFontSize(11);
  
  slide1.getNotesPage().getSpeakerNotesShape().getText().setText(
    "Hans: Goedenavond allemaal. Fijn dat jullie er zijn. Als je wat langer rondloopt in de kinky wereld, hoor je het mensen regelmatig verzuchten: 'Vroeger... toen ging BDSM nog ergens over.' Vanavond gaan we die romantiek eens stevig ontrafelen. Want wat wás die traditie eigenlijk? Was het een paradijs van vlekkeloos respect? Of gebruiken we 'oldskool' soms als een chic excuus om grenzen te negeren? Laten we de mythes afpellen en kijken wat er aan puur goud overblijft."
  );

  // Helper function to add slides
  function addContentSlide(titleText, contentText, notesText) {
    var slide = deck.appendSlide(SlidesApp.PredefinedLayout.BLANK);
    slide.getBackground().setSolidFill("#0F172A");
    
    var hBox = slide.insertTextBox(titleText, 50, 35, 620, 50);
    hBox.getText().getTextStyle().setForegroundColor("#38BDF8").setFontSize(18).setBold(true);
    
    var bBox = slide.insertTextBox(contentText, 50, 90, 620, 275);
    bBox.getText().getTextStyle().setForegroundColor("#F1F5F9").setFontSize(12);
    
    slide.getNotesPage().getSpeakerNotesShape().getText().setText(notesText);
    return slide;
  }

  // Slide 2: Erfgoed of cosplay?
  addContentSlide(
    "Erfgoed of cosplay? De aantrekkingskracht van traditie",
    "HET VERLANGEN VAN ONS ZENUWSTELSEL:\n" +
    "• Behoefte aan houvast en duidelijke kaders in een vrijblijvende wereld\n" +
    "• Verlangen naar vakmanschap, toewijding en diepe afstemming\n" +
    "• Rituelen die rust brengen in een overvol hoofd\n\n" +
    "DE VALKUIL VAN HISTORISCHE NOSTALGIE:\n" +
    "• Romantiseren van een verleden dat nooit zo heilig was\n" +
    "• Traditie gebruiken als schild tegen kritiek of om grenzen te omzeilen\n" +
    "• Autoritarisme verwarren met volwassen leiderschap\n\n" +
    "KERNINZICHT:\n" +
    "\"Traditie op zichzelf is geen enkel bewijs van emotionele veiligheid of respect. De waarde van een gebruik zit uitsluitend in wat het nú doet voor de mensen die ermee spelen.\"",
    "Hans: Waarom trekt 'oldskool' ons zo aan? Omdat vrijheid zonder kaders soms verrekte leeg voelt. Traditie belooft een bedding. Maar laten we eerlijk zijn: 'oldskool' is te vaak gebruikt door dominante mannen die zeiden: 'In onze traditie mag een onderdanige geen tegenspraak hebben.' Flauwekul. Dat is geen traditie, dat is gewoon een machtswellusteling die zijn eigen onzekerheid probeert af te dekken. Wij gaan kijken wat het verschil is tussen betekenisvol erfgoed en gevaarlijke cosplay."
  );

  // Slide 3: De mythe van de 'Old Guard'
  addContentSlide(
    "De mythe van de 'Old Guard': feiten versus nostalgie",
    "HISTORISCHE REALITEIT VAN DE LEATHER SUBCOMMUNITY:\n\n" +
    "• FEIT 1: Wortels in de naoorlogse gay leather- en motorclubs van San Francisco, Chicago en New York.\n" +
    "• FEIT 2: Er bestond géén tijdloos, universeel handboek; zogenaamde 'Old Guard codes' werden pas decennia later opgeschreven.\n" +
    "• FEIT 3: Archieven zijn selectief: vrouwen, hetero kinksters, mensen van kleur en trans pioniers bleven historisch vaak buiten beeld, maar waren er wel degelijk.\n" +
    "• TERMINOLOGIE: Vóór de parapluterm 'BDSM' in de jaren 90 sprak men in de scene direct over Leather/SM, S/M of Old School S/M. 'Old skool BDSM' en 'old school S/M' verwijzen naar dezelfde historische stroom.\n\n" +
    "KERNBOODSCHAP:\n" +
    "\"Wie spreekt over 'de aloude BDSM-regels', projecteert vaak hedendaagse behoeften op een lokale gay subcultuur uit het verleden.\"",
    "Hans: Historici van het Leather Archives & Museum in Chicago tonen aan: de term 'Old Guard' werd pas populair nádat die vroege periode al voorbij was. En wist je dat de term 'BDSM' toen helemaal niet bestond? Men sprak over 'Leather' of 'S/M'. Wie nu praat over 'old skool BDSM', heeft het historisch over 'old school S/M'. De vroege leermannen waren veteranen uit WOII; ze zochten kameraadschap en zware erotiek in een tijd die hen criminaliseerde. Laten we respect hebben voor die geschiedenis, zónder haar te verheffen tot een starre religie."
  );

  // Slide 4: Guy Baldwin: voorbij 1-0 digitaal denken
  addContentSlide(
    "Guy Baldwin: voorbij het 'één-nul digitaal denken'",
    "SURROGAAT-FAMILIE VERSUS BINAIRE REGELTJESDOGMATIEK:\n\n" +
    "HET BLAUWDRUK-MISVERSTAND (1-0 Digitaal Denken):\n" +
    "• \"Oldskool is een star wetboek waarin alles zwart-wit vastligt.\"\n" +
    "• 1 = Volledige gehoorzaamheid, 0 = Relatiebreuk of straf\n" +
    "• Regels als mechanisch algoritme voor controle\n\n" +
    "DE DOORLEEFDE REALITEIT (Guy Baldwin, 'Ties That Bind', 1993):\n" +
    "• De vroege leerscene functioneerde als een ORGANISCHE SURROGAAT-FAMILIE\n" +
    "• Mentorschap, broederschap en overleving stonden centraal\n" +
    "• Protocollen zijn wat Baldwin noemt: 'WAYS OF BEING'\n" +
    "• Belichaamde houdingen van wederzijdse afstemming (attunement)\n\n" +
    "\"Zodra je leiderschap reduceert tot binaire dogma's, verlies je de menselijke ziel van het ambacht.\"",
    "Hans: Guy Baldwin, psychotherapeut en een van de grondleggers van Kink Aware Professionals, fileert in zijn boek 'Ties That Bind' het 'één-nul digitaal denken'. Veel mensen denken vandaag dat oldskool een binair computerprogramma is: als de sub niet precies op tijd knielt, is de score nul en volgt straf. Wat een armoede! Baldwin laat zien dat de vroege leathercultuur een hechte surrogaat-familie was. Protocollen waren geen mechanische 'if-this-then-that' regeltjes, maar wat hij noemt 'ways of being': een levenshouding van zorg, gewicht en afstemming. Laten we dat binaire denken snel loslaten."
  );

  // Slide 5: De evolutie van veiligheidsmodellen
  addContentSlide(
    "De evolutie van veiligheidsmodellen: van bunker naar dialoog",
    "DRIE FASEN IN KINK-VEILIGHEID:\n\n" +
    "1. SSC (Safe, Sane, Consensual) - Jaren 80:\n" +
    "   • De beschermende bunker. Ontstaan om kink juridisch te verdedigen tegen de buitenwereld.\n" +
    "   • Boodschap: \"Kijk, wij doen niets gevaarlijks!\"\n\n" +
    "2. RACK (Risk Aware Consensual Kink) - Jaren 90:\n" +
    "   • De volwassen erkenning: 100% veilig bestaat biologisch en fysiek niet.\n" +
    "   • We erkennen de reële risico's en nemen er samen verantwoordelijkheid voor.\n\n" +
    "3. RELATIONEEL CONSENT - Het Hedendaagse Kink-Aware Model:\n" +
    "   • Consent is geen statisch vinkje vooraf, maar een levende dialoog tussen twee autonome zenuwstelsels in het hier-en-nu.",
    "Hans: In de jaren tachtig riep iedereen krampachtig 'SSC'. Waarom? Omdat de politie binnenviel en rechters kinksters in de cel gooiden. SSC was een politiek schild. Maar in de jaren negentig zeiden mensen: 'Wacht even, als ik iemand vastbind of met impact speel, is dat nooit 100% veilig.' Toen ontstond RACK: erken het risico en neem verantwoordelijkheid. En vandaag gaan we nog een stap verder: consent is een continu gesprek tussen twee zenuwstelsels."
  );

  // Slide 6: De hanky code
  addContentSlide(
    "De hanky code: het vintage signaalsysteem",
    "KLEUR IN DE ACHTERZAK: HERKENNING IN HET SCHEMERDUISTER\n\n" +
    "LINKS GEDRAGEN (TOP / ACTIEF / LEIDEN)  vs  RECHTS GEDRAGEN (BOTTOM / ONTVANGEN / DIENEN)\n\n" +
    "VOORBEELDEN VAN HISTORISCHE CODES:\n" +
    "• Zwart: Zware SM / Leder\n" +
    "• Donkerblauw: Anale seks\n" +
    "• Rood: Fisting\n" +
    "• Geel: Urolagnie (plasseks)\n" +
    "• Wit: Pijpen / Orale overgave\n\n" +
    "DE HISTORISCHE FUNCTIE:\n" +
    "In een tijd zonder internet of veilige ontmoetingsplekken was de code een discreet overlevingssysteem om gelijkgestemden te vinden zonder direct te hoeven spreken.",
    "Hans: De hanky code spreekt enorm tot de verbeelding. In de jaren zeventig liep je een bar binnen, en zonder een woord te wisselen zag je aan de zakdoek in iemands broekzak precies wat iemand zocht. Rood rechts? Fisting bottom. Zwart links? Een dominante meester in leer. Het was geniaal in zijn eenvoud en noodzakelijk in een tijd van zware vervolging."
  );

  // Slide 7: Signaal versus consent
  addContentSlide(
    "Het gouden principe: signaal versus consent",
    "WAAROM EEN ZAKDOEK OF OUTFIT NOOIT EEN CONTRACT IS:\n\n" +
    "┌────────────────────────────────────────────────────────────────────────┐\n" +
    "│  EEN SIGNAAL = \"Hier ben ik nieuwsgierig naar; laten we praten.\"      │\n" +
    "│  CONSENT     = \"Ik geef jou hier en nu toestemming voor deze actie.\"  │\n" +
    "└────────────────────────────────────────────────────────────────────────┘\n\n" +
    "• Een zakdoek gaf niemand het recht om andermans billen vast te grijpen\n" +
    "• Een leren halsband of latex outfit op een feest is géén vrijbrief voor aanraking\n" +
    "• Ook in oldskool tijden gold het ijzeren principe: navragen, aftasten, afstemmen\n\n" +
    "\"Een outfit toont iemands interessewereld; het zegt nooit: trek maar aan mijn touwtjes.\"",
    "Hans: Hier gaat het in moderne kringen wel eens mis. Mensen zien een halsband, een latex pak of een hanky en denken: 'Mooi, die wil gedomineerd worden, ik grijp hem of haar vast.' Ho! Stop. Een signaal is een gespreksstarter, nooit consent. Ook in de ruigste leerbars gold vroeger de regel dat je eerst oogcontact maakte en afstemde. Consent ontstaat pas in de ontmoeting tussen twee mensen."
  );

  // Slide 8: Eer en respect
  addContentSlide(
    "Eer en respect: van grootspraak naar meetbaar gedrag",
    "RESPECT IS GEEN THEATRALE BUIGING, MAAR HOE JE HANDELT:\n\n" +
    "HET THEATRALE RESPECT (Cosplay):\n" +
    "• Titels eisen (\"Spreek mij aan met Meester\")\n" +
    "• Kasteeltheater en kille neerbuigendheid\n" +
    "• Kritiek smoren onder het mom van 'onderdanigheid'\n\n" +
    "HET DAADWERKELIJKE RESPECT (Karakter):\n" +
    "• Rustige autoriteit uitstralen die vanzelf ontspant\n" +
    "• Zorgvuldige afstemming en heldere grenzen bewaken\n" +
    "• Fouten direct erkennen en verantwoordelijkheid nemen\n" +
    "• Elkaars privacy en integriteit heilig verklaren\n\n" +
    "\"Echte dominantie dwingt geen respect af door bravoure; echte dominantie wekt toewijding op door betrouwbaarheid en rust.\"",
    "Hans: Laten we het hebben over het woord 'respect'. In foute scenes zie je mannen die binnenkomen en eisen dat iedereen voor hen knielt. Ze noemen zichzelf 'Master Dit' of 'Sir Dat', maar zodra er iets misgaat schuiven ze de schuld direct op de onderdanige af. Dat is geen respect, dat is zielig narcisme. Eer en respect zijn nuchtere dingen: kom jij je afspraken na? Ben je nuchter? Durf jij te zeggen: 'Sorry, die slag viel verkeerd, gaat het met je?' Als je dat niet kunt, ben je geen meester, maar een gevaar op twee benen."
  );

  // Slide 9: De Twee O's
  addContentSlide(
    "De Twee O's: het ethische hart van BDSM",
    "OVERGAVE ONTMOET ONTFERMING:\n\n" +
    "DE ONDERDANIGE: OVERGAVE\n" +
    "• Moedige autonomie: bewust kiezen om de regie tijdelijk uit handen te geven\n" +
    "• Geen zwakte of willoosheid, maar soevereine overgave\n" +
    "• 'Slavinnentrots': waardigheid in dienstbaarheid\n\n" +
    "DE DOMINANT: ONTFERMING ('Splagchnizomai')\n" +
    "• Een bewogenheid die je fysiek in je binnenste voelt\n" +
    "• Diepe beschermende zorg voor de kwetsbaarheid van de partner\n" +
    "• Holding: waken over de drempel en de fysieke container\n\n" +
    "\"Waar moedige overgave en oprechte ontferming elkaar ontmoeten, ontstaat de ware magie van het spel.\"",
    "Hans: Binnen de ethiek van BDSM werk ik altijd met 'de Twee O's'. Aan de ene kant staat de Overgave van de onderdanige: de moed van een soeverein mens die zegt: 'Ik kies er bewust voor om de controle los te laten in jouw handen.' En daartegenover móét de Ontferming van de dominant staan. De oude Grieken noemden dat 'splagchnizomai': een bewogenheid die je fysiek in je ingewanden voelt. Je ziet de kwetsbaarheid die de ander jou toevertrouwt, en je voelt: 'Ik bescherm jou, ik draag jou.' Zonder ontferming is dominantie hol en koud."
  );

  // Slide 10: Verantwoordelijkheden van de Dominant
  addContentSlide(
    "De verantwoordelijkheden van de Dominant: leiderschap is zorg",
    "VIER PIJLERS ONDER DOMINANTE VERANTWOORDELIJKHEID:\n\n" +
    "1. DOMINEER EERST JEZELF (Dominate Yourself First):\n" +
    "   • Wie zijn eigen driften, angsten en ego niet kan beheersen, hoort niet op de stoel van de Dominant.\n\n" +
    "2. DE PLICHT TOT HELDERHEID: Een onderdanige mag nooit falen doordat een instructie vaag of dubbelzinnig was.\n\n" +
    "3. ZORGPLICHT PER ROL EN MINDSET:\n" +
    "   • Bij meubilair/object: continue controle op doorbloeding, kou en zenuwbeknelling.\n" +
    "   • Bij speeltjes/toys: capillaire controles, strikte fysieke hygiëne en tijdsgrenzen.\n" +
    "   • Bij dienstbaarheid: kristalheldere opdrachten en concrete kaders.\n\n" +
    "4. HER-HUMANISERING (Sovereign Re-entry): Direct na scènes met degradatie de rol afleggen, oogcontact maken en de soevereine menselijke waardigheid bekrachtigen.",
    "Hans: Als jij de leiding neemt, neem je niet alleen de lust, maar de volledige zorgplicht over het zenuwstelsel van de ander. Eerste regel uit oude meesterschapstradities: domineer eerst jezelf. Tweede: zorgplicht per rol. Als je iemand als meubelstuk gebruikt, moet jij controleren of de tenen niet blauw worden van de kou. En mijn belangrijkste regel: her-humanisering na degradatie. Je móét oogcontact maken, de rol loslaten en zeggen: 'Dank je wel voor je moed. Ik zie jou als volwaardig mens.' Doe je dat niet, dan creëer je trauma's."
  );

  // Slide 11: Verantwoordelijkheden van de Onderdanige
  addContentSlide(
    "De verantwoordelijkheden van de Onderdanige: actieve overgave",
    "DRIE PIJLERS ONDER ONDERDANIGE KRACHT:\n\n" +
    "1. MOEDIGE OVERGAVE IS GEEN APATHIE:\n" +
    "   • Overgave is topsport voor het zenuwstelsel; jezelf als willoze zoutzak laten vallen is geen BDSM.\n" +
    "   • Het vraagt de actieve moed om wensen, grenzen en kwetsbaarheid op tafel te leggen.\n\n" +
    "2. EERLIJKE ATTUNEMENT-TERUGKOPPELING:\n" +
    "   • De Dominant heeft geen glazen bol. De onderdanige is verantwoordelijk voor het tijdig melden van fysieke pijn die niet klopt, overspoeling of een naderende freeze/shutdown.\n\n" +
    "3. GEEN PASSIEVE SABOTAGE ('TOPPING FROM THE BOTTOM'):\n" +
    "   • Weerstand, twijfel of onvrede horen niet thuis in passief-agressief traineren of manipulatie in het spel. Breng frictie volwassen in tijdens de debriefing.",
    "Hans: Vaak hoor ik van onderdanigen: 'Ja maar, ik hoef toch niets te doen? Ik geef me gewoon over.' Mis! Overgave is topsport. Jouw Dominant kan geen gedachten lezen. Als jij voelt dat je zenuwstelsel in de freeze raakt en je zegt niets, breng je jullie beiden in gevaar. En wees eerlijk over 'topping from the bottom': als je het niet eens bent met een regel, ga dan niet passief saboteren in het spel, maar ga aan de keukentafel zitten en spreek het uit. Twee volwassenen, gedeelde verantwoordelijkheid."
  );

  // Slide 12: De psychologie van structuur
  addContentSlide(
    "De psychologie van structuur: waarom het zenuwstelsel houdt van regels",
    "TWEE COMPLEMENTAIRE BELEVINGSWERELDEN:\n\n" +
    "DE DOMINANT (Leiderschap & Zorg):\n" +
    "• Cognitieve overhead omlaag: geen politieagentje spelen of continu micromanagen.\n" +
    "• Heldere autoriteitskaders: duidelijk weten waarvoor je verantwoordelijk bent.\n" +
    "• Attunement-sensoren: hoe een protocol wordt uitgevoerd toont direct de mentale staat van de sub.\n\n" +
    "DE ONDERDANIGE (Overgave & Veiligheid):\n" +
    "• Verlichting van beslismoeheid: even niets hoeven regelen, sturen of bedenken.\n" +
    "• Helder pad naar succes: exact weten hoe je de ander trots kunt maken.\n" +
    "• Somatische aarding: vaste houdingen (knielen, blik neer) kalmeren direct het lijf.\n\n" +
    "NEUROLOGISCH EFFECT: Transient Hypofrontality (het denkende brein mag even pauzeren).",
    "Hans: Waarom verlangen twee vrije volwassenen naar strenge regels en protocollen? Omdat structuur ons zenuwstelsel ontlast. Voor de Dominant: de regels staan, dus je hoeft niet continu commando's te verzinnen. Je kunt ontspannen observeren. Voor de onderdanige: beslismoeheid valt weg! De neocortex gaat op de spaarstand ('transient hypofrontality'). Het lichaam herkent de vaste houding en zakt in diepe rust. Begrenzing brengt vrijheid."
  );

  // Slide 13: De driedeling van D/s-structuur
  addContentSlide(
    "De driedeling van D/s-structuur: Contract vs. Protocol vs. Ritueel",
    "DE DRIE LAGEN VAN RELATIE-ARCHITECTUUR:\n\n" +
    "1. HET CONTRACT (De Grondwet / The Constitution):\n" +
    "   • Wat & Waarom: Het hoogste kader. Bepaalt de reikwijdte van autoriteit, visie, harde grenzen, stopknoppen en evaluatiedata.\n\n" +
    "2. HET PROTOCOL-HANDBOEK (De Handleiding / Operations Manual):\n" +
    "   • Hoe: De concrete, dynamische werkinstructies en gedragsregels. Flexibel aanpasbaar zonder dat de hele grondwet herschreven hoeft.\n\n" +
    "3. HET RITUEEL & DE CEREMONIE (Het Psychologische Anker / Spiergeheugen):\n" +
    "   • Waartoe: De herhaalde symbolische handeling die spiergeheugen bouwt en het brein helpt oversteken naar de gewenste headspace.\n\n" +
    "DE PARADOX VAN PROTOCOL: Protokollon = 'het eerste vel lijm'. Begrenzing schept intimiteit.",
    "Hans: Hier zie ik het zó vaak misgaan: stellen schrijven een contract en proppen daar alles in. Van harde grenzen tot hoe laat de koffie geserveerd moet worden. Binnen drie weken loopt dat vast! Daarom hanteer ik in de D/s Contract Builder een strakke driedeling. Eén: Het Contract is de Grondwet (soevereiniteit, grenzen, stopknop). Twee: Het Protocol-handboek is de praktische handleiding die meebeweegt met werk en gezondheid. En drie: Het Ritueel is het psychologische anker. Haal die drie nooit door elkaar!"
  );

  // Slide 14: Raven Kaldera: contracten als spiegel van echte mensen
  addContentSlide(
    "Raven Kaldera: contracten als spiegel van echte mensen",
    "\"DA RULZ\" EN DE COÖPERATIEVE TEAMSTRUCTUUR:\n\n" +
    "🪞 DE SPIEGEL VAN DE REALITEIT (\"Da Rulz\"):\n" +
    "• Een contract moet een eerlijke afspiegeling zijn van de echte lichamen, capaciteiten en grenzen van de partners.\n" +
    "• Nooit een gekopieerde internetfantasie die botst met het echte leven.\n\n" +
    "🤝 D/S ALS COÖPERATIEF TEAMMODEL:\n" +
    "• Een machtsdynamiek is geen bezetting, maar een partnerschap.\n" +
    "• Protocollen dienen de duurzaamheid van de relatie; zodra een regel een wapen wordt om de ander te vernederen in conflict, is het failliet.\n\n" +
    "⚖️ RITUELE INTEGRITEIT & EMOTIONELE SCHULD:\n" +
    "• Eden en halsbanden dragen zware symbolische lading. Het verbreken van een band zonder ritueel afscheid creëert emotionele schuld.",
    "Hans: Raven Kaldera brengt een fantastisch nuchter inzicht in. Hij zegt: een contract moet een spiegel zijn van wie jullie écht zijn. Hij noemt dat 'Da Rulz'. Als jouw onderdanige partner chronische rugpijn heeft of autisme, kun je geen protocol opleggen waarin iemand twee uur op een harde vloer moet knielen. Dan ben je niet dominant, dan ben je idioot bezig. Een goed contract houdt rekening met de fysieke en mentale grenzen van dit specifieke lijf. En ten tweede: zie jezelf als een team. Jullie bouwen samen aan een duurzame bedding."
  );

  // Slide 15: De drie versnellingen (Protocol Gears)
  addContentSlide(
    "De drie versnellingen (Protocol Gears): voorkom burnout",
    "VOORKOM DE ALLES-OF-NIETS VALKUIL:\n\n" +
    "🟢 LAAG NIVEAU (Low Gear / Baseline & Publiek):\n" +
    "   • 5% energie. Bij ziekte, stress, deadlines of familiebezoek.\n" +
    "   • Discrete ankers (aantikken van de ring, oogcontact bij de deur).\n" +
    "   • Behoudt de verbinding zonder fysieke of mentale uitputting.\n\n" +
    "🟡 MIDDEN NIVEAU (Medium Gear / Dagelijkse Huishouding):\n" +
    "   • Standaard modus thuis. Ochtend- en avondgroet, vaste dienende taken, dagelijkse check-in.\n\n" +
    "🔴 HOOG NIVEAU (High Gear / Collared Focustijd & Scènes):\n" +
    "   • Volledige overgave. Statische poses, stilte, blinddoeken, zware dienstbaarheid.\n\n" +
    "GOUDEN VUISTREGEL: Wanneer het leven piekt, breek je de relatie niet af, maar schakelt de Dominant rustig terug naar Low Gear.",
    "Hans: De grootste sluipmoordenaar in langdurige D/s is de alles-of-niets-valkuil. Men spreekt een torenhoog protocol af. Dan krijgt de sub griep, of er is een deadline op kantoor, en het protocol lukt niet meer. Gevolg: schuldgevoel, teleurstelling bij de meester, gevoel van falen bij de sub, en binnen zes maanden is de hele dynamiek dood. In een volwassen relatie werk je met drie versnellingen: Low, Medium en High. Als het leven zwaar is, schakel je rustig terug naar Low Gear."
  );

  // Slide 16: Ethische grondbeginselen (House of Spot)
  addContentSlide(
    "Ethische grondbeginselen: House of Spot & meesterschap",
    "PROTOCOLLEN ALS 'VLEES EN BOT' VAN 24/7 D/S (MASTER SPOT):\n\n" +
    "🦴 PROTOCOLLEN ZIJN VLEES EN BOT:\n" +
    "• Protocollen zijn de dagelijkse operationele realiteit die het skelet van de relatie overeind houdt in de huishouding.\n\n" +
    "🗣️ GESPROKEN BEVELEN OVERRULEN DE GESCHREVEN TEKST:\n" +
    "• Het levende contact tussen twee mensen in het moment is altijd leidend boven het papier. Dit voorkomt verstarring in dode letters.\n\n" +
    "⚖️ CONSISTENTIE IS HEILIG:\n" +
    "• Een protocol dat de ene dag driftig wordt gehandhaafd en de volgende dagen wordt vergeten, vernietigt veiligheid. Beter 1 regel die 365 dagen staat dan 50 die verwateren.\n\n" +
    "🏕️ DE CAMPSITE RULE: Laat de ander altijd in een betere staat achter dan waarin je hem of haar aantrof.",
    "Hans: Kijk naar de traditie van Master Spot en het House of Spot. Hij stelt: protocollen zijn het vlees en bot van 24/7 D/s. Het is wat de relatie operationeel maakt. Maar hij hamert op twee cruciale principes. Eén: wees consistent. Als jij als Dominant de ene dag eist dat er geknield wordt en de volgende drie dagen lig je lui op de bank op je telefoon te kijken, vernietig je het vertrouwen. En twee: het gesproken commando overschrijft altijd het geschreven handboek. Je blijft altijd in het levende contact van het hier-en-nu."
  );

  // Slide 17: Het nood-protocol & debriefing
  addContentSlide(
    "Het nood-protocol & de keukentafel-debriefing",
    "WAT TE DOEN ALS DE PLEURIS UITBREEKT?\n\n" +
    "🚨 HET NOOD-PROTOCOL (EMERGENCY NEED-PROTOCOL):\n" +
    "Bij acute trauma-triggers, paniekaanvallen, zware rouw of medische crises worden álle D/s-protocollen per direct opgeschort.\n" +
    "Prioriteit 1: fysieke aarding, veiligheid, warmte en medische zorg.\n\n" +
    "☕ DE MAANDELIJKSE DEBRIEFING AAN DE KEUKENTAFEL:\n" +
    "Eén keer per maand gaan de rollen tijdelijk in de ijskast. Twee gelijkwaardige partners aan tafel:\n" +
    "• Wat werkte er fantastisch de afgelopen weken?\n" +
    "• Waar knelt het protocol of ontstaan er sluipende irritaties?\n" +
    "• Welke versnelling (Low, Medium, High) hanteren we komende maand?",
    "Hans: Twee gouden ankers die elke dynamiek moet inbouwen. Eén: de maandelijkse keukentafel-debriefing. Eén keer per maand gaan de rollen af. Halsband af, titels weg, twee gelijkwaardige partners aan de koffie. Wat ging er goed? Waar liepen we vast? En twee: het Nood-protocol. Spreek dat vooraf af! Als een van beiden in een paniekaanval raakt, als er rouw is of een medische crisis, stopt het D/s-spel per direct. Dan telt alleen nog: een deken, thee, elkaars hand vasthouden en veiligheid. Geen rol kan ooit belangrijker zijn dan het welzijn van de mens."
  );

  // Slide 18: BDSM-contracten
  addContentSlide(
    "BDSM-contracten: praatinstrument versus wurgcontract",
    "WAT EEN CONTRACT WÉL EN NÍÉT KAN DOEN:\n\n" +
    "✅ WAAR EEN CONTRACT WÉL VOOR DIENT:\n" +
    "• Vertraging aan de keukentafel met de kleren aan\n" +
    "• Expliciet maken van verlangens, grenzen en angsten\n" +
    "• Afspreken van evaluatiemomenten en versnellingen\n" +
    "• Een duidelijke, respectvolle exit-route vastleggen\n\n" +
    "❌ WAAR EEN CONTRACT NOOIT VOOR DIENT:\n" +
    "• Een juridische vrijbrief om iemand te beschadigen\n" +
    "• Het buitenspel zetten van het safeword of de stopknop\n" +
    "• Een 'eeuwige claim' op iemands lichaam of tijd\n\n" +
    "JURIDISCHE REALITEIT: In het Nederlandse recht kun je geen afstand doen van je lichamelijke integriteit. Een contract is een relationele steiger, juridisch volstrekt nietig als dwangmiddel.",
    "Hans: Menig beginnend dominant downloadt een 'Master/slave contract' van internet vol plechtige juridische termen en denkt dat hij nu de wet in handen heeft. Laat me heel helder zijn: in het Nederlandse strafrecht is zo'n contract volkomen waardeloos. Je kunt wettelijk geen afstand doen van je zelfbeschikking. Maar waarom zijn contracten dan toch waardevol? Omdat ze dwingen tot vertraging. Aan de keukentafel dwingt een contract je om na te denken over grenzen en afspraken. Het is een gespreksinstrument, nooit een dwangmiddel."
  );

  // Slide 19: Collaring en de Rozenceremonie
  addContentSlide(
    "De ceremonie: collaring en de rozenceremonie",
    "DE DREMPEL OVER: TOEWIJDING ALS INTIEM VERBOND:\n\n" +
    "🔒 DE HALSBAND ALS INTIEM ANKER:\n" +
    "• Het omhangen van de halsband of ring als symbool van diepe toewijding en richting.\n" +
    "• Geen statussymbool voor FetLife of de bühne, maar een intieme afspraak tussen twee zenuwstelsels.\n\n" +
    "🌹 DE ROZENCEREMONIE (CEREMONY OF THE ROSES):\n" +
    "• Uitgebreide particuliere collaring: witte roos (sub), rode roos (Dom), vlam, ketting en bloedeed.\n" +
    "• Vaste stappen en blijvend aandenken: rozenblaadjes worden bewaard in een kistje.\n\n" +
    "⚠️ MYTHE VERSUS FEITEN & INFECTIERISICO:\n" +
    "• Geen 'eeuwenoud mysterie' (modern internetscript uit 2008, Meesteres Moriah 2016).\n" +
    "• Bloed-bloedcontact (blood-to-blood contact) brengt reële transmissierisico's mee (hepatitis/hiv).\n" +
    "• Altijd besloten (huiskamer, 1-2 getuigen, nooit openbaar); juridisch nul status, consent blijft intrekbaar.",
    "Hans: In oldskool kringen zie je prachtige collaring-ceremonieën. En geregeld zie je de rozenceremonie voorbijkomen - in het Engels 'Ceremony of the Roses'. Vaak wordt daar heel gewichtig over gedaan, alsof het een mystiek ritueel is dat al eeuwenlang wordt doorgegeven. Laat je niks wijsmaken: dat is romantische internetfolklore. De oudste tekst stamt uit 2008 op een Britse leefstijlsite, in 2016 naar het Nederlands vertaald. Twee rozen (wit voor overgave, rood voor passie en bescherming), de halsband door het vuur, een lichte ketting en twee druppels bloed gemengd op de bloemblaadjes. Maar pas op: dat bloed prikken met de doorn is écht bloed-bloedcontact, met alle infectierisico's van dien. Wees daar nuchter in, test vooraf, en doe zoiets uitsluitend in een besloten huiskamer met hooguit één of twee getuigen, nooit als publieke show. En onthoud: consent blijft altijd 100% intrekbaar."
  );

  // Slide 20: De Latijnse Manumissio: Het antieke draaiboek voor de-collaring
  addContentSlide(
    "De Latijnse manumissio: het antieke draaiboek voor de-collaring",
    "E MANU MITTERE: HET EERVOL LOSLATEN UIT DE HAND:\n\n" +
    "1. DE ADSERTOR LIBERTATIS (Steun voor de sub):\n" +
    "   • Vertrouwenspersoon/mentor staat naast de sub in de freeze en helpt autonomie uitspreken.\n\n" +
    "2. HET NOBELE ZWIJGEN VAN DE DOMINANT (Cessio in jure):\n" +
    "   • Slot openen, claims intrekken, formele verklaring van ontslag uit dienstbaarheid zonder wrok.\n\n" +
    "3. DE CIRCUMACTIO (360° Draaiing):\n" +
    "   • Letterlijk 'e manu mittere': hand loslaten. Evenwichtsorgaan heroriënteert, greep valt weg.\n\n" +
    "4. DE PILEUS & PATRONUS (Bekrachtiging & Transformatie):\n" +
    "   • Nieuw symbool van vrijheid (haren los, eigen sieraad). Geen vijandschap maar respect in de scene.\n\n" +
    "⚠️ FYSIOLOGISCHE REALITEIT:\n" +
    "• Sub: Decision fatigue shock & stilgevallen libido (commando-seks valt weg).\n" +
    "• Dom: De holle troon & existentiële leegte (wie ben ik zonder volgers? Domdrop in het kwadraat).",
    "Hans: Weet je wat ik in mijn praktijk vrijwel nooit voorbij zie komen? Een de-collaring ceremonie. Als een D/s-relatie stukloopt, wordt de halsband in woede in een la gesmeten of eindigt het in moddergooien op FetLife. En dan blijven mensen achter met een fysiologische ravage. De sub stort in een executief vacuüm: de frontaalkwab moet opeens weer alles zelf beslissen, en haar libido ligt plat als dood hout omdat degene die het commando gaf weg is. En de Dominant zit met de ziel onder zijn arm op een holle troon in een lege zaal: 'Wat was eigenlijk het verschil tussen mijn leiderschap en co-dependence?' De oude Romeinen begrepen dit duizenden jaren geleden al beter dan wij. Zij kenden de 'Manumissio Vindicta': een heilig schijnproces voor de magistraat. De slaaf hoefde daar niet alleen te staan; er stond een 'adsertor libertatis' naast hem die de claim op vrijheid uitsprak. De meester zweeg en vocht de vrijheid niet aan. Vervolgens pakte hij de hand van de slaaf, draaide hem 360 graden om zijn as, en liet de hand los: 'e manu mittere', letterlijk loslaten uit de hand. Dat verbreekt de gefixeerde blik en zet het lichaam weer op eigen benen. De vrijgelatene zette een vrijheidsmuts op (de pileus) en de meester werd zijn patronus: een mentor en gerespecteerde kennis in plaats van een vijand. Dát is pas echt meesterschap: weten hoe je iemand eervol aan zichzelf teruggeeft."
  );

  // Slide 21: Het driekolommenmodel
  addContentSlide(
    "Het driekolommenmodel: het kaf van het koren scheiden",
    "DE BALANS TUSSEN VERLEDEN EN HEDEN:\n\n" +
    "🟢 BEHOUDEN (Het Goud):\n" +
    "• Vakmanschap & materiaalkennis\n" +
    "• De Twee O's: Overgave & Ontferming\n" +
    "• Betrouwbaarheid & discretie\n" +
    "• Nazorg & eerlijke debriefing\n\n" +
    "🟡 AANPASSEN (Het Ambacht):\n" +
    "• Rituelen: flexibel & levend houden\n" +
    "• Contracten: als relationele steigers\n" +
    "• Drie versnellingen: Low/Med/High\n" +
    "• Mentorschap: transparant & zonder dwang\n\n" +
    "🔴 LOSLATEN (Het Giftige Afval):\n" +
    "• Elitarisme & poortwachtersgedrag\n" +
    "• Status die aanspreekbaarheid blokkeert\n" +
    "• \"Traditie\" als excuus voor grensoverschrijding\n" +
    "• Doofpotten en geheimhoudingscultuur",
    "Hans: Als we de balans opmaken, zien we een glashelder beeld. We hebben de traditie niet nodig om ons de wet voor te schrijven; we hebben ons eigen gezonde verstand en ons zenuwstelsel. Wat houden we vast? Het vakmanschap. De toewijding. De Twee O's. Wat passen we aan? We maken rituelen en contracten speels, flexibel en bespreekbaar met drie versnellingen. En wat gooien we definitief in de prullenbak? Het elitarisme en de doofpotcultuur waarin wangedrag wordt toegedekt met een beroep op traditie."
  );

  // Slide 22: Kolom 1: Wat we bewaren
  addContentSlide(
    "Kolom 1: wat we vurig bewaren (het goud)",
    "DE TIJDLOZE KERNWAARDEN VAN VAKMANSCHAP:\n\n" +
    "🛠️ AMBACHT & VAKMANSCHAP:\n" +
    "Kennis van touw, zenuwbanen, anatomie en impact. Geen roekeloos geklungel op het matras.\n\n" +
    "🛡️ DE TWEE O'S:\n" +
    "Overgave die ontferming ontmoet; holding die dieper gaat dan de fysieke handeling.\n\n" +
    "🔒 BETROUWBAARHEID & DISCRETIE:\n" +
    "Een man/vrouw een man/vrouw, een woord een woord. Elkaars privacy en kwetsbaarheid beschermen.\n\n" +
    "☕ NAZORG & DEBRIEFING:\n" +
    "Tijd nemen voor de landing (subdrop én domdrop) en minstens 24 uur later open evalueren wat de scène teweegbracht.",
    "Hans: Wat moeten we absoluut bewaren? Het vakmanschap! Vroeger leerde je van ervaren mensen hoe je een touw knoopt zonder zenuwen af te klemmen. Dat ambacht moeten we koesteren. Net zoals de afspraak dat je nazorg biedt. Aftercare is geen optioneel toetje; het is de biologische noodzaak om het zenuwstelsel weer veilig terug te brengen op aarde. En discretie: wat twee mensen in het spel beleven, blijft tussen die twee mensen."
  );

  // Slide 23: Kolom 2: Wat we aanpassen
  addContentSlide(
    "Kolom 2: wat we aanpassen aan vandaag (het ambacht)",
    "TRADITIE VERTAALD NAAR DE 21E EEUW:\n\n" +
    "🔄 RITUELEN OP MAAT:\n" +
    "Niet klakkeloos kopiëren uit boeken of internet, maar samen ontwerpen wat voor júllie zenuwstelsels werkt.\n\n" +
    "📋 CONTRACTEN ALS RELATIONELE STEIGERS:\n" +
    "Geen formele wurgcontracten, maar een levend navigatie-instrument met evaluatiemomenten en versnellingen (Low/Med/High).\n\n" +
    "🧭 TRANSPARANT MENTORSCHAP:\n" +
    "Kennis en ervaring doorgeven zonder dat een mentor emotionele zeggenschap krijgt over iemands relaties of keuzes.",
    "Hans: Hoe maken we traditie eigentijds? Door haar aan te passen aan de mensen van nu. Bedenk jullie eigen rituelen! En gebruik contracten als een relationele steiger: niet om elkaar vast te pinnen, maar om elkaar te bevragen. En als je nieuwkomers helpt: wees een mentor, geen goeroe. Geef je kennis door en laat de ander daarna weer zijn eigen vleugels uitslaan."
  );

  // Slide 24: Kolom 3: Wat we dumpen
  addContentSlide(
    "Kolom 3: wat we definitief dumpen (het afval)",
    "SCHIJNVEILIGHEID EN GIFTIGE PATRONEN:\n\n" +
    "❌ HET EXCUUS VAN DE TRADITIE:\n" +
    "\"In een échte D/s-relatie heeft een sub geen recht op inspraak.\" -> Manipulatie en luiheid.\n\n" +
    "❌ DE ONAANTASTBARE VETERAAN:\n" +
    "Status, jaren ervaring of clubtitels mogen nooit een vrijbrief zijn om grenzen te overschrijden of kritiek te smoren.\n\n" +
    "❌ DE DOOFPOTCULTUUR:\n" +
    "Geen geheimen over grensoverschrijdingen; ethiek en gemeenschapsveiligheid staan altijd boven reputatiebescherming.",
    "Hans: En dan de zaken die we achterlaten. Weg met de 'scènepolitie' die bepaalt wie er wel of niet bij hoort. Weg met de verhalen van dominante veteranen die jonge onderdanigen manipuleren met de kreet dat 'twijfel niet oldskool is'. Bullshit is gewoon bullshit, hoe oud de traditie ook is. Als iemand over jouw grenzen heen walst, doet het er niet toe of hij een leren pet op heeft. Misbruik is misbruik. Echte kracht heeft geen doofpotten nodig."
  );

  // Slide 25: Stellingen voor de zaal
  addContentSlide(
    "Prikkelende stellingen voor de zaal: wat denk jij?",
    "GESPREKSSTARTERS VOOR PUBLIEKSDIALOOG:\n\n" +
    "1. \"Kan een D/s-relatie bloeien zónder rituelen of protocollen?\"\n\n" +
    "2. \"Is het opschrijven van een contract een bewijs van vertrouwen, of juist een symptoom van wantrouwen?\"\n\n" +
    "3. \"Moet de Dominant te allen tijde verantwoordelijk zijn voor het welzijn van de sub, of infantiliseer je de sub daarmee?\"\n\n" +
    "4. \"Zijn de drie versnellingen (Low/Med/High) een slimme bescherming tegen burnout, of haalt het de spanning uit de dynamiek?\"",
    "Hans: Nu ben ik heel benieuwd naar jullie ervaringen. Kijk eens naar deze vier stellingen. Wie van jullie gebruikt er rituelen of protocollen in het spel? Helpt het je, of voelt het soms als een keurslijf? En hoe kijken jullie naar de verantwoordelijkheid van de Dominant versus de autonomie van de onderdanige? Laten we de microfoon eens rond laten gaan."
  );

  // Slide 26: Dankwoord & contact
  addContentSlide(
    "Blijf nieuwsgierig. Speel met aandacht.",
    "HANS WEST | KINK-AWARE COACH\n\n" +
    "• Website: KinkindeRelatie.nl\n" +
    "• Podcast: SinQuest (wekelijks op Spotify)\n" +
    "• Vragen & Coaching: KinkindeRelatie@gmail.com\n\n" +
    "HET MINIMALISTISCHE KOMPAS VAN MODERN MEESTERSCHAP:\n" +
    "🧭 Autonomie & Consent: doorlopende keuzevrijheid\n" +
    "🧭 Vakmanschap & 3 Versnellingen: doseer energie en ken anatomie\n" +
    "🧭 De Twee O's: Overgave ontmoet Ontferming (holding & campsite rule)\n" +
    "🧭 Eerlijkheid & Herstel: fouten erkennen en de-collaring vieren\n\n" +
    "VERDIEPENDE KENNISBANKHOOFDSTUKKEN:\n" +
    "• 21: D/s-contracten, het protocol-handboek en rituelen: van grondwet naar dagelijkse bedding\n" +
    "• 19: Oldskool BDSM-waarden, rituelen en gebruiken: wat bewaren we en wat laten we achter?\n" +
    "• 08: BDSM als co-creatie: de twee driehoeken en de twee O's\n" +
    "• 09: Het verbreken van D/s: de-collaring, rouw en herstructurering",
    "Hans: Dank jullie wel voor jullie openheid en aandacht vanavond. Blijf onderzoeken, blijf spelen, en wees zuinig op elkaars zenuwstelsel. Wie hier verder over wil praten of specifieke vragen heeft: kom zometeen gerust even naar me toe, of stuur een mailtje. Een hele fijne avond!"
  );

  Logger.log("Succesvol aangemaakt: " + deck.getUrl());
}
