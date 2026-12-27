# Taal-app: backlog

_Laatst bijgewerkt: 2026-12-01 · versie 2026-12-01.2 · nog niet online_

Dit bestand is leidend. `TAAL-APP-OPZET.md` is het startdocument met meer achtergrond; hieronder staat steeds het hoofdstuk erbij. T-nummers zijn besluiten voor deze app. D-nummers horen bij de Reken App.

- **Besloten:** gekozen door de ouder. Staat bij "Besluiten".
- **Overgenomen:** zo werkt de Reken App. Dit blijft zo, tenzij gebruik laat zien dat het voor taal niet past.
- **Voorstel:** nog niet besloten of getest. Leg het voor als de kinderen of de ouder het verschil merken.

---

## Nu (2026-12-27)

**Stap 1, 2 en 3 zijn klaar. Stap 5 (ei/ij) en stap 8 (synchronisatie, T6) staan online** (versie 2026-12-27.1). De ouder is op beide iPads ingelogd en heeft de kinderen toegevoegd.

**Stap 6 is begonnen voor groep 5 en 6** (versie 2026-12-27.2, online op 2026-12-27): drie nieuwe vaardigheden, zie "Keuzes bij stap 6". Groep 5 en 6 hebben nu 4 vaardigheden in 4 hoofdgroepen. De ouder koos ervoor om online te zetten en de woorden later na te kijken; de kinderen kunnen ze dus al tegenkomen.

**Online sinds 2026-12-27:** `https://awtwwolters-stack.github.io/taal-app/` (openbare repository, GitHub Pages vanaf `main`). De scheidingstest slaagt ook met de Reken App zoals die online staat (2026-12-23.48): start daarvoor `scheidingstest-online` na een verse kopie van de Reken App in de kladmap (`REKEN_APP_DIR`). Testen op een nagebootste iPad (iOS Simulator) vervangt de wifi-server; echte iPads alleen bij een mijlpaal.

**Nu te doen, door de ouder:**
1. Kijk de woorden, zinnen en hulp na: `curriculum/woorden-ei-ij.js`, `woorden-au-ou.js`, `woorden-d-t.js` (met de langere vorm per woord) en `woorden-ig-lijk.js`. Lijst A is voor niveau 1 en 2, lijst B voor niveau 3. Vraag hoe de juf de regels noemt ("de korte ei", "maak het woord langer", "hoor je ug of luk?").
2. Laat een kind van groep 5 of 6 een sessie doen: verstaat het de iPad-stem (T4)? Werkt "Ik hoor niets"?
3. Kijk op de oude iPad (iOS 15) of onder de app "cloud: aan" staat, en test één keer zonder internet.

**Uitkomst van stap 3** (details hieronder):
- Dictees gebruiken de **stem van de iPad** (Xander, nl-NL, de eenvoudige versie) op snelheid 0,7, met 🐢 op 0,55. De ouder vindt die duidelijk genoeg (T4). Nog niet met de kinderen getest: doe dat bij de eerste vaardigheid (stap 5).
- **Het iPad-toetsenbord valt af.** Groep 5 en 6 schrijven met het **eigen toetsenbord**, groep 3 met **lettertegels** (T5).
- **Losse klanken** kunnen niet met de iPad-stem. Groep 3 krijgt opnames, of opdrachten zonder losse klanken.

**Stap 4 (stof bevestigen) voor groep 5 en 6:** de ouder heeft al het beschikbare materiaal gedeeld. Op 2026-12-26 zijn de **Taaljacht-categoriekaarten voor groep 5 en 6** en een voorbeeldplanning online gevonden (zie "Online gevonden" bij Aansluiting op school). Daarmee kan stap 5 voor groep 5 en 6 beginnen. De ouder kijkt de gekozen categorie, de regel en de woorden na. De letterlijn van Atlantis Start is niet openbaar: groep 3 wacht daarop.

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

