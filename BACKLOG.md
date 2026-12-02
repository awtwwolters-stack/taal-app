# Taal-app: backlog

_Laatst bijgewerkt: 2026-12-01 · versie 2026-12-01.2 · nog niet online_

Dit bestand is leidend. `TAAL-APP-OPZET.md` is het startdocument met meer achtergrond; hieronder staat steeds het hoofdstuk erbij. T-nummers zijn besluiten voor deze app. D-nummers horen bij de Reken App.

- **Besloten:** gekozen door de ouder. Staat bij "Besluiten".
- **Overgenomen:** zo werkt de Reken App. Dit blijft zo, tenzij gebruik laat zien dat het voor taal niet past.
- **Voorstel:** nog niet besloten of getest. Leg het voor als de kinderen of de ouder het verschil merken.

---

## Nu (2026-12-02)

**Stap 1 en 2 zijn klaar. De iPad-proef van stap 3 is gebouwd, maar nog niet op een iPad getest.** De app staat niet online en synchronisatie staat uit. Er zijn **nog geen oefeningen**. Laat de kinderen de app dus nog niet gebruiken.

**De ouder heeft op 2026-12-02 alle woorden, zinnen, klanken, hints en kindteksten van de proef goedgekeurd** (`tests/ipad-proef/woorden.js`, `WORDS_APPROVED = true`). Verander je er één? Zet `WORDS_APPROVED` dan terug op `false` en vraag opnieuw goedkeuring. De woorden zijn op 2026-12-01 opgezocht op woordenlijst.org; voor de half getypte en expres foute woorden bij "Schrijven" kan dat niet.

**Nu te doen:**
1. Controleer of de Mac op de **eigen wifi van het gezin** zit. Start dan `ipad-proef-wifi` via het previewhulpmiddel. Het adres voor de iPad staat in de serveruitvoer. Krijg je geen verbinding? Kijk dan naar de toestemming op de Mac en of de iPad op een gastnetwerk zit. Controleer als eerste of voorlezen zonder https werkt.
2. Laat de ouder en iemand die de woorden nog niet kent beide iPads testen, staand en liggend. Laat die tweede luisteraar met "Nieuwe luisteraar" beginnen: zo ziet die de antwoorden niet. Maak na elk onderdeel een foto, want de proef bewaart niets.
3. **Stop de server direct na het testen** (hij stopt ook vanzelf na 2 uur).
4. Zet de uitslag hieronder, zonder namen. Kies daarna samen hoe kinderen luisteren en schrijven, bouw dat in de app en test het nog één keer op beide iPads.

**De ouder kan nu al bij school navragen:** de punten onder "Nodig van school". Zonder die informatie kan stap 4 niet beginnen.

### Stap 3: wanneer is het goed?
Goedgekeurd als plan op 2026-12-01. De regels staan in `tests/ipad-proef/oordeel.js`. Een manier is pas goed als hij op **beide** iPads goed is. Iets wat één keer misgaat, blijft fout.

| Vraag | Goed als | Anders |
|---|---|---|
| Stem | Elk woord goed is opgeschreven na hooguit 2 keer luisteren, ook door een tweede luisteraar. Een uitslag van iemand die de woorden nog niet kende, telt het zwaarst | Eerst een andere zin of snelheid; daarna opnames bespreken, of opdrachten zonder dictee |
| Losse klanken | Elke klank klinkt zoals op school | Voor groep 3 opnames bespreken |
| Invoer | De iPad nooit iets voorstelt, verbetert of invult, ook niet via de Pencil, dicteren of een los toetsenbord | Die manier gebruiken we niet |
| Scherm | De hele opdracht past zonder scrollen, tekst in invoervelden minstens 16 px is en knoppen minstens 44 px en goed te raken zijn. Bij het iPad-toetsenbord blijft ook de focus in het vak | Eerst de indeling aanpassen |
| Geluid | Het stopt bij pauze, de volgende opdracht, een ander scherm en een andere app. "Ik hoor niets" verraadt het woord niet en telt niet als fout | Eerst oplossen |

