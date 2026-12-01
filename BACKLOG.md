# Taal-app: backlog

_Laatst bijgewerkt: 2026-12-01 · versie 2026-12-01.1 · nog niet online_

Dit bestand is leidend. `TAAL-APP-OPZET.md` is het startdocument met meer achtergrond; hieronder staat steeds het hoofdstuk erbij. T-nummers zijn besluiten voor deze app. D-nummers horen bij de Reken App.

- **Besloten:** gekozen door de ouder. Staat bij "Besluiten".
- **Overgenomen:** zo werkt de Reken App. Dit blijft zo, tenzij gebruik laat zien dat het voor taal niet past.
- **Voorstel:** nog niet besloten of getest. Leg het voor als de kinderen of de ouder het verschil merken.

---

## Nu (2026-12-01)

**Stap 1 en 2 zijn lokaal klaar.** De taal-app staat los van de Reken App. Ze staat alleen in een lokale git-repository, niet online, en synchronisatie staat uit. Er zijn **nog geen oefeningen**: wie een naam kiest, ziet "Jouw oefeningen komen er binnenkort aan!". Laat de kinderen de app dus nog niet gebruiken.

**Getest** (in een browser op de Mac):
- De scheidingstest, met beide apps op hetzelfde adres: alle controles slagen. Zie "Scheiding".
- De zelfcontrole en de codecontrole slagen.
- Met tijdelijke testopdrachten: lay-out liggend (1024×768) met 330 px zichtbaar, en staand (768×1024) met 600 px zichtbaar. Het eerste antwoordvak was te smal voor woorden en is breder gemaakt.

**Nog niet getest:**
- Een echte iPad (stap 3).
- **Echt Firebase.** In de test is Firebase nagemaakt. Of de opslag die Firebase zelf in de browser aanmaakt echt gescheiden blijft, testen we in stap 8 met het eigen project. De app gebruikt daarvoor alvast een eigen Firebase-naam (`taal-app`).

**Hierna: stap 3, geluid en invoer testen op echte iPads.** Vooraf nodig:
1. Een manier om de proef op de iPads te openen zonder de app online te zetten. Bespreek dit eerst met de ouder. Een lokale server via de wifi is een mogelijkheid, maar dan is hij bereikbaar voor andere apparaten op dat netwerk.
2. Beide iPads: de oude (iOS 15) en een nieuwere, staand en liggend.

**De ouder kan nu al bij school navragen:** de punten onder "Nodig van school". Zonder die informatie kan stap 4 niet beginnen.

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
3. **Geluid en invoer testen** op de oude en een nieuwere iPad, staand en liggend (hoofdstuk 8). De woorden in deze proef tellen niet mee voor het niveau.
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

**Nog niet bekend:** de volledige letterlijn van Atlantis Start, de Taaljacht-categorieën en regels voor groep 5 en 6, en wat elk kind nu leert. Raad dit niet. Neem geen woordreeksen, zinnen of opdrachten over uit schoolboeken of betaalde apps.

### Nodig van school
1. **Groep 3:** een foto van de letterlijn of een overzicht van de aangeboden letters. Wanneer zegt de leerkracht de letternaam en wanneer de klank?
2. **Groep 5 en 6:** een foto van de categoriekaart of -poster, het huidige blok en een recent dictee of huiswerkblad. Welke regels of geheugensteunen moeten de kinderen gebruiken?
3. **Als het bekend is:** welke spellingmethode groep 5 en 6 vorig jaar gebruikten en wat nog lastig is.

Dek namen, gezichten, cijfers en andere persoonlijke gegevens af. Foto's zijn alleen om te lezen en **komen niet in de repository**. Zet hier zonder namen welke stof en begrippen zijn bevestigd.

## Open vragen

| Vraag | Wanneer nodig? | Advies |
|---|---|---|
| Hoe openen we de proef op de iPads, zonder iets online te zetten? | Voor stap 3 | Eerst samen bespreken |
| Welke letters kent groep 3, en wanneer gebruikt de leerkracht de letternaam of de klank? | Voor de inhoud van groep 3 | Vraag dit aan school; gok niet |
| Welke categorieën en geheugensteunen horen bij groep 5 en 6? | Voor de eerste vaardigheid | Gebruik de kaart of poster van school |
| iPad-stem of opnames, en tegels of toetsenbord? | Na de iPad-proef | Kies na de test; groep 3 gebruikt in elk geval tegels |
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