**Ronde 2 (2026-12-23 en 24, luisteraar kende de woorden niet; oude iPad in Safari, nieuwere iPad in Chrome):**
- **Losse klanken:** oude iPad ✗ aa, ui; nieuwere iPad ✓. Het oordeel wisselt per keer (in ronde 1 ging het mis bij andere klanken). Ook dat laat zien dat losse klanken met deze stem niet betrouwbaar zijn.
- **Luisteren en de vragen bij het eigen toetsenbord en de tegels** zijn in de proef niet afgemaakt. De ouder vindt de stem op de nieuwe snelheid **duidelijk genoeg voor een dictee** (2026-12-24). Het eigen toetsenbord en de tegels hebben geen tekstvak, dus de iPad kan daar niets voorstellen, verbeteren of dicteren. De vragen daarover zijn daarom niet meer nodig. Waar ingevuld, pasten ze staand en liggend.
- **Verbeterde stem: nee (2026-12-23).** Na het downloaden van de verbeterde Xander toonden beide iPads (iOS 15 en 27) in de browser nog de eenvoudige versie. De browser geeft webpagina's alleen de eenvoudige stem. Een dictee gebruikt dus die stem, of opnames.

**Geleerd:**
- Er is niet altijd Safari: op een iPad kan de proef ook in Chrome (dezelfde WebKit-techniek). Noteer bij de uitslag welke browser is gebruikt. "Zet op beginscherm" werkt vanuit Chrome pas vanaf iOS 16.4, dus op de oude iPad alleen via Safari.
- Het wifi-adres van de Mac verandert soms (eerst …2.123, later …2.29). Geef bij elke start het adres uit de serveruitvoer.

**Getest in de browser op de Mac:**
- De hele proef, met een nagemaakte stem zodat er geen geluid klonk. Bij alle drie de manieren paste de opdracht met een lange zin en een hint van twee regels, liggend (1024×768) en staand (768×1024). Voor het iPad-toetsenbord is de zichtbare hoogte nagebootst: 330 px liggend en 600 px staand.
- De zelfcontrole van de proef, de zelfcontrole van de app, de codecontrole (ook met nagemaakte verzoeken aan de proefserver) en de scheidingstest slagen. De 8 punten uit de code-review zijn opgelost.

**Nog niet getest:** of de kinderen de stem goed verstaan (doe dat in stap 5), en echt Firebase (stap 8).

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
| T4 | **Dictees met de iPad-stem, niet met opnames** (2026-12-24) | Xander (nl-NL), snelheid 0,7, 🐢 0,55. In de browser is alleen de eenvoudige versie beschikbaar; de ouder vindt die duidelijk genoeg. Losse klanken (groep 3) niet met deze stem. Klopt het bij de kinderen niet, dan opnames bespreken |
| T5 | **Schrijven met het eigen toetsenbord (groep 5 en 6) en lettertegels (groep 3)** (2026-12-24) | Het iPad-toetsenbord valt af: het stelt woorden voor en laat dicteren toe. Het eigen toetsenbord en de tegels hebben geen tekstvak (`js/letter-input.js`). Tegels tonen alleen de letters die nodig zijn |
| T6 | **Synchronisatie vóór stap 6 en 7, met een eigen Firebase-project** (2026-12-27) | De kinderen delen de iPads, dus zonder synchronisatie heeft elke iPad eigen sterren en niveaus. Project `taal-app-836f4`, Spark (gratis), inloggen met Google. Back-ups blijven nodig: de ouder bewaart ze in iCloud Drive of Notities (een website kan zelf niet bij iCloud) |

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

### Keuzes bij stap 5 (ei/ij, 2026-12-26)
Ook dit zijn geen T-besluiten. Ze kunnen veranderen na het nakijken door de ouder of het gebruik.