| Uitslag (eerste ronde, 2026-12-02, luisteraar kende de woorden al) | Oude iPad (iOS 15) | Nieuwere iPad (iOS 27) |
|---|---|---|
| Nederlandse stem | ✓ Xander (nl-NL) | ✓ Xander (nl-NL) |
| Luisteren | open: niet ingevuld; uitspraak mag duidelijker, snelheid te hoog | open: niet ingevuld; snelheid te hoog |
| Losse klanken | ✗ m, aa, eu, ng | ✗ eu, ng |
| iPad-toetsenbord | ✗ stelt woorden voor; dicteren werkt | ✗ dicteren werkt |
| Eigen toetsenbord | open: vragen over hulp van de iPad nog niet af; past staand en liggend | open: idem; past staand en liggend |
| Lettertegels | open: idem; past staand en liggend | open: idem; past staand en liggend |
| Geluid stopt en "Ik hoor niets" | ✓ | ✓ |

**Besloten na ronde 1:**
- **Het iPad-toetsenbord valt af.** Dat staat al vast, want één fout is genoeg.
- **Losse klanken kunnen niet met de iPad-stem.** Op beide iPads klonken ze niet zoals op school. Bespreek voor groep 3 dus opnames, of opdrachten zonder losse klanken. Hele woorden en zinnen met Xander blijven mogelijk.
- **Voorlezen gaat langzamer** (de ouder, 2026-12-02): gewoon is nu 0,7 (was 0,9) en 🐢 is nu 0,55 (was 0,7). Dit is één snelheid voor alle iPads, omdat kinderen van iPad wisselen. `dutchVoice()` kiest nu eerst de **verbeterde** versie van een Nederlandse stem en daarna pas de eenvoudige. De proef toont welke versie de iPad gebruikt.

**Nog te doen in ronde 2:**
- Laat iemand luisteren die de woorden niet kent, en vul daarna bij elk woord "Goed" of "Fout" in.
- Maak de vragen over hulp van de iPad af voor het eigen toetsenbord en de tegels.
- Kijk op de oude iPad of de uitspraak beter is met de verbeterde Xander (Instellingen → Toegankelijkheid → Gesproken materiaal → Stemmen → Nederlands).

**Getest in de browser op de Mac:**
- De hele proef, met een nagemaakte stem zodat er geen geluid klonk. Bij alle drie de manieren paste de opdracht met een lange zin en een hint van twee regels, liggend (1024×768) en staand (768×1024). Voor het iPad-toetsenbord is de zichtbare hoogte nagebootst: 330 px liggend en 600 px staand.
- De zelfcontrole van de proef, de zelfcontrole van de app, de codecontrole (ook met nagemaakte verzoeken aan de proefserver) en de scheidingstest slagen. De 8 punten uit de code-review zijn opgelost.

**Nog niet getest:** of de iPads een verbeterde stem laten gebruiken door de browser, ronde 2 van de proef, en echt Firebase (stap 8).

**Geleerd:** "de eerste stem die met `nl` begint" kan een Vlaamse stem zijn. Op de Mac was dat Ellen (nl-BE) in plaats van Xander (nl-NL). De taal-app kiest nu eerst `nl-NL`. De Reken App heeft de oude regel nog. Meld dat aan de ouder, maar wijzig daar vanuit dit project niets.

## Doel en principes

Voor elk kind beantwoordt de app één vraag: **"Wat is voor dit kind nu de nuttigste taaloefening?"** De app is voor spelling, taal en begrijpend lezen.

De app is voor vier kinderen, in schooljaar 2026–27 in groep 2, 3, 5 en 6. Ze delen meerdere iPads en gaan op elke iPad verder waar ze waren. De ouder is geen ontwikkelaar. De kinderen moeten de werking meteen herkennen uit de Reken App.

- **Vertrouwen eerst.** De app mikt op 75–85% in één keer goed. Een fout wordt nooit bestraft.
- **School is leidend.** Dezelfde begrippen en stappen als school, geen andere aanpak.
- **Het kind eerst.** Wat een kind ziet, gaat voor extra's voor de ouder.
- **Simpel en uitlegbaar.** Vaste regels, geen zelflerend systeem. Het Ouder overzicht laat zien waarom een oefening is gekozen.
- **Leerstof als data.** Een groep of categorie toevoegen is vooral data toevoegen.
- **Gebruik bepaalt de volgende stap.** Klein bouwen, laten gebruiken, resultaten bekijken en dan pas kiezen.
- **Zo min mogelijk gegevens.** Geen geboortedatum, geluid, ingesproken antwoorden of vrije tekst (hoofdstuk 10).

