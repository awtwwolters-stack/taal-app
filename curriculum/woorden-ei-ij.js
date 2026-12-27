// Words with ei or ij (Taaljacht category 9, BACKLOG "Online gevonden"). Chosen for this app and
// written by it: nothing is taken from school books or paid apps. Each sentence makes clear which
// word is meant and contains the word once. Left out on purpose:
// - words that sound the same as a word with the other spelling (eis/ijs, rijst/reist, peil/pijl, wei/wij, zei/zij,
//   mei/mij, hei/hij, brei/brij, steil/stijl, leiden/lijden, reizen/rijzen, zeil, veil, weiden, meiden);
// - words ending in -lijk or -heid: other Taaljacht categories, where the ij or ei follows another rule;
// - words with ei or ij twice, or with both;
// - sentences with a word that shows how the word is spelled (wij next to wijk).
// The parent checks every word and sentence before the children practise (BACKLOG, step 5).

// Level 1 and 2 (groep 5): short, everyday words.
WORD_LISTS.ei_ij_a = [
  { id: 'trein', word: 'trein', sentence: 'De trein rijdt naar de stad.' },
  { id: 'geit', word: 'geit', sentence: 'De geit eet gras.' },
  { id: 'klein', word: 'klein', sentence: 'Mijn broertje is nog klein.' },
  { id: 'plein', word: 'plein', sentence: 'We spelen op het plein.' },
  { id: 'kei', word: 'kei', sentence: 'Er ligt een grote kei in de beek.' },
  { id: 'eik', word: 'eik', sentence: 'De eik is een sterke boom.' },
  { id: 'meisje', word: 'meisje', sentence: 'Het meisje fietst naar school.' },
  { id: 'dweil', word: 'dweil', sentence: 'Pak de dweil, want de vloer is nat.' },
  { id: 'einde', word: 'einde', sentence: 'Aan het einde van de straat staat ons huis.' },
  { id: 'breien', word: 'breien', sentence: 'Ik leer een sjaal breien.' },
  { id: 'teil', word: 'teil', sentence: 'De teil staat vol met water.' },
  { id: 'eigen', word: 'eigen', sentence: 'Ik heb een eigen kamer.' },
  { id: 'reiger', word: 'reiger', sentence: 'De reiger staat in de sloot.' },
  { id: 'keizer', word: 'keizer', sentence: 'De keizer woont in een groot paleis.' },
  { id: 'pleister', word: 'pleister', sentence: 'Ik plak een pleister op mijn knie.' },
  { id: 'zwijn', word: 'zwijn', sentence: 'Het wilde zwijn loopt in het bos.' },
  { id: 'tijd', word: 'tijd', sentence: 'Het is tijd om te slapen.' },
  { id: 'lijn', word: 'lijn', sentence: 'Trek een rechte lijn.' },
  { id: 'prijs', word: 'prijs', sentence: 'Wat is de prijs van dit boek?' },
  { id: 'vijf', word: 'vijf', sentence: 'Ik heb vijf knikkers.' },
  { id: 'fijn', word: 'fijn', sentence: 'Wat fijn dat je er bent!' },
  { id: 'wijk', word: 'wijk', sentence: 'We wonen in een rustige wijk.' },
  { id: 'lijst', word: 'lijst', sentence: 'Op de lijst staan vijf namen.' },
  { id: 'kijken', word: 'kijken', sentence: 'We kijken samen naar een film.' },
  { id: 'schrijven', word: 'schrijven', sentence: 'Ik ga een brief schrijven.' },
  { id: 'blij', word: 'blij', sentence: 'De hond is blij als ik thuiskom.' },
  { id: 'pijn', word: 'pijn', sentence: 'Mijn arm doet pijn.' },
  { id: 'dijk', word: 'dijk', sentence: 'We fietsen over de dijk.' },
  { id: 'lijm', word: 'lijm', sentence: 'Plak het plaatje vast met lijm.' },
  { id: 'krijt', word: 'krijt', sentence: 'Ik teken met krijt op de stoep.' }
];

// Level 3 (groep 6): longer words and compounds.
WORD_LISTS.ei_ij_b = [
  { id: 'eiland', word: 'eiland', sentence: 'Op het eiland staat een vuurtoren.' },
  { id: 'beitel', word: 'beitel', sentence: 'De timmerman werkt met een beitel.' },
  { id: 'seizoen', word: 'seizoen', sentence: 'De herfst is mijn favoriete seizoen.' },
  { id: 'weiland', word: 'weiland', sentence: 'De koeien staan in het weiland.' },
  { id: 'eikel', word: 'eikel', sentence: 'De eekhoorn verstopt een eikel.' },
  { id: 'kleinkind', word: 'kleinkind', sentence: 'Het kleinkind komt vandaag op bezoek.' },
  { id: 'reiziger', word: 'reiziger', sentence: 'De reiziger wacht op de bus.' },
  { id: 'eigenaar', word: 'eigenaar', sentence: 'Wie is de eigenaar van deze fiets?' },
  { id: 'eiwit', word: 'eiwit', sentence: 'Klop het eiwit tot schuim.' },
  { id: 'fontein', word: 'fontein', sentence: 'Uit de fontein spuit water omhoog.' },
  { id: 'geitenkaas', word: 'geitenkaas', sentence: 'Op mijn brood ligt geitenkaas.' },
  { id: 'scheidsrechter', word: 'scheidsrechter', sentence: 'De scheidsrechter fluit voor een vrije trap.' },
  { id: 'porselein', word: 'porselein', sentence: 'Het kopje is van porselein.' },
  { id: 'dreigen', word: 'dreigen', sentence: 'Donkere wolken dreigen met regen.' },
  { id: 'steiger', word: 'steiger', sentence: 'De schilder staat op een steiger.' },
  { id: 'vijver', word: 'vijver', sentence: 'In de vijver zwemmen vissen.' },
  { id: 'spijker', word: 'spijker', sentence: 'Ik sla een spijker in de plank.' },
  { id: 'gordijn', word: 'gordijn', sentence: 'Doe het gordijn maar dicht.' },
  { id: 'nijlpaard', word: 'nijlpaard', sentence: 'Het nijlpaard ligt in de modder.' },
  { id: 'tijger', word: 'tijger', sentence: 'De tijger heeft zwarte strepen.' },
  { id: 'ijzer', word: 'ijzer', sentence: 'Het hek is van ijzer.' },
  { id: 'vrijdag', word: 'vrijdag', sentence: 'Op vrijdag heb ik gym.' },
  { id: 'ijsbeer', word: 'ijsbeer', sentence: 'De ijsbeer heeft een witte vacht.' },
  { id: 'zijkant', word: 'zijkant', sentence: 'De deur zit aan de zijkant van het huis.' },
  { id: 'vijand', word: 'vijand', sentence: 'De kat is de vijand van de muis.' },
  { id: 'wijsvinger', word: 'wijsvinger', sentence: 'Steek je wijsvinger omhoog.' },
  { id: 'tijdschrift', word: 'tijdschrift', sentence: 'Mama leest een tijdschrift.' },
  { id: 'bijenkorf', word: 'bijenkorf', sentence: 'De bijenkorf hangt in een boom.' },
  { id: 'glijbaan', word: 'glijbaan', sentence: 'Ik ga van de glijbaan af.' },
  { id: 'schrijver', word: 'schrijver', sentence: 'De schrijver maakt een nieuw boek.' }
];
