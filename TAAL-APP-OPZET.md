# Taal-app: basisopzet

_Geschreven op 2026-12-01 vanuit de Reken App, versie 2026-11-20.43._

Dit is het startdocument voor een aparte app voor **spelling, taal en begrijpend lezen**. De kinderen moeten de werking meteen herkennen uit de Reken App. De inhoud en een deel van de regels zijn anders, omdat taal anders werkt dan rekenen.

**Zo gebruik je dit document**
1. Zet het in de map van het nieuwe project.
2. Maak er in de eerste chat een `CLAUDE.md` (werkregels) en een `BACKLOG.md` (doel, besluiten, "Nu", feedback, aansluiting op school) van. Daarna is `BACKLOG.md` leidend.
3. Gebruik de code van de Reken App als startpunt, maar **doe eerst alles uit hoofdstuk 5**. Open de kopie tot die tijd niet via GitHub Pages en log er niet mee in.

D-nummers (zoals D15) verwijzen naar de besluiten in `BACKLOG.md` van de Reken App. De taal-app nummert haar eigen besluiten als T1, T2, enzovoort.

Wat vaststaat en wat niet:
- **Besloten:** gekozen door de ouder (hoofdstuk 1).
- **Overgenomen:** zo werkt de Reken App nu. Dit blijft zo, tenzij gebruik laat zien dat het voor taal niet past.
- **Voorstel:** nog niet besloten of getest. Leg het aan de ouder voor als de kinderen of de ouder het verschil merken.

---

## 1. Besluiten van de ouder (2026-12-01)

| | Besluit | Gevolg |
|---|---|---|
| T1 | **Een aparte app met een eigen wereld** | De spelregels zijn gelijk, maar de sterren, spaarpot, wereld en het verhaal zijn apart. De taal-app leest of wijzigt nooit gegevens van de Reken App. Nadeel: kinderen sparen op twee plekken |
| T2 | **Een eigen weekdoel, standaard 2 dagen** | Het rekendoel verandert niet (standaard 4 dagen). De ouder kan het taaldoel per kind aanpassen |
| T3 | **Eerst spelling voor groep 3, 5 en 6** | Ieder kind oefent op het eigen niveau. Daarna volgen groep 2, taal en begrijpend lezen; die volgorde ligt nog niet vast |

## 2. Doel en principes

Voor elk kind beantwoordt de app één vraag: **"Wat is voor dit kind nu de nuttigste taaloefening?"**

De app is voor vier kinderen, in schooljaar 2026–27 in groep 2, 3, 5 en 6. Ze delen meerdere iPads en gaan op elke iPad verder waar ze waren. De ouder is geen ontwikkelaar.

Overgenomen principes:
- **Vertrouwen eerst.** De app mikt op 75–85% in één keer goed. Een fout wordt nooit bestraft.
- **School is leidend.** De app oefent wat school aanleert, met dezelfde begrippen en stappen. Ze leert geen andere aanpak aan.
- **Het kind eerst.** Wat een kind ziet, gaat voor extra's voor de ouder.
- **Simpel en uitlegbaar.** Vaste regels, geen zelflerend systeem. Het Ouder overzicht laat zien waarom een oefening is gekozen.
- **Leerstof als data.** Een nieuwe groep of categorie toevoegen is vooral data toevoegen.
- **Gebruik bepaalt de volgende stap.** Klein bouwen, laten gebruiken, de resultaten bekijken en dan pas kiezen.
- **Zo min mogelijk gegevens.** Zie hoofdstuk 10.

## 3. Wat voor de kinderen hetzelfde blijft

### Schermen en vaste volgorde

1. **Naam kiezen**, elke keer opnieuw. Dat voorkomt oefenen onder de naam van een ander.
2. **Startscherm:** begroeting, weekstippen, spaarpot, volgend doel, één grote startknop en de knop naar de eigen wereld.
3. **Oefenen:** voortgangsbalk zonder klok, pauzeknop, opdracht, hulp **boven** het antwoord, en "Controleer".
4. **Samenvatting:** wat goed ging, wat nog oefening vraagt, de verdiende sterren, de weekstippen en de weg naar de eigen wereld.
5. **Ouder overzicht:** sessies, niveaus met uitleg, back-up en "Controleer de app op dit apparaat".

Knoppen, kaarten, lettergroottes en plaatsing komen uit `style.css`. De taal-app krijgt wel een **eigen hoofdkleur, icoon en titel**, zodat een kind op het beginscherm de juiste app kiest. Voorstel: paars, met `--primary: #6b5bb5` en `--primary-dark: #51439e`. De kleuren voor hulp, goed en uitleg blijven gelijk. Het groen staat ook los in `parent.html` en in `theme-color` in `index.html`.

### Een sessie

| Onderdeel | Overgenomen regel |
|---|---|
| Lengte | 8 minuten; groep 3: 5 minuten; later groep 2: 10 opdrachten. Een lopende opdracht mag af |
| Samenstelling | 4–6 vaardigheden, normaal hooguit 2 uit dezelfde hoofdgroep. Zwakke vaardigheden komen vaker aan bod |
| Begin | 2 opdrachten uit vaardigheden die al goed gaan (als die er zijn) |
| Nieuw of lastig | Eerst een uitgewerkt voorbeeld met "Nu ik!" (D17). Dat telt niet mee als opdracht |
| Goed antwoord | Korte reactie, na 1,5 seconde vanzelf verder |
| Fout antwoord | Gerichte tip of eerste hint → tweede hint → uitwerking. Het kind leest de uitwerking en tikt zelf op "Volgende" |
| Na een uitwerking | Eerst iets wat goed gaat, later opnieuw een soortgelijke opdracht |
| Zelfde fout opnieuw | Telt één keer per opdracht niet mee; de tip licht op |
| Leeg of ongeldig | Vriendelijke melding; telt niet als fout |
| Al beheerst | Eén keer per sessie, met normaal hooguit één beheerste vaardigheid per sessie |
| Pauze | Met de knop, en vanzelf als de app naar de achtergrond gaat. Pauzetijd telt niet mee |