## Besluiten

| | Besluit | Gevolg |
|---|---|---|
| T1 | **Een aparte app met een eigen wereld** (2026-12-01) | De spelregels zijn gelijk, maar de sterren, spaarpot, wereld en het verhaal zijn apart. De taal-app leest of wijzigt nooit gegevens van de Reken App. Nadeel: kinderen sparen op twee plekken |
| T2 | **Een eigen weekdoel, standaard 2 dagen** (2026-12-01) | Het rekendoel verandert niet (standaard 4 dagen). De ouder kan het taaldoel per kind aanpassen |
| T3 | **Eerst spelling voor groep 3, 5 en 6** (2026-12-01) | Ieder kind oefent op het eigen niveau. Daarna volgen groep 2, taal en begrijpend lezen; die volgorde ligt nog niet vast |

**Tijdelijk, nog door de ouder of de kinderen te kiezen:** de naam "Taal App" (op het beginscherm "Taal"), de paarse kleur (`#6b5bb5` en `#51439e`) en het icoon, een wit tekstballonnetje op paars.

### Technische keuzes bij stap 2
Dit zijn geen T-besluiten. Ze kunnen nog veranderen.

| Keuze | Waarom |
|---|---|
| **Opslag met een slot:** alle namen staan in `STORAGE_NAMES`. `storageRead`, `storageWrite` en `storageRemove` weigeren elke naam zonder `taal-app-` | Een verkeerde naam geeft zo een melding in plaats van schade. De zelfcontrole meldt die ook. De codecontrole zoekt code die om het slot heen werkt |
| **De taal-app weigert het Firebase-project van de Reken App** | Eén keer verkeerd plakken mag de rekengegevens niet raken |
| **100 bewaarde sessies per iPad** (Reken App: 300), ongeveer 2 maanden voor het hele gezin | Beide apps delen de opslagruimte. Oudere sessies verdwijnen uit het overzicht op de iPad; niveaus en sterren blijven |
| **Melding als opslaan mislukt.** De nieuwste voortgang blijft in de open app en wordt bij een volgende geslaagde opslag alsnog bewaard. Mislukt het terugzetten van een back-up? Dan meldt de app dat en blijft de cloud gelijk | `saveState()` in de Reken App meldt dit niet |
| **Alleen de basis is overgenomen.** Niet mee: rekenopdrachten en -plaatjes, tempo-ronde, thema-ronde, park met verhaal, oude omzettingen en reparaties (ook `applyFastClimbCorrection`), en onderdelen voor kleuters (kaarten, spraakherkenning) | Kaarten voor tekst en groep 2 bouwen we pas als ze nodig zijn. Kijk dan in de Reken App hoe ze daar werken |
| **De wereld heet in de gegevens `world`** (Reken App: `park`). Samenvoegen gaat via `mergeWorld()` | Er zijn nog geen gegevens, dus hernoemen kan nu zonder omzetting. Bouw de wereld in stap 7 met deze vorm: `{ items, figureTiles, storyRead, saveFor }` |
| **Antwoorden zijn tekst** en worden vergeleken volgens hoofdstuk 7 (`answerMatches()`). Is het vak leeg, dan komt er een vriendelijke melding | De Reken App las getallen |
| **"Traag" staat uit**, tenzij een opdracht zelf `slowAfterMs` meegeeft. De controle op willekeurig getyp is weg | Beide regels pasten alleen bij rekenen. Kies de grenzen in stap 5 (hoofdstuk 4) |
| **Het volgende sterrendoel en de knop naar de wereld zijn nog niet te zien.** Sterren tellen wel al mee | Er zijn nog geen figuren. Komen die in stap 7, dan zijn eerder verdiende sterren niet verloren |
| **`.claude/` staat in `.gitignore`** | `launch.json` mag niet op GitHub. Let op: in de Reken App staat dat bestand wél in git, anders dan de opzet zegt |

## Scheiding (hoofdstuk 5)

Beide apps komen op hetzelfde webadres en delen daardoor **één browseropslag**. Een andere map scheidt niets.