| Keuze | Waarom |
|---|---|
| **Drie niveaus:** 1 = de letters invullen (`tr__n`, groep 5), 2 = dictee met lijst A (groep 5), 3 = dictee met lijst B, langere woorden (groep 6) | Invullen is makkelijker dan zelf schrijven. Elk niveau heeft minstens 10 woorden; de zelfcontrole loopt elk woord na |
| **Woorden en zinnen zijn zelf gemaakt**, niet uit Taaljacht. Geen klankgelijke woorden (ijs/eis, zei/zij), geen -lijk of -heid, één ei of ij per woord, en de zin verraadt de spelling niet | Bij klankgelijke woorden bepaalt de betekenis de spelling: dat is een andere vaardigheid. De zelfcontrole bewaakt deze regels |
| **De hulp toont nooit een fout gespeld heel woord.** Hint 1: ze klinken hetzelfde. Hint 2: het woord met een gat. Hint 3: het goede woord | Ei/ij heeft geen regel; het woordbeeld moet goed blijven |
| **"Traag" na 20 seconden bij invullen; bij een dictee nooit** | Luisteren (en opnieuw luisteren) duurt zo lang als het duurt |
| **Woorden om te herhalen** (`js/review-words.js`): niet in één keer goed → hetzelfde woord komt na 2 tot 4 opdrachten terug, en in een volgende sessie hooguit elke derde opdracht. Twee keer op rij goed: van de lijst. Hooguit 20 per kind | Herhalen telt **niet** voor het niveau: een woord dat net is voorgedaan, zegt niets over de hele categorie. Samenvoegen van iPads: per woord wint het nieuwste resultaat (`mergeReviewWords`) |
| **Zonder geluid:** "Ik hoor niets", of een iPad zonder Nederlandse stem → hetzelfde woord als invuloefening. Telt niet als fout en niet voor het niveau | Een kind dat niets hoort, mag niet vastlopen of gestraft worden. Gevolg: op een iPad zonder Nederlandse stem verandert het dicteeniveau niet; "Controleer de app op dit apparaat" meldt dat |
| **Het eigen toetsenbord werkt ook met een los toetsenbord** (Enter = controleren of verder) | Handig bij testen op de Mac |

### Keuzes bij stap 6 (groep 5 en 6, 2026-12-27)
Geen T-besluiten: ze kunnen veranderen na het nakijken door de ouder.

| Keuze | Waarom |
|---|---|
| **Drie vaardigheden:** au/ou (Taaljacht 15, hoofdgroep Tweeklanken), d/t aan het eind (10a, Verlengen) en -ig/-lijk (Uitgangen). Elk met dezelfde drie niveaus als ei/ij | Elk een eigen hoofdgroep, zodat een sessie ze afwisselt (hooguit 2 per hoofdgroep) |
| **Soort hulp per vaardigheid** (`help`): *onthouden* (ei/ij, au/ou: geen regel), *verlengen* (d/t: elk woord heeft een langere vorm, `hond → honden`) en *klank* (-ig klinkt als ug, -lijk als luk) | De hulp past bij hoe je het woord leert. Een tip bij een fout volgt dezelfde regel: "Maak het woord langer", of "Zo klinkt het eind, maar zo schrijf je het niet" (alleen als het woord ook echt zo klinkt) |
| **d/t:** alleen zelfstandige naamwoorden en bijvoeglijke naamwoorden, geen werkwoorden (geen werkwoordspelling in versie 1) en geen klankgelijke paren (hart/hard). Het gat is één streepje: `be_` | De zelfcontrole eist dat je in de langere vorm de letter echt hoort |
| **-ig/-lijk:** geen getallen (twintig), geen woorden waar het eind anders klinkt (gelijk, big). "-lijk" met streepje telt ook als goed | Het eigen toetsenbord heeft een streepje, en de vraag schrijft "-ig of -lijk?" |
| **au/ou:** geen klankgelijke paren (rauw/rouw) en geen leenwoorden waar au of ou anders klinkt (douche, cadeau, auto) | Zoals bij ei/ij |

## Scheiding (hoofdstuk 5)

Beide apps komen op hetzelfde webadres en delen daardoor **één browseropslag**. Een andere map scheidt niets.