### Belonen

| Onderdeel | Regel |
|---|---|
| Opdracht goed, ook met hulp | 1 ster |
| Sessie af | 5 sterren |
| Niveau omhoog | 3 sterren |
| Weekdoel gehaald | 10 sterren |
| Nieuwe figuur bij | 25, 50, 100, 150, 200, 300, 400, 500, 650, 800, 1000, 1250, 1500 en 2000 sterren |

- **Verdiend blijft verdiend.** Het totaal aan verdiende sterren daalt nooit. Iets kopen verlaagt alleen de spaarpot.
- **Er is geen dagreeks.** Alleen het weekdoel telt, en over een gemiste week zegt de app niets.
- **In de wereld kijken mag altijd.** Kopen kan op een dag waarop het kind een taalsessie heeft afgemaakt. Een rekensessie telt niet.
- **Figuren en verhaal:** een nieuwe figuur opent een hoofdstuk en soms nieuwe spullen. Een kind kan sparen voor één ding. De betaalde prijs wordt per aankoop bewaard.
- **Doel met het gezin:** de ouder kan zo'n doel instellen. Aankopen verlagen de voortgang daarvan niet.

**De eigen wereld:** het thema, de figuren, het verhaal en de winkel moeten nieuw zijn; `js/park.js` en `COLLECTION` in `js/motivation.js` zijn alleen een voorbeeld voor de werking. De ouder kiest het thema en leest alle hoofdstukken vooraf. De verhaalnamen van de grootouders zijn alleen voor de Reken App goedgekeurd, dus **vraag eerst toestemming** voordat je ze hier gebruikt. Gebruik alleen emoji die iOS 15 kent (t/m Emoji 13.0).

### Nog niet in versie 1
- **Tempo-ronde:** tijdsdruk past niet bij nadenken over spelling.
- **Thema-ronde:** pas toevoegen als gewone sessies goed lopen. Bij rekenen deed één kind een tijd lang alleen nog thema-rondes.

## 4. Niveauregels: het startpunt

De regels staan in `js/mastery.js`. Neem eerst de werking over en pas de grenzen aan op basis van echt gebruik.

- **Niveaus:** elk niveau heeft een groep-label voor het **begin** van dat schooljaar. Een nieuwe vaardigheid start één niveau onder de schatting voor de groep, met niveau 1 als ondergrens. Als genoeg vaardigheden een vast niveau hebben, telt ook mee hoe het kind het daar doet.
- **Bovengrens:** hooguit één groep boven de eigen groep.
- **Snelle start:** tijdens de eerste 6 antwoorden gaat een kind na 3 vlotte, goede antwoorden op rij omhoog, maar niet boven het niveau van de eigen groep. Bij 2 fouten in de laatste 3 antwoorden gaat het omlaag. Na de eerste daling stopt de snelle start.
- **Daarna omhoog:** pas bij minstens 90% vlotte, goede antwoorden in een reeks van 8. In de praktijk betekent dat 8 van de 8.
- **Daarna omlaag:** bij minder dan 50% goed, na minstens 6 antwoorden.
- **Uitwerking nodig:** één niveau omlaag, maar hooguit één daling per vaardigheid per sessie.
- **Zwak:** minder dan 75% goed, na minstens 5 antwoorden op dit niveau. Onder 60% komt elke sessie eerst een voorbeeld. Voorkennis houdt een nieuwe vaardigheid pas tegen als die ook onder de 60% zit.
- **Alleen de eerste poging** telt als goed of fout voor het niveau. Een opdracht die met hulp lukt, levert wel een ster op.
- **Na een niveauwisseling** begint de telling van recente antwoorden opnieuw.
- **Niveaus worden als nummer bewaard.** Een niveau ertussen zetten verschuift kinderen ongemerkt. Doe dat alleen met een omzetting, of als nog geen kind erboven zit.

**Voor taal opnieuw bepalen:**
- **"Traag" (nu 90 seconden):** kies per soort opdracht een grens. Luistertijd telt niet mee, en bij begrijpend lezen mag langzaam lezen nooit nadelig zijn.
- **Willekeurig getyp:** de huidige controle telt cijfers en werkt niet voor woorden.
- **Gissen:** bij kiezen uit kaarten kan een kind goed gokken. Zulke antwoorden mogen niet zonder meer even zwaar tellen als een zelf geschreven woord.
- **Aantal vaardigheden:** één spellingcategorie is één vaardigheid. Het veld `category` in de code is een **hoofdgroep** (zoals "Klinkers") en dus geen spellingcategorie. Zet niet alles in één hoofdgroep "Spelling", want dan werkt de spreiding binnen een sessie niet. Begin per groep met minstens 4 vaardigheden, verdeeld over minstens 2 hoofdgroepen.