| Onderdeel | Status |
|---|---|
| Opslagnamen van voortgang, synchronisatie, reservekopie en zelfcontrole | ✅ Beginnen met `taal-app-`, met een slot |
| Cloud | ✅ `window.FIREBASE_CONFIG = null`. Het rekenproject wordt geweigerd |
| Back-up | ✅ Formaat en bestandsnamen `taal-app-backup`. Beide apps weigeren elkaars back-up |
| Back-ups buiten GitHub | ✅ Staat in `.gitignore`, ook voor reken-back-ups |
| Oude omzettingen | ✅ Verwijderd. `MIGRATIONS` is leeg en de werking is met een verzonnen omzetting getest. Een nieuwe iPad begint met alles als gedaan |
| Oude reparaties | ✅ Verwijderd uit opslag, cloud en zelfcontrole |
| Namen, teksten, kleur en icoon | ✅ Nagelopen; naam, kleur en icoon zijn tijdelijk |
| Versie | ✅ `2026-12-01.1`, overal gelijk |
| Lokale server | ✅ `taal-app` op poort 8766 |
| Eigen Firebase-project | ⏳ Voorstel, keuze van de ouder. Nodig voor stap 8 |

### Wat de scheidingstest laat zien
Draaien: zie "Testen" in `CLAUDE.md`. Beide apps staan op `localhost:8770`, in een eigen map. Het testkind heeft in beide apps **dezelfde naam, hetzelfde nummer en hetzelfde nep-account**. De test bedient de knoppen van de apps zelf. Na elke actie vergelijkt hij van de andere app de hele opslag, de open pagina, de nepcloud en de inlogstatus.

1. **Beide kanten op:** een sessie oefenen (ook met een fout antwoord), een kind verwijderen, een back-up terugzetten, en in- en uitloggen. Dat gebeurt met de Taal App zoals die nu is (cloud uit) en nog een keer met een nepcloud voor beide. Omdat de cloud van de Taal App nu uit staat, is haar in- en uitloggen alleen met de nepcloud getest.
2. **Elkaars back-up** wordt geweigerd en er verandert niets.
3. **Expres foute namen:** bij elk van de 6 opslagnamen geeft de zelfcontrole een fout. Het slot beschermt de rekengegevens, ook bij het toevoegen van een kind en inloggen.
4. **Het rekenproject** als cloud-instelling wordt geweigerd, zonder verbinding te maken.
5. **Echt volle opslag:** er komt een melding en in geen van beide apps wordt iets overschreven.
6. **De test merkt schade op:** een gewone kopie van de Reken App, en een Taal App met foute namen **zonder** slot, veranderen de rekengegevens wél. De test ziet dat.

**Grenzen van de test:** de Taal App oefent met tijdelijke testopdrachten, omdat er nog geen echte zijn. Firebase is nagemaakt. De test draait in de browser op de Mac, niet in Safari op een iPad. Herhaal hem als een van beide apps anders gaat opslaan.

## Bouwvolgorde versie 1 (hoofdstuk 13)

Elke stap moet kloppen voordat de volgende begint.

1. ✅ **Project maken:** map, lokale git-repository zonder GitHub-koppeling, `CLAUDE.md` en `BACKLOG.md`.
2. ✅ **Apps scheiden:** hoofdstuk 5 afgerond en getest. Synchronisatie staat uit.
3. ⏳ **Geluid en invoer testen** (proef gebouwd, iPads nog testen) op de oude en een nieuwere iPad, staand en liggend (hoofdstuk 8). De woorden in deze proef tellen niet mee voor het niveau.
4. **Stof bevestigen:** informatie van school verzamelen. De ouder kijkt categorieën, geheugensteunen en de eerste woordenlijsten na.
5. **Eén vaardigheid helemaal af:** één categorie voor groep 5 of 6, van voorbeeld en hulp tot niveau, herhaling, resultaten, pauze en opslag.
   - De lijst met woorden om te herhalen (per woord-id, hooguit 20 per kind) heeft een **eigen samenvoegregel en tests** nodig.
   - Kies per soort opdracht een grens voor "traag". Laat kiezen uit kaarten niet zonder meer even zwaar tellen als zelf schrijven.
   - Voorlezen moet bij elk dictee kunnen, niet alleen t/m groep 4 (`offersReadAloud()` moet dan veranderen).
   - De zelfcontrole moet **elk** woord nalopen, niet alleen een steekproef (hoofdstuk 7).
