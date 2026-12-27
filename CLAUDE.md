# Taal-app: werkregels voor Claude

Een speelse Nederlandse app voor **spelling, taal en begrijpend lezen**, voor de kinderen van één gezin (nu groep 2, 3, 5 en 6). Ze delen meerdere iPads. De app beantwoordt per kind één vraag: "Wat is voor dit kind nu de nuttigste taaloefening?" De werking lijkt bewust op die van de Reken App, maar het zijn twee **volledig gescheiden** apps.

`BACKLOG.md` is leidend. Lees eerst **"Doel en principes"** en **"Nu"**. Daar staan ook de besluiten (T1, T2, …), de feedback en de aansluiting op school. `TAAL-APP-OPZET.md` is het startdocument met de achtergrond per onderwerp. Spreken ze elkaar tegen? Dan geldt `BACKLOG.md`. D-nummers horen bij de Reken App.

## Met wie je werkt
- De ouder is geen ontwikkelaar. Leg keuzes uit in gewone taal, geef een advies en vraag alleen iets als het antwoord voor de kinderen of de ouder verschil maakt. Kleine technische keuzes maak je zelf.
- Antwoord in de taal van de ouder. Alles wat de kinderen zien, is in het Nederlands.
- Spreek de ouder tegen als een idee botst met een besluit of bewijs. Controleer uitspraken over school bij de bron.
- Wat een kind ziet, gaat voor extra's voor de ouder.

## Gescheiden van de Reken App (nooit loslaten)
Beide apps komen op hetzelfde webadres (`…github.io`). Voor de browser is dat **één site met één gedeelde opslag**; een andere map scheidt niets.

- **De Reken App** staat in `../Reken App`. Je mag die lezen als voorbeeld, maar **wijzig daar nooit iets**. Kopieer ook geen profielen, niveaus, sterren of back-ups.
- **Opslagnamen** staan allemaal in `STORAGE_NAMES` (`js/storage.js`) en beginnen met `taal-app-`. Gebruik alleen `storageRead`, `storageWrite` en `storageRemove`: die weigeren elke andere naam. Gebruik `localStorage`, `sessionStorage`, `indexedDB`, `caches` of cookies nergens rechtstreeks, en nooit `localStorage.clear()`.
- **Back-ups** hebben het formaat `taal-app-backup`. Elke app weigert de back-up van de andere.
- **Cloud:** synchronisatie staat **uit** (`window.FIREBASE_CONFIG = null`) tot stap 8. Daarna alleen met een eigen Firebase-project. `cloudConfigProblem()` weigert het project van de Reken App.
- **Opslagruimte wordt gedeeld.** Zet geen geluid of andere grote gegevens in `localStorage`. `saveState()` geeft terug of opslaan is gelukt; negeer een mislukte opslag nooit.
- Verander je iets aan opslag, back-up of cloud? Draai dan **altijd** de scheidingstest (zie "Testen").

## Privacy (de repository wordt openbaar)
- Zet nooit namen, geboortedata, schoolnaam, foto's, schoolresultaten of back-ups in code, commits, documenten of testgegevens. Schrijf "het kind in groep 6".
- Back-ups die de ouder in de chat deelt, lees je alleen. Sla ze niet op in het project.
- De namen van de grootouders zijn alleen goedgekeurd voor de Reken App. **Vraag eerst toestemming** voordat je ze hier gebruikt, ook in testbestanden.
- Stuur antwoorden of teksten van kinderen niet naar een AI-dienst. Versie 1 heeft geen vrije schrijfopdrachten.

## Zo zit de app in elkaar
- Gewone HTML, CSS en JavaScript, zonder bouwstap. De scripts zijn globaal, dus hun volgorde in `index.html` en `parent.html` telt. `js/cloud.js` is de enige module.
- **Leerstof is data:** `curriculum/` (woordenlijsten in eigen bestanden, vaardigheden in `curriculum/spelling.js`). Opdrachten komen in `js/exercises/`, hints in `js/hints.js` en de niveauregels staan in `js/mastery.js`. Een hoofdgroep (`category`) is geen spellingcategorie: één spellingcategorie is één vaardigheid.
- **Antwoorden zijn tekst.** `answerMatches()` in `js/utils.js` haalt geen accenten, trema's, koppeltekens of apostrofs weg. Hoofdletters tellen alleen bij `caseSensitive`.
- **Geluid, invoer en schermmaat** staan in `js/speech.js`, `js/answer-input.js` en `js/screen-fit.js`. De app en de iPad-proef gebruiken dezelfde bestanden; maak er geen kopie van. `js/letter-input.js` (eigen toetsenbord en lettertegels) gebruiken de app en de proef. Besluit T5: het eigen toetsenbord voor groep 5 en 6, tegels voor groep 3; het iPad-toetsenbord valt af. Luisteren tijdens het oefenen (🔊, 🐢, "Ik hoor niets") staat in `js/listen.js`, woorden om te herhalen in `js/review-words.js`.
- **Stem:** `dutchVoice()` kiest eerst `nl-NL` (de verbeterde versie vóór de eenvoudige) en daarna pas Vlaams. De snelheden staan in `js/speech.js`; de ouder vond 0,9 te snel. `canSpeakDutch()` is te soepel voor een dictee. De app kan niet weten of het volume aan staat, dus elke opdracht met geluid heeft een uitweg zoals "Ik hoor niets" nodig. Zet alle delen in één keer klaar, direct na de tik.
- **Traag** bestaat alleen als een opdracht zelf `slowAfterMs` meegeeft. Zonder die grens is een antwoord nooit traag.
- **Niveaus worden als nummer bewaard.** Een niveau ertussen zetten verschuift kinderen ongemerkt. Doe dat alleen met een omzetting in `MIGRATIONS`, of als nog geen kind erboven zit.
- **Samenvoegen van iPads** (`mergeProfile()`) komt uit de Reken App en voorkomt dat iPads elkaars voortgang overschrijven. Bouw het niet opnieuw. Een nieuw veld dat op twee iPads kan veranderen, zoals woorden om te herhalen, heeft een **eigen samenvoegregel en tests** nodig.
- `js/app.js` is groot. Zet nieuwe taalonderdelen in eigen bestanden.