## 5. Eerst doen: de apps volledig scheiden

**Waarom dit belangrijk is.** Onder hetzelfde GitHub-account staan beide apps op hetzelfde webadres (`…github.io`), alleen in een andere map. Voor de browser is dat **één site met één gedeelde opslag**. Een gewone kopie gebruikt dezelfde opslagnamen en cloudgegevens, en kan dus rekenvoortgang overschrijven. Een andere map of repository voorkomt dat niet.

Doe dit **voordat de kopie online staat of iemand inlogt**:

| Onderdeel | Waar | Wat moet er gebeuren |
|---|---|---|
| Voortgang op de iPad | `STORAGE_KEY` en `PRE_CLOUD_BACKUP_KEY` in `js/storage.js` | Geef ze namen die met `taal-app-` beginnen |
| Synchronisatiegegevens | `LINKED_KEY`, `SYNCED_KEY` en `BASE_KEY` in `js/cloud.js` | Ook `taal-app-` |
| Zelfcontrole | De testsleutel in `js/selftest.js` | Ook `taal-app-` |
| Cloud | `js/cloud-config.js` | Zet `window.FIREBASE_CONFIG = null`. Vul dit pas in met de gegevens van het nieuwe Firebase-project |
| Back-up | `BACKUP_FORMAT` in `js/storage.js`; bestandsnamen en teksten in `js/parent.js` | Gebruik `taal-app-backup`. De app moet een reken-back-up weigeren, en andersom |
| Back-ups buiten GitHub houden | `.gitignore` | Voeg `taal-app-backup-*.json` toe **voordat** de eerste back-up wordt gemaakt |
| Oude omzettingen | `MIGRATIONS` en `migrateState()` in `js/storage.js` | Verwijder de oude rekenomzettingen, maar bewaar de werking. Een nieuwe iPad begint met alle omzettingen als "gedaan" |
| Oude reparaties | `repairProfile` in `js/storage.js`, en alles in `js/cloud.js` en `js/selftest.js` dat die gebruikt | Volledig verwijderen: alleen bedoeld voor oude rekengegevens |
| Namen en teksten | `index.html`, `parent.html`, `js/*.js`, iconen | Zoek op `reken` en `som`, en beoordeel elke plek. Dit is niet alleen tekst vervangen |
| Versie | `APP_VERSION`, elke `?v=` en `data-version` | Begin met een eigen versie, overal gelijk |
| Lokale server | `.claude/launch.json` (staat niet op GitHub) | Naam `taal-app`, poort 8766 |

**Voorstel: een eigen Firebase-project** (gratis, in de EU). Dan kan een fout in de taal-app de rekengegevens in de cloud niet raken. Ook staat het inloggen los: bij één gedeeld project kan uitloggen in de ene app je ook in de andere uitloggen. Een uitgelogde iPad veroorzaakte eerder verloren rekenvoortgang (D20). De ouder moet wel eenmalig een project aanmaken, Google-login aanzetten, het GitHub Pages-adres toestaan en de regels uit `firestore.rules` publiceren. Controleer daarna dat een ander account niets kan lezen.

De ouder voert de kinderen eenmalig opnieuw in. **Kopieer geen profielen, niveaus of sterren uit de Reken App.**

**De gedeelde opslagruimte:** beide apps gebruiken ook dezelfde beperkte ruimte in de browser. `saveState()` geeft nu geen melding als opslaan mislukt. Laat de taal-app dat wel melden, beperk het aantal bewaarde sessies en zet geen geluid in `localStorage`.

**Klaar als dit klopt:**
- Zet in een testbrowser in beide apps een testkind. Oefenen, verwijderen, herstellen en in- of uitloggen in de ene app verandert niets in de andere. Test beide kanten op, met **beide apps op hetzelfde testadres** (zelfde poort, andere map). Op poort 8765 en 8766 hebben ze elk hun eigen opslag, en bewijst de test niets.
- Beide apps weigeren elkaars back-up.
- De zelfcontrole geeft een fout als een opslagnaam niet met `taal-app-` begint. Bewijs dat met een expres foute naam.

## 6. Techniek en bestanden

Net als de Reken App: gewone HTML, CSS en JavaScript, zonder bouwstap. De scripts zijn globaal, dus hun volgorde in `index.html` telt. `js/cloud.js` is de enige module. De app staat op GitHub Pages en werkt zonder internet door zodra de pagina geladen is; een eerste start zonder internet is niet geregeld. `localStorage` is de werkkopie en de cloud synchroniseert.

| Bestand in de Reken App | Wat doen we ermee? |
|---|---|
| `js/mastery.js` | Werking overnemen, grenzen aanpassen (hoofdstuk 4) |
| `js/profiles.js` | Overnemen: groepen gaan op 1 augustus vanzelf omhoog. Weekdoel wordt 2. Voorlezen moet bij elk dictee kunnen, niet alleen t/m groep 4 |
| `js/motivation.js` | Regels overnemen, figuren vervangen |
| `js/park.js` | Werking van spaarpot, plaatsen en winkel overnemen; wereld en verhaal vervangen |
| `js/storage.js`, `js/cloud.js` | Overnemen na hoofdstuk 5. Dit samenvoegen voorkomt dat iPads voortgang overschrijven, dus bouw het niet opnieuw |
| `js/app.js` | Schermen, sessieverloop, pauze, schaling en toetsenbordgedrag overnemen. Controle van antwoorden, rekenplaatjes en hulpsommen vervangen. Dit bestand is groot: splits taalonderdelen af |
| `js/hints.js` | Vorm overnemen, inhoud vervangen |
| `js/selftest.js` | Werking en algemene controles overnemen, rekencontroles vervangen |
| `js/parent.js`, `parent.html`, `index.html`, `style.css`, `js/utils.js`, `firestore.rules` | Overnemen en aanpassen |
| `js/tempo.js` | Niet meenemen. Verwijder ook de verwijzingen ernaar, ook bij het samenvoegen en in de zelfcontrole |
| `curriculum/*`, `js/exercises/*` | Niet meenemen. Kijk wel hoe kaarten, voorlezen en luisteren in `kleuter.js` werken |