6. **Spelling uitbreiden** voor groep 3, 5 en 6: per groep minstens 4 vaardigheden in minstens 2 hoofdgroepen. Moet groep 3 op school wachten? Bouw dan verder aan groep 5 en 6, maar noem versie 1 nog niet af.
7. **Eigen wereld:** de ouder kiest het thema en keurt het verhaal goed. Controleer de spaarpot, aankopen en vrijgespeelde hoofdstukken. **Neem geen figuren, verhaal of winkel over van de Reken App.**
8. **Synchronisatie aanzetten** met het eigen Firebase-project.
   - Test eerst met twee browsers, ook als één ervan offline of uitgelogd is geweest. Herhaal de test daarna op twee iPads.
   - Test met echte Firebase-projecten en **alleen testaccounts** of in- en uitloggen in de ene app de andere met rust laat.
   - Controleer dat een ander account niets kan lezen.
   - De codecontrole eist nu dat synchronisatie uit staat. Pas die regel pas in deze stap aan.
9. **Kinderen laten oefenen:** bekijk na één week de resultaten en kies dan pas wat volgt.

**Voor de eerste keer online (niet eerder dan de ouder wil):**
- Vraag eerst of de ouder de naam, kleur en het icoon heeft gekozen.
- Vraag toestemming voor commits, pushes en GitHub Pages.
- Controleer dat commits geen persoonlijk e-mailadres laten zien. De repository wordt openbaar.
- Draai alle drie de tests opnieuw met de Reken App die dan online staat.

**Versie 1 is klaar als:**
- kinderen in groep 3, 5 en 6 zelf een sessie op hun niveau kunnen starten en afmaken;
- de zelfcontrole slaagt en alle woorden, zinnen en hulp inhoudelijk zijn nagekeken;
- elke opdracht met geluid bruikbaar is op de oude en nieuwere iPad, zonder dat de iPad het antwoord geeft;
- fouten nuttige hulp geven en later terugkomen, zonder de sessie over te nemen;
- de eigen sterren, wereld en het weekdoel van 2 dagen werken;
- voortgang van twee iPads goed samenkomt, inclusief de woorden om te herhalen;
- de tests laten zien dat de Reken App niet verandert.

**Na één week kijken we naar:** afgemaakte sessies per kind, het percentage in één keer goed, sessies die na een uitwerking stoppen, problemen met geluid of invoer, woorden die terugkomen en of kinderen **ook nog rekenen**. Bekijk de resultaten per categorie en per soort opdracht.

**Niet in versie 1:** tempo-ronde, thema-ronde, spraakherkenning, werkwoordspelling en vrije schrijfopdrachten.

## Aansluiting op school (hoofdstuk 9)

Uit de schoolgids 2026–2027, door het startdocument bekeken op 2026-12-01. De schoolnaam en de link staan hier bewust niet. De openbare bronnen staan in hoofdstuk 9 van de opzet.

| Onderdeel | Wat school gebruikt | Wat dit voor de app betekent |
|---|---|---|
| Groep 2 | Vooral thema's, weinig methodes; **Krullenbol** bereidt voor op schrijven | Later. Krullenbol zegt niets over de volgorde van klanken en letters |
| Leren lezen, groep 3 | **Atlantis Start** (Delubas) | Versie 1 moet de letters in dezelfde volgorde aanbieden. Zeg duidelijk "letter" of "klank" |
| Spelling en grammatica, vanaf groep 4 | **Taaljacht** (Zwijsen) | De basis voor groep 5 en 6. School voert de methode "dit jaar" in, dus ga er niet van uit dat de kinderen alle eerdere Taaljacht-stof kennen |
| Technisch en begrijpend lezen, groep 4–8 | **Atlantis** (Delubas) | Voor later |
| Handschrift, vanaf groep 3 | **Pennenstreken** | Geen doel van versie 1; let wel op herkenbare letters |

**Bevestigd met lesmateriaal of de leerkracht:** nog niets.