## Geleerd op de iPads (uit de Reken App)
- **Oude iPad (iOS 15):** controleer eerst of een nieuwe browserfunctie bestaat. Start extra's via `optionalFeature()`. Gebruik geen regex lookbehind. `speechSynthesis.addEventListener` ontbreekt daar. Gebruik alleen emoji t/m Emoji 13.0.
- **Toetsenbord:** het toetsenbord schuift over de pagina; de pagina wordt niet korter. Test op 1024×768 met een nagebootste `visualViewport` van ongeveer 330 px hoog. Maak het venster zelf niet kleiner. De indeling volgt de klasse `wide-short` uit `fitSessionToScreen()`; gebruik geen media queries op hoogte.
- **Focus:** tekstvelden worden één keer gemaakt en hergebruikt. Knoppen mogen de focus niet overnemen. Tekst in invoervelden is minstens 16 px.
- **Inloggen** werkt alleen in een gewoon browsertabblad. Voeg geen `apple-mobile-web-app-capable` of manifest voor een losstaande app toe.
- **Oude kopieën:** `<html data-version>` is altijd gelijk aan `APP_VERSION`.
- **Problemen zoeken:** vraag om een foto van de grijze regel onder de app, of van "Controleer de app op dit apparaat" in het Ouder overzicht.

## Testen
1. **Zelfcontrole:** `runSelfTest()` op `parent.html` (of de knop). Breid die uit voor elk nieuw soort opdracht, loop **elk** woord na en bewijs met een expres foute opdracht dat de controle werkt.
2. **Codecontrole:** `python3 -B tests/check_code.py`. Deze zoekt in de code naar opslag buiten het slot, rekenresten, versieverschillen en aangezette synchronisatie.
3. **Scheidingstest:** start `scheidingstest` via het previewhulpmiddel, open `http://localhost:8770/` en tik op "Start de test".
   - Beide apps staan daar op **hetzelfde adres**. Op poort 8765 en 8766 hebben ze elk hun eigen opslag; een test daar bewijst niets.
   - De testserver leest de Reken App alleen. Firebase is nagemaakt en internetverkeer vanaf de testpagina's is geblokkeerd, zodat de echte gezinsdata buiten bereik blijven. **Log bij een test nooit in met het echte account.**
   - De test bevat expres foute varianten. Die moeten een fout opleveren; anders bewijst de test niets.

4. **iPad-proef (stap 3)** in `tests/ipad-proef/`: start `ipad-proef` via het previewhulpmiddel (alleen op de Mac, poort 8767) en tik op "Controleer deze proef op dit apparaat". De proef bewaart en verstuurt niets.
   - Start `ipad-proef-wifi` alleen als de ouder wil testen en bevestigt dat de Mac op de **eigen wifi van het gezin** zit. Stop hem direct daarna. Zet `WORDS_APPROVED` alleen op `true` als de ouder alle woorden en zinnen heeft goedgekeurd; verander je er daarna één, zet het dan terug op `false`.
   - Een nieuw bestand van de proef moet ook in `FILES` in `tests/ipad_proef_server.py` staan. Geef nooit een hele map vrij.

## Voor elke nieuwe versie
1. Verhoog de versie tegelijk in `js/utils.js`, `index.html` en `parent.html` (elke `?v=` en `data-version`).
2. Draai de eerste drie tests hierboven. Draai de proefcontrole ook als je geluid, invoer, schermmaat of de proef verandert.
3. Test de moeilijkste schermen staand en liggend, met de iPad-instelling hierboven.
4. Voer `/code-review` uit, los belangrijke problemen op en meld wat je niet oplost.
5. **Commit en push alleen als de ouder daarom vraagt.** Controleer na een push of de nieuwe versie online staat.
6. Zet besluiten en lessen uit het gebruik in `BACKLOG.md`.

## Werkwijze
- Begin elke chat met `git pull` zodra er een externe repository is. Gebruiken twee chats hetzelfde versienummer? Neem dan het hoogste nummer + 1.
- Maak bij grotere wijzigingen eerst een plan. Kleine problemen mag je meteen oplossen.
- Volg de bouwvolgorde in `BACKLOG.md`. Elke stap moet kloppen voordat de volgende begint.
- Start de lokale server via het previewhulpmiddel (`taal-app`, poort 8766), niet via de shell.
- Meld eerlijk wat je hebt getest en wat nog op een echte iPad moet gebeuren. Vanaf hier kun je nooit op een echte iPad testen.