**Synchronisatie:** `mergeProfile()` voegt alleen bekende onderdelen echt samen, zoals sterren, vaardigheden, oefendagen en het park. Bij een **nieuw** veld met wijzigingen op twee iPads wint één versie. Een lijst met woorden om te herhalen heeft dus een eigen samenvoegregel en tests nodig. Bewaar die lijst per woord-id, met het laatste resultaat en moment.

### Voorstel: zo leggen we leerstof vast

De voorbeelden laten alleen de vorm zien. De groepen, niveaus en regels zijn **nog niet** met school vergeleken.

```js
// curriculum/spelling.js: één spellingcategorie = één vaardigheid
CURRICULUM.skills.push({
  id: 'ei_ij', name: 'Woorden met ei of ij',
  category: 'Klinkers',            // hoofdgroep voor spreiding binnen de sessie
  domain: 'spelling', description: 'Onthouden of je ei of ij schrijft.',
  exerciseType: 'woord', implemented: true,
  groepen: [5, 6], prerequisites: [],
  tiers: [                          // groep = begin van dat schooljaar
    { tier: 1, groep: 5, wordList: 'ei_ij_1', modes: ['aanvullen'] },
    { tier: 2, groep: 6, wordList: 'ei_ij_2', modes: ['aanvullen', 'dictee'] }
  ]
});

// woorden/ei_ij.js: het woord en alles wat erbij hoort, vooraf nagekeken
WORD_LISTS.ei_ij_1 = [
  { id: 'trein', word: 'trein', sentence: 'De trein staat op het station.',
    gap: 'tr__n', missing: 'ei' }
];
```

De functie die de opdracht maakt, levert in elk geval `exerciseType`, `prompt`, `speech`, `correctAnswer` en `hintContext`. Bij typen hoort daar ook `answerFields` bij. Waar nodig levert ze ook `answerMode`, `choices`, `checkAnswer(values)` en `mistakeTips`. Kaartantwoorden zijn bij rekenen getallen; maak die code geschikt voor tekst. Vervang ook `readAnswer()` en `formatAnswer()`, want die lezen en tonen getallen, en pas de antwoordcontrole daarop aan. Alleen een andere `checkAnswer` is niet genoeg.

## 7. Spelling oefenen

### Voorstel voor de opdrachten
- **Groep 3:** luisteren en een klank of letter kiezen; daarna korte woorden bouwen met lettertegels. Geen iPad-toetsenbord.
- **Groep 5 en 6:**
  1. **Categorie kiezen** als voorbereiding. Het niveau hangt niet alleen hiervan af.
  2. **Aanvullen:** alleen het lastige stukje invullen (`tr__n`).
  3. **Luister en schrijf:** het woord, een zin en weer het woord horen, daarna het hele woord schrijven. Dit laat het best zien of een kind het woord kan spellen.

Toon het hele goede woord **niet** voordat het kind het schrijft. Anders schrijft het kind het alleen over. De uitwerking laat het woord wel zien. Daarna schrijft het kind het later nog eens, **uit het hoofd**.

**Voorstel: toon geen fout gespelde hele woorden**, ook niet als antwoordkaarten. Een kind kan een foute schrijfwijze onthouden. Zoek hier onderzoek bij voordat dit een vaste regel wordt. Een kind zijn eigen antwoord laten verbeteren mag wel.

### Hulp bij fouten
1. **Gerichte tip** als de fout duidelijk past bij de categorie, anders een eerste hint: "Luister nog eens. Welk soort woord is dit?"
2. **De schoolregel of geheugensteun**, in de woorden van school.
3. **De uitwerking:** het goede woord met het lastige stukje gemarkeerd en een korte uitleg.

Verzin geen regel voor woorden die je moet onthouden. Als niet duidelijk is wat het kind fout deed, krijgt het een algemene hint.

### Woorden herhalen
Bij rekenen volstaat meestal een soortgelijke som, maar bij spelling telt ook **het woord zelf**. Voorstel: laat een fout woord later in de sessie terugkomen, met andere woorden ertussen, en nog een keer in een volgende sessie. Blijft het goed gaan, dan verdwijnt het uit de lijst. Beperk de lijst tot 20 woorden per kind, zodat een sessie niet alleen uit fouten bestaat. Houd die herhaling apart van het niveau: een pas getoond woord dat meteen goed wordt herhaald, bewijst nog niet dat het kind de categorie beheerst.