| Onderdeel | Status |
|---|---|
| Opslagnamen van voortgang, synchronisatie, reservekopie en zelfcontrole | ✅ Beginnen met `taal-app-`, met een slot |
| Cloud | ✅ Eigen project `taal-app-836f4` (T6). Het rekenproject wordt geweigerd; de codecontrole eist een eigen project zonder gedeelde waarden met de Reken App |
| Back-up | ✅ Formaat en bestandsnamen `taal-app-backup`. Beide apps weigeren elkaars back-up |
| Back-ups buiten GitHub | ✅ Staat in `.gitignore`, ook voor reken-back-ups |
| Oude omzettingen | ✅ Verwijderd. `MIGRATIONS` is leeg en de werking is met een verzonnen omzetting getest. Een nieuwe iPad begint met alles als gedaan |
| Oude reparaties | ✅ Verwijderd uit opslag, cloud en zelfcontrole |
| Namen, teksten, kleur en icoon | ✅ Nagelopen; naam, kleur en icoon zijn tijdelijk |
| Versie | ✅ `2026-12-01.1`, overal gelijk |
| Lokale server | ✅ `taal-app` op poort 8766 |
| Eigen Firebase-project | ✅ Aangemaakt door de ouder (2026-12-27). Regels uit `firestore.rules` staan erin; zonder inloggen weigert de database lezen en schrijven (getest) |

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
3. ✅ **Geluid en invoer testen** (2026-12-24; zie "Stap 3") op de oude en een nieuwere iPad, staand en liggend (hoofdstuk 8). De woorden in deze proef tellen niet mee voor het niveau.
4. **Stof bevestigen** (groep 5 en 6 grotendeels; groep 3 wacht op school): informatie van school verzamelen. De ouder kijkt categorieën, geheugensteunen en de eerste woordenlijsten na.
5. **Eén vaardigheid helemaal af** — gebouwd (2026-12-26): ei/ij, zie "Keuzes bij stap 5". Getest in de browser: alle drie de tests, liggend en staand. **Nog te doen:** de ouder kijkt de woorden en hulp na, test op beide iPads, en een kind luistert voor het eerst echt (T4).
   - ✅ Eigen samenvoegregel en tests voor de woorden om te herhalen.
   - ✅ Grens voor "traag" per soort opdracht. Kiezen uit kaarten bestaat nog niet.
   - ✅ 🔊, 🐢 en "Ik hoor niets" bij elk dictee, in elke groep.
   - ✅ De zelfcontrole loopt **elk** woord na, in elke vorm, met een lijst expres foute woorden als bewijs. Een fout gespeld woord met een passende zin ziet ze niet: daarvoor is het nakijken door de ouder.
6. **Spelling uitbreiden** voor groep 3, 5 en 6: per groep minstens 4 vaardigheden in minstens 2 hoofdgroepen. Moet groep 3 op school wachten? Bouw dan verder aan groep 5 en 6, maar noem versie 1 nog niet af.
   - ✅ Groep 5 en 6 (2026-12-27, versie 2026-12-27.2): au/ou, d/t aan het eind en -ig/-lijk erbij. Zelfcontrole 0 problemen bij 1800 opdrachten, scheidingstest 98/98, een sessie gespeeld op 1024×768. Online; het nakijken van de woorden door de ouder volgt nog.
   - Nog te doen: groep 3 (wacht op de letterlijn van Atlantis Start). Later voor groep 6: b/p aan het eind bij d/t, en klankgroepen (categorie 13).
7. **Eigen wereld:** de ouder kiest het thema en keurt het verhaal goed. Controleer de spaarpot, aankopen en vrijgespeelde hoofdstukken. **Neem geen figuren, verhaal of winkel over van de Reken App.**
8. **Synchronisatie aanzetten** met het eigen Firebase-project.
   - Test eerst met twee browsers, ook als één ervan offline of uitgelogd is geweest. Herhaal de test daarna op twee iPads.
   - Test met echte Firebase-projecten en **alleen testaccounts** of in- en uitloggen in de ene app de andere met rust laat.
   - Controleer dat een ander account niets kan lezen.
   - ✅ Gebouwd op 2026-12-27 (T6), vóór stap 6 en 7. De codecontrole eist nu een eigen project in plaats van "uit". De scheidingstest opent de Taal App zonder cloud en met een nagemaakte cloud; de echte instelling komt daar nooit.
   - ✅ Zonder inloggen: lezen en schrijven geweigerd. De app controleert na het inloggen zelf dat de map van een ander gezin onleesbaar is.
   - ✅ Getest op 2026-12-27 met het eigen account van de ouder (de cloud was nog leeg; het proefkind is daarna verwijderd, ook uit de cloud): Mac en nagebootste iPad halen elkaars kinderen op, wijzigingen komen binnen enkele seconden aan, tegelijk wijzigen wordt samengevoegd, en een uitgelogde Mac die oefent verliest na opnieuw inloggen niets (sterren van de Mac én weekdoel van de iPad bleven).
   - **Geleerd:** Safari op de (nagebootste) iPad kreeg na de eerste stand geen live wijzigingen meer tot herladen; opslaan voegde wel goed samen. `experimentalForceLongPolling` in `js/cloud.js` loste dat op. De Reken App gebruikt dezelfde code en heeft dit waarschijnlijk ook: zien de kinderen daar oude sterren tot herladen, dan is dit de oplossing (alleen in een chat van de Reken App aanpassen).
   - Nog te doen op echte iPads: zonder wifi oefenen en daarna weer verbinden (kon niet in de nagebootste iPad), en op de oude iPad (iOS 15) controleren dat de cloud laadt.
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