**Gezien in het ouderportaal van school (2026-12-02, alleen gelezen; cijfers en namen staan hier bewust niet):**
- Groep 5 en 6 maken echt **Taaljacht**, met na elk blok van ongeveer 4 weken een toets. Rond december zitten ze ongeveer in blok 4.
- **Groep 5:** "Blokdictee spelling". Het portaal toont alleen een cijfer voor spelling.
- **Groep 6:** "Blokdictee en bloktoets", met een apart cijfer voor **Spelling** en voor **Grammatica**. Grammatica is dus een eigen, getoetst onderdeel en een logische kandidaat voor "taal" in groep 6.
- Het portaal toont **geen cijfers per spellingcategorie**. Welke categorieën lastig zijn, blijkt alleen uit het nagekeken dictee zelf.
- Bij groep 6 stond nog een toets met de onderdelen "Kaarten", "Tabellen, grafieken en schema's" en "Internet" (informatie verwerken). Welke methode dat is, is nog niet bekend.
- Rekenen (WIG) en geschiedenis (Brandaan) horen niet bij deze app.

**Nog niet bekend:** de volledige letterlijn van Atlantis Start, de Taaljacht-categorieën en regels voor groep 5 en 6, en wat elk kind nu leert. Raad dit niet. Neem geen woordreeksen, zinnen of opdrachten over uit schoolboeken of betaalde apps.

### Nodig van school
1. **Groep 3:** een foto van de letterlijn of een overzicht van de aangeboden letters. Wanneer zegt de leerkracht de letternaam en wanneer de klank?
2. **Groep 5 en 6:** een foto van de categoriekaart of -poster, het huidige blok en een **nagekeken blokdictee** (dat laat zien welke categorieën misgaan). Voor groep 6 ook de nagekeken grammaticatoets: welke woordsoorten en zinsdelen komen erin? Welke regels of geheugensteunen moeten de kinderen gebruiken?
3. **Als het bekend is:** welke spellingmethode groep 5 en 6 vorig jaar gebruikten en wat nog lastig is.

Dek namen, gezichten, cijfers en andere persoonlijke gegevens af. Foto's zijn alleen om te lezen en **komen niet in de repository**. Zet hier zonder namen welke stof en begrippen zijn bevestigd.

## Open vragen

| Vraag | Wanneer nodig? | Advies |
|---|---|---|
| Welke toets in groep 6 heeft de onderdelen "Kaarten", "Tabellen, grafieken en schema's" en "Internet"? | Voor begrijpend lezen | Vraag de naam van de methode; gok niet |
| Welke letters kent groep 3, en wanneer gebruikt de leerkracht de letternaam of de klank? | Voor de inhoud van groep 3 | Vraag dit aan school; gok niet |
| Welke categorieën en geheugensteunen horen bij groep 5 en 6? | Voor de eerste vaardigheid | Gebruik de kaart of poster van school |
| Opnames voor losse klanken, en eigen toetsenbord of tegels? | Na ronde 2 van de iPad-proef | Het iPad-toetsenbord en losse klanken met de iPad-stem vallen af (ronde 1). Groep 3 gebruikt in elk geval tegels |
| Nooit fout gespelde hele woorden tonen, ook niet op antwoordkaarten? | Voor stap 5 | Waarschijnlijk wel. Zoek eerst onderzoek; het is nog geen vaste regel |
| Hoe heet de app, en wat worden de kleur en het icoon? | Voor de eerste online versie | Laat de kinderen kiezen; het icoon moet duidelijk anders zijn dan dat van de Reken App |
| Wat wordt het thema van de wereld, en mogen de grootouders erin? | Voor stap 7 | Leg 2–3 thema's voor en vraag apart toestemming voor de namen |
| Wordt het een eigen Firebase-project? | Voor stap 8 | Ja, om rekengegevens en het inloggen apart te houden |
| Wat komt na spelling: groep 2, taal of begrijpend lezen? | Na één week gebruik | Beslis met de resultaten en signalen van school (hoofdstuk 11) |

## Feedback

Zet hier per datum wat de kinderen of de ouder merken, zonder namen. Schrijf bijvoorbeeld "het kind in groep 5".

| Datum | Wie | Wat | Wat doen we ermee? |
|---|---|---|---|
| | | Nog geen gebruik | |