### Woordenlijsten
- **Schrijf eigen zinnen en kies zelf woorden.** Neem geen woordreeksen, zinnen of opdrachten over uit schoolboeken of betaalde apps.
- **Controleer elk woord** bij een betrouwbare bron, zoals woordenlijst.org. Laat ook iemand de categorie, zin en hint nakijken. Een computer kan niet bevestigen dat een uitleg klopt.
- **Voorstel:** begin met minstens 30 woorden per niveau. Is een categorie daarvoor te klein, neem dan minder en laat andere vaardigheden de sessie aanvullen.
- **Gelijk klinkende woorden** (zoals *hart* en *hard*) krijgen altijd een zin die duidelijk maakt welk woord bedoeld is.
- **De zelfcontrole kijkt naar** dubbele id's, lege velden, ontbrekende woordenlijsten, onmogelijke antwoorden en of `gap` + `missing` precies het woord vormt. Ook mag het antwoord niet al zichtbaar zijn.

### Antwoorden controleren
- Verwijder spaties voor en achter het antwoord en zet tekst om met `normalize('NFC')`. Zie rechte en gekrulde apostrofs als hetzelfde teken.
- **Verwijder geen accenten, trema's, koppeltekens of apostrofs.** Die horen bij de spelling, dus het kind moet ze ook kunnen invoeren.
- Hoofdletters tellen alleen als de opdracht daarover gaat. Meer dan één goede schrijfwijze leg je per woord vast.

## 8. Geluid en toetsenbord: eerst testen op echte iPads

Doe dit **voordat** alle woordenlijsten en schermen worden gemaakt. Test de oude iPad (iOS 15) en een nieuwere iPad, elk staand en liggend.

### Geluid
- De huidige app gebruikt de Nederlandse stem van de iPad. Die klinkt niet op elke iPad gelijk. Laat de ouder de woorden en zinnen beluisteren; een stem die bij rekenen werkt, is niet vanzelf duidelijk genoeg voor een dictee.
- **Gebruik de iPad-stem niet zomaar voor losse klanken.** Voor groep 3 zijn opgenomen klanken waarschijnlijk nodig. Dat is nog een keuze voor de ouder. Gebruik alleen geluid waarvan de rechten duidelijk zijn. Een stem van iemand uit het gezin is persoonlijk: **zet die niet zonder toestemming in de openbare repository**.
- Start het geluid na een tik. Geef elke dicteeopdracht een grote 🔊-knop die het kind vaker mag gebruiken. Laat het geluid stoppen bij pauze, een volgende opdracht of een ander scherm.
- Is er geen goede Nederlandse stem? Toon dan een duidelijke melding en kies opdrachten zonder dictee. Geluid dat niet werkt, telt nooit als fout. Toon het woord niet als vervanging, want dan ziet het kind het antwoord.
- **Spraakherkenning hoort niet in versie 1.** Die vertelt ook niet hoe een woord gespeld moet worden. Bij de Reken App is dit nog een proef, en Safari stuurt de stem naar Apple (D26).

### Toetsenbord
- Probeer op gewone tekstvelden `autocomplete="off"`, `autocorrect="off"`, `autocapitalize="none"` en `spellcheck="false"`, zonder cijfertoetsenbord. **Dit is geen garantie dat de iPad geen woorden voorstelt.** Test dat op een echte iPad.
- Kan de iPad het antwoord alsnog voorstellen of verbeteren? Gebruik dan eigen lettertegels of een eigen toetsenbord, met de benodigde leestekens en letters met accenten. Voor groep 3 zijn tegels het uitgangspunt.
- Let ook op toetsenborden die aan de iPad zitten, schrijven met de Apple Pencil en dicteren via de microfoonknop van het toetsenbord.
- Bij getypte antwoorden blijft het invoerveld bestaan en houdt het de focus. Ook 🔊 en "Controleer" mogen de focus niet overnemen.

**Doorgaan als dit klopt:** op de oude en de nieuwere iPad is het geluid goed te verstaan, geeft de iPad het antwoord niet weg en lukt een hele opdracht zonder scrollen. Lukt dat niet, pas dan eerst de manier van luisteren of antwoorden aan.

## 9. Aansluiting op school

De schoolnaam staat hier bewust niet. Dit komt uit de **schoolgids 2026–2027**, blz. 9, 10 en 14, bekeken op 2026-12-01. De ouder heeft de link in de chat gekregen. Zet die niet in de openbare repository.

| Onderdeel | Wat school gebruikt | Wat dit voor de app betekent |
|---|---|---|
| Groep 2 | Vooral thema's, weinig methodes; **Krullenbol** bereidt voor op schrijven | Later. Krullenbol zegt niets over de volgorde van klanken en letters |
| Leren lezen, groep 3 | **Atlantis Start** (Delubas) | Versie 1 moet de letters in dezelfde volgorde aanbieden. De gids noemt geen aparte spellingmethode voor groep 3 |
| Spelling en grammatica, vanaf groep 4 | **Taaljacht** (Zwijsen), door school "taalverzorging" genoemd | De basis voor versie 1 in groep 5 en 6 |
| Technisch en begrijpend lezen, groep 4–8 | **Atlantis** (Delubas) | Voor later. De gids noemt Nieuwsbegrip en Taaljacht Tekstbegrip niet |
| Handschrift, vanaf groep 3 | **Pennenstreken** | Geen doel van versie 1; let wel op herkenbare letters |

De school koos Taaljacht in 2025–26. In de doelen voor **2026–27** staat dat school de nieuwe methodes voor spelling, handschrift en leren lezen "dit jaar" invoert. Waarschijnlijk kregen de kinderen in groep 5 en 6 vorig jaar nog een andere spellingmethode, maar de gids noemt die niet. **Ga er dus niet van uit dat ze alle eerdere Taaljacht-stof al kennen.**