**Online gevonden (2026-12-26, alleen gelezen; niets uit de bestanden staat in het project):**
- **Taaljacht-categoriekaarten groep 5 en 6** (Zwijsen, "blok 1-8"), op de sites van twee andere scholen. Elke kaart toont een plaatje met voorbeeldwoord en de lastige letters in kleur. Ze geven **geen naam, nummer of regel**; die staan in de handleiding. De kaarten laten zien welke klankpatronen het jaar dekt:
  - **Groep 5 (15 kaarten):** ng/nk aan het eind; ei/ij en au/ou; f/v en s/z (enkelvoud en meervoud); eer, oor, eur; aai, ooi, oei; eeuw, ieuw, uw; samenstellingen; verkleinwoorden; onbeklemtoonde ge-, be-, ver-; d/t aan het eind; één of twee medeklinkers (klankgroepen); ch/cht; -ig/-lijk; -eren, -elen, -enen; de i die als ie klinkt.
  - **Groep 6 (18 kaarten):** ei/ij en au/ou; tussenletters -en- en -e- in samenstellingen; verkleinwoorden; d/t en b/p aan het eind; één of twee medeklinkers; ch/cht; -ig/-lijk; -heid en -teit; -isch; apostrof ('s en meervoud op 's); -eren, -elen, -enen; hoofdletters bij namen; i als ie; c als s; c als k; g als zj; -tie als (t)sie; th.
- **Nummers en volgorde:** een artikel van GGO Advies (december 2023) toont de Taaljacht-planning van **groep 5, blok 3**: week 1 categorie **13 klankgroepenwoorden**, week 2 **12b** (-eren, -elen, -enen), week 3 **9 woorden met ei of ij**. Herhaald worden onder meer 8 (eeuw, ieuw, uw), 10a (d of t), 11a (verkleinwoorden), 14 (ch, cht) en 15 (au, ou). Categorie 13 komt terug in de instructie van blok 4, 5, 7 en 8; categorie 9 wordt herhaald in blok 4, 5, 7 en 8. Dit klopt met het werkblad van groep 5, blok 3 (ei/ij) uit de opzet. Het is maar één blok: de planning van de andere blokken is niet openbaar gevonden.
- **Werkwoordspelling** begint in groep 6, blok 7 (Zwijsen). Past bij "niet in versie 1".
- **Taaljacht taal groep 6** (visuele leerlijn): grammatica zit verweven in de taalthema's, zoals zelfstandige naamwoorden en werkwoorden (blok 3), voegwoorden (blok 5 en 6), bijvoeglijke naamwoorden en vraagwoorden. Een apart overzicht van woordsoorten en zinsdelen per blok is niet gevonden.
- **Atlantis Start:** zes blokken van zes weken, elk met een thema. Kinderen leren letters met hun **alfabetnaam** en duiden klinkers en medeklinkers aan met fiches. Spelling staat nooit los en heeft geen gepubliceerde categorieën. De **lettervolgorde is niet openbaar**; die staat alleen in de handleiding.

**Nog niet bekend:** de lettervolgorde van Atlantis Start, de officiële namen, regels en geheugensteunen van elke Taaljacht-categorie, de planning van de andere blokken en wat elk kind nu lastig vindt. Raad dit niet. Neem geen woordreeksen, zinnen of opdrachten over uit schoolboeken, de gevonden bestanden of betaalde apps. Kies eigen woorden en controleer ze bij woordenlijst.org.