### Wat de uitgevers vertellen
- **Taaljacht:** 8 blokken van 4 weken, met per week 1 grammaticales en 3 spellinglessen van 30 minuten. De methode herhaalt categorieën vaak en heeft dagelijkse dictees, een weekdictee en een controledictee. De aanpak gebruikt uitgangspunten van "Zo leer je kinderen lezen en spellen". [1]
- **Categorie kiezen:** in een ervaring van een school op de site van de uitgever kruisen kinderen eerst de categorie aan. Dat past bij ons voorstel, maar bevestigt niet hoe deze school werkt. [2]
- **Woorden met ei en ij:** een werkblad voor groep 5, blok 3, gebruikt "korte ei" en "lange ij" en noemt een ei-lied en een ei-kaart. Dit is maar één voorbeeld, geen volledige lijst van categorieën. [3]
- **Werkwoordspelling:** begint in groep 6, blok 7, dus **niet in versie 1**. De grammaticabegrippen daarvoor worden eerder opgebouwd. [1][4]
- **Atlantis Start:** een voorbeeldles beschrijft twee nieuwe letters per week. [5] Letters krijgen hun alfabetnaam: *a* heet "aa" en *e* heet "ee". Vanaf het begin leren kinderen dat een letternaam iets anders is dan een klank, en dat letters verschillend kunnen klinken. [6][7] Zeg in de app dus duidelijk "letter" of "klank", en gebruik niet zomaar "ah" of "eh" als letternaam.
- **Spelling in groep 3:** Atlantis Start geeft bijna dagelijks spellinguitleg, met opdrachten op verschillende niveaus. Sommige kinderen schrijven een letter, andere een heel woord. [8]

**Niet gevonden:** de volledige volgorde van letters in Atlantis Start, alle Taaljacht-categorieën en regels voor groep 5 en 6, en wat elk kind nu precies leert. De informatie van uitgevers beschrijft de methode, niet wat er in deze klas gebeurt. Wat hierover in de app komt, moet eerst met lesmateriaal of de leerkracht worden gecontroleerd.

### Dit heeft de ouder nodig van school
1. **Groep 3:** een foto van de letterlijn of een overzicht van de aangeboden letters. Vraag ook wanneer de leerkracht de letternaam zegt en wanneer de klank. **Zonder de aangeboden letters kunnen de woorden voor groep 3 niet worden vastgesteld.**
2. **Groep 5 en 6:** een foto van de categoriekaart of -poster, het huidige blok en een recent dictee of huiswerkblad. Vraag ook welke regels of geheugensteunen kinderen moeten gebruiken.
3. **Als het bekend is:** welke spellingmethode groep 5 en 6 vorig jaar gebruikten en wat nog lastig is.

Dek namen, gezichten, cijfers en andere persoonlijke gegevens af voordat je foto's deelt. Gebruik foto's alleen om de aansluiting te controleren. **Zet ze niet in de repository en kopieer geen opdrachten.** Leg in `BACKLOG.md` zonder namen vast welke stof en begrippen zijn bevestigd.

### Openbare bronnen
Bekeken op 2026-12-01. Ook een uitgever kan zijn pagina's later wijzigen.