Bronnen: [categoriekaarten groep 5](https://kompasalmere.nl/storage/uploads/f3f72e8/files/Taaljacht_spelling_categorieen_groep_5.pdf), [categoriekaarten groep 6](https://ark-almere.nl/files/downloads/44776/Taaljacht_spelling_categorieen_groep61_2.pdf), [visuele leerlijn taal groep 6](https://ark-almere.nl/files/downloads/44772/TJT_visueleleerlijn_gr6_Taal.pdf), [GGO: doelgericht werken met spelling](https://www.ggo-advies.nl/.cm4all/uproc.php/0/Artikel%20-%20doelgericht%20werken%20met%20spelling%20-%20Gewoon%20Goed%20Onderwijs.pdf?cdp=a&_=18c17465498), [Atlantis Start: opbouw](https://delubas.nl/methodes/atlantis-start-groep-3/opbouw), [didactiek](https://delubas.nl/methodes/atlantis-start-groep-3/didactiek), [spelling](https://delubas.nl/methodes/atlantis-start-groep-3/spelling-voor-groep-3).

### Nodig van school
1. **Groep 3:** een foto van de letterlijn of een overzicht van de aangeboden letters. Wanneer zegt de leerkracht de letternaam en wanneer de klank?
2. **Groep 5 en 6** (de categoriekaarten zijn online gevonden): het huidige blok en, als het er komt, een **nagekeken blokdictee** (dat laat zien welke categorieën misgaan). Voor groep 6 ook de nagekeken grammaticatoets: welke woordsoorten en zinsdelen komen erin? Welke regels of geheugensteunen moeten de kinderen gebruiken?
3. **Als het bekend is:** welke spellingmethode groep 5 en 6 vorig jaar gebruikten en wat nog lastig is.

Dek namen, gezichten, cijfers en andere persoonlijke gegevens af. Foto's zijn alleen om te lezen en **komen niet in de repository**. Zet hier zonder namen welke stof en begrippen zijn bevestigd.

## Open vragen

| Vraag | Wanneer nodig? | Advies |
|---|---|---|
| Welke toets in groep 6 heeft de onderdelen "Kaarten", "Tabellen, grafieken en schema's" en "Internet"? | Voor begrijpend lezen | Vraag de naam van de methode; gok niet |
| Welke letters kent groep 3, en wanneer gebruikt de leerkracht de letternaam of de klank? | Voor de inhoud van groep 3 | Vraag dit aan school; gok niet |
| Welke regels en geheugensteunen horen bij de Taaljacht-categorieën? | Voor de hint van de eerste vaardigheid | De kaarten zijn gevonden, de regels niet. Laat de ouder de hint nakijken, of vraag het kind hoe de juf het zegt |
| Opnames voor losse klanken in groep 3? | Voor de eerste vaardigheid van groep 3 | Ja, of opdrachten zonder losse klanken. Wie spreekt ze in? Neem ze op zoals de leerkracht de klank zegt |
| Nooit fout gespelde hele woorden tonen, ook niet op antwoordkaarten? | Voor kiezen uit kaarten | Bij ei/ij toont de hulp nooit een fout heel woord. Voor antwoordkaarten nog onderzoek zoeken |
| Hoe heet de app, en wat worden de kleur en het icoon? | Voor de eerste online versie | Laat de kinderen kiezen; het icoon moet duidelijk anders zijn dan dat van de Reken App |
| Wat wordt het thema van de wereld, en mogen de grootouders erin? | Voor stap 7 | Leg 2–3 thema's voor en vraag apart toestemming voor de namen |
| Wat komt na spelling: groep 2, taal of begrijpend lezen? | Na één week gebruik | Beslis met de resultaten en signalen van school (hoofdstuk 11) |

## Feedback

Zet hier per datum wat de kinderen of de ouder merken, zonder namen. Schrijf bijvoorbeeld "het kind in groep 5".

| Datum | Wie | Wat | Wat doen we ermee? |
|---|---|---|---|
| | | Nog geen gebruik | |