1. [Taaljacht: hoe werkt het?](https://www.zwijsen.nl/lesmethodes/taaljacht/hoe-het-werkt/)
2. [Taaljacht: overzicht en ervaringen](https://www.zwijsen.nl/lesmethodes/taaljacht/)
3. [Taaljacht: werkblad groep 5, blok 3](https://www.zwijsen.nl/app/uploads/2026/01/TJS_gr5_b3_lwb.pdf)
4. [Taaljacht: werkwoordspelling](https://www.zwijsen.nl/taal/taaljacht-werkwoordspelling-een-stevige-basis/)
5. [Atlantis Start: een dag in groep 3](https://delubas.nl/kennis-en-inspiratie/een-dag-in-groep-3-met-atlantis-start)
6. [Atlantis Start: letters en klanken](https://delubas.nl/kennis-en-inspiratie/letters-en-klanken-de-verborgen-uitdaging-in-groep-3)
7. [Atlantis Start: doelen groep 3](https://delubas.nl/methodes/atlantis-start-groep-3/slo-doelen-groep-3)
8. [Atlantis Start: spelling](https://delubas.nl/methodes/atlantis-start-groep-3/spelling-voor-groep-3)

## 10. Privacy en openbare code

Ook deze repository is openbaar als we GitHub Pages op dezelfde gratis manier gebruiken.

- **Zet geen** namen, geboortedata, schoolnaam, foto's, schoolresultaten of back-ups in code, commits, documenten of testgegevens. Schrijf bijvoorbeeld "het kind in groep 6".
- Back-ups die de ouder in een chat deelt, zijn alleen om te lezen. Sla ze niet op in het project.
- De cloud bewaart alleen wat nodig is: voornaam, groep en schooljaar, instellingen voor doelen, sterren, oefenresultaten met voortgang en de eigen wereld. Voor taal horen daar ook de antwoorden in oefeningen en de lijst met woorden om te herhalen bij. Bewaar geen geboortedatum, geluid of ingesproken antwoorden.
- **Versie 1 heeft geen vrije schrijfopdrachten.** Een kind kan daarin persoonlijke dingen typen. Bespreek eerst met de ouder wat er met die tekst gebeurt.
- Gezinsdata zijn alleen toegankelijk voor het ingelogde account van de ouder. Dat wordt geregeld met `firestore.rules`. De Firebase-webconfiguratie is niet geheim; **de toegangsregels beschermen de data**.
- Stuur antwoorden of teksten van kinderen niet naar een AI-dienst. De niveaus werken met vaste regels.

## 11. Later: groep 2, taal en begrijpend lezen

**Groep 2:** kies eerst met de ouder wat het kind gaat oefenen, zoals rijmen of beginklanken, en vergelijk dat met wat school doet. Alles wordt voorgelezen; antwoorden gaat met grote kaarten, zonder lezen of typen. Gebruik de ronde van 10 opdrachten uit D26.

**Taal:** kies eerst één afgebakend doel, zoals woordenschat of grammatica. Controleer wat school behandelt. Neem spelling niet zomaar als niveau voor de andere taalonderdelen.

**Begrijpend lezen is meer dan een andere soort vraag:**
- Gebruik **eigen teksten**, of teksten die we aantoonbaar mogen gebruiken. De ouder leest elke tekst, vraag, uitleg en elk goed antwoord **vooraf**. Maak niet automatisch nieuwe teksten terwijl het kind oefent.
- Werk met één korte tekst en een paar vragen die erbij horen. Een tekst mag de sessie langer maken. De huidige sessie op tijd en met losse vaardigheden past daar niet goed bij.
- De tekst blijft terug te lezen bij elke vraag. Het scherm mag dus scrollen: de regel "alles past op één scherm" geldt hier niet. Maak tekst niet tot 60% kleiner om haar te laten passen.
- Vraag niet alleen naar letterlijke feiten, maar ook naar verbanden en conclusies die uit de tekst volgen. Als de achtergrondkennis van een kind meer bepaalt dan de tekst, werkt de vraag niet goed.
- Een hint verwijst eerst naar het juiste deel van de tekst en helpt daarna bij het denken. De uitwerking laat zien **waar in de tekst** het antwoord op steunt.
- Houd voorlezen en zelf lezen apart bij de resultaten. Een voorgelezen tekst laat niet zien hoe goed een kind zelf leest.
- Bepaal apart hoe moeilijk de tekst en de vraag zijn. Langzaam lezen geeft geen nadeel. Een fout antwoord laat niet altijd zien of de tekst, de vraag of iets anders lastig was.
- Onthoud welke teksten een kind heeft gelezen. Alleen het herhalen van dezelfde tekst bewijst niet dat het begrijpend lezen beter gaat.

## 12. Lessen van de iPads

- **Oude iPad (iOS 15):** controleer of een nieuwe browserfunctie bestaat voordat je die gebruikt. Start extra's via `optionalFeature()`, zodat een fout de app niet blokkeert. Gebruik geen regex lookbehind. `speechSynthesis.addEventListener` ontbreekt daar.
- **Toetsenbord:** het iPad-toetsenbord schuift over de pagina; de pagina wordt niet korter. Gebruik voor spellingopdrachten `visualViewport`, `fitSessionToScreen()` en de klasse `wide-short`, en geen media queries op hoogte. Test op 1024×768 met een nagebootste zichtbare hoogte van ongeveer 330 px. **Maak het venster zelf niet kleiner.** Test ook staand.
- **Focus:** maak tekstvelden één keer aan en gebruik ze opnieuw. iPads openen het toetsenbord alleen na een tik. Houd de focus ook vast als de app vanzelf doorgaat. Tekst in invoervelden is minstens 16 px, anders zoomt de iPad in.
- **Inloggen:** gebruik Google-login in een gewoon browsertabblad. Voeg geen `apple-mobile-web-app-capable` of manifest voor een losstaande app toe.
- **Oude versies:** `<html data-version>` moet gelijk zijn aan `APP_VERSION`. Houd de controle op verouderde pagina's en de grijze regel met technische gegevens.
- **Problemen zoeken:** vraag om een foto van die grijze regel of van "Controleer de app op dit apparaat".
- **Opslag:** Safari kan lokale gegevens wissen. Synchronisatie en back-ups blijven nodig. **Een uitgelogde iPad toont een duidelijke waarschuwing op het scherm waar kinderen hun naam kiezen.**

## 13. Versie 1: bouwvolgorde

Elke stap moet kloppen voordat de volgende begint:

1. **Project maken:** nieuwe map en repository, met een eigen `CLAUDE.md` en `BACKLOG.md`.
2. **Apps scheiden:** hoofdstuk 5 helemaal afronden en testen. Synchronisatie blijft nog uit.
3. **Geluid en invoer testen:** een kleine proef volgens hoofdstuk 8 op echte iPads. De woorden in deze proef tellen niet mee voor het niveau.
4. **Stof bevestigen:** informatie van school verzamelen (hoofdstuk 9). Laat de ouder de categorieën, geheugensteunen en eerste woordenlijsten nakijken.
5. **Eén vaardigheid helemaal af:** één categorie voor groep 5 of 6, van voorbeeld en hulp tot niveau, herhaling, resultaten, pauze en opslag.
6. **Spelling uitbreiden:** genoeg vaardigheden voor groep 3, 5 en 6. Moet groep 3 wachten op de letters van school? Bouw dan verder aan groep 5 en 6, maar noem versie 1 nog niet af.
7. **Eigen wereld toevoegen:** de ouder kiest het thema en keurt het verhaal goed. Controleer de spaarpot, aankopen en vrijgespeelde hoofdstukken.
8. **Synchronisatie aanzetten:** gebruik het eigen Firebase-project. Test met twee browsers, ook als één ervan offline of uitgelogd is geweest. Doe daarna dezelfde test op twee iPads.
9. **Kinderen laten oefenen:** bekijk na één week de resultaten en kies dan pas wat volgt.

**Versie 1 is klaar als:**
- kinderen in groep 3, 5 en 6 zelf een sessie op hun niveau kunnen starten en afmaken;
- de zelfcontrole slaagt en alle woorden, zinnen en hulp inhoudelijk zijn nagekeken;
- elke opdracht met geluid bruikbaar is op de oude en nieuwere iPad, zonder dat de iPad het antwoord geeft;
- fouten nuttige hulp geven en later terugkomen, zonder de sessie over te nemen;
- de eigen sterren, wereld en het weekdoel van 2 dagen werken;
- voortgang van twee iPads goed samenkomt, inclusief de woorden om te herhalen;
- de tests laten zien dat de Reken App niet verandert.

**Na één week kijken we naar:** afgemaakte sessies per kind, het percentage in één keer goed, sessies die na een uitwerking stoppen, problemen met geluid of invoer, woorden die terugkomen en of kinderen **ook nog rekenen**. Bekijk de resultaten per categorie en per soort opdracht. Kiezen uit kaarten kan een hogere score geven dan een dictee.

## 14. Testen, publiceren en samenwerken

**Voor elke nieuwe versie:**
1. Verhoog de versie tegelijk in `js/utils.js`, `index.html` en `parent.html`.
2. Draai `runSelfTest()` op `parent.html`. Breid de controle uit voor elk nieuw soort opdracht en bewijs met een expres foute opdracht dat de controle werkt.
3. Laat de zelfcontrole elk woord nalopen, niet alleen een steekproef. Test ook antwoorden met hoofdletters, accenten, een trema, een koppelteken en een apostrof.
4. Test de moeilijkste schermen staand en liggend: een lange zin, 🔊, lettertegels en een hint van twee regels.
5. Voer `/code-review` uit, los belangrijke problemen op en meld wat je niet oplost.
6. Commit en push **alleen als de ouder daarom vraagt of dit proces voor het nieuwe project heeft goedgekeurd**. Controleer daarna of de nieuwe versie op GitHub Pages staat.
7. Zet besluiten en lessen uit het gebruik in `BACKLOG.md`. Meld eerlijk wat je hebt getest en **wat nog op een echte iPad moet gebeuren**.

**Samenwerken met de ouder:**
- Begin elke chat met `git pull` zodra het project een externe repository heeft. Er kunnen meerdere chats aan hetzelfde project werken. Gebruiken twee chats hetzelfde versienummer? Neem dan het hoogste nummer + 1.
- Antwoord in de taal van de ouder. Teksten voor kinderen zijn altijd in het Nederlands.
- Leg keuzes uit in gewone taal, geef een advies en vraag alleen iets als het antwoord voor de kinderen of de ouder verschil maakt. Kleine technische keuzes maak je zelf.
- Spreek de ouder tegen als een idee botst met een besluit of bewijs. Controleer uitspraken over school bij de bron.
- Maak bij grotere wijzigingen eerst een plan. Kleine problemen mag je meteen oplossen.
- Start de lokale server met het previewhulpmiddel (`taal-app`), niet via de shell.

## 15. Nog open

| Vraag | Wanneer nodig? | Advies |
|---|---|---|
| Wordt het een eigen Firebase-project? | Voor synchronisatie | Ja, om rekengegevens en het inloggen apart te houden |
| Welke letters kent groep 3, en wanneer gebruikt de leerkracht de letternaam of de klank? | Voor de inhoud van groep 3 | Vraag dit aan school; gok niet |
| Welke categorieën en geheugensteunen horen bij groep 5 en 6? | Voor de eerste vaardigheid | Gebruik de kaart of poster van school |
| IPad-stem of opnames, en tegels of toetsenbord? | Na de iPad-proef | Kies na de test; groep 3 gebruikt in elk geval tegels |
| Hoe heet de app en wat wordt het icoon? | Voor de eerste online versie | Laat de kinderen kiezen; het icoon moet duidelijk anders zijn dan dat van de Reken App |
| Wat wordt het thema van de wereld, en mogen de grootouders erin? | Voordat we de wereld bouwen | Leg 2–3 thema's voor en vraag apart toestemming voor de namen |
| Wat komt na spelling: groep 2, taal of begrijpend lezen? | Na één week gebruik | Beslis met de resultaten en signalen van school |

## 16. Eerste bericht voor de nieuwe chat

Vervang `<pad naar Reken App>` door de map van de Reken App:

> Lees `TAAL-APP-OPZET.md` helemaal. We bouwen een aparte taal-app. De Reken App staat in `<pad naar Reken App>`: gebruik die als voorbeeld, maar wijzig daar niets. Geef eerst een plan voor stap 1 en 2 uit hoofdstuk 13. Maak daarna `CLAUDE.md` en `BACKLOG.md`, en scheid de apps volledig volgens hoofdstuk 5. Zet nog niets online en zet synchronisatie nog niet aan. Laat bij de scheiding met tests zien dat geen van beide apps de gegevens van de andere verandert.
