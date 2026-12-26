# Antwoorden O3.2: Practicum: een interface ontwerpen, testen en verbeteren

Wat er bij elke mijlpaal moet liggen, een uitgewerkt dossier als voorbeeld, veelgemaakte fouten, en de antwoorden bij de slides en het exit-ticket. Het beoordelingsmodel van het hele thema staat in het lesplan van O3.3.

## Zo loopt het practicum

- **Groepen van vier**: twee tweetallen die elkaar testen. Bij een oneven aantal tweetallen speel ik zelf tester (een tester per prototype, ik doe de tweede) of maak ik één groep van zes met drie tweetallen die om de beurt tester zijn; de rondes duren dan 4 minuten.
- **Ronde 1** (5 minuten): tweetal A is computer en notulist, tweetal B levert twee testers die een voor een de taak doen, elk ongeveer twee minuten; de tester die wacht, zit met zijn rug naar het prototype. **Ronde 2**: wisselen. Het werkt ook met één tester per tweetal; de matrix heeft dan één kolom en de score is ernst keer één. Dat is weinig, en het staat dan in de verbeterlijst als beperking.
- **Mijlpaal 1** teken ik af tijdens de eerste ronde, zonder de testers te storen. **Mijlpaal 2** tekenen de testers zelf. **Mijlpaal 3** teken ik af met één vraag per leerling. Wie ik niet haal voor het einde van de les, krijgt de vraag later, zoals in het lesplan van O3.3. **Mijlpaal 4** is versie 2 in het dossier, afgetekend na de les van O3.3.

## Wat moet er liggen bij elke mijlpaal

Dit is een practicum zonder genummerde opdrachten; het RTTI-label staat daarom bij de mijlpaal.

| Mijlpaal | Controleer | Veelgemaakte fouten |
| --- | --- | --- |
| 1 (T2) | De taak staat in één zin en zegt niet waar de knop zit. Minstens vier schermen (vwo vijf), met een scherm voor mislukt. Bij elk scherm: waar tikt de tester, waar gaat hij heen? Drie keuzes (vwo vier) met model en een verwachting met een getal | Taak met aanwijzing ("tik op Boek"). Alleen gelukt-schermen. Verwachting als mening ("het is fijn"). Model genoemd zonder uitleg ("Fitts") |
| 2 (T1) | Twee notulistbladen met tests, de afspraak vooraf (wanneer is de taak gelukt, wat is een tik zonder scherm), waarnemingen zonder oordeel, tikken zonder scherm genoteerd, handtekeningen | Oordelen ("slecht scherm"). De notulist helpt de tester. De tester kent het prototype al (zat erbij). Eén tester in plaats van twee |
| 3 (T1) | Matrix: één rij per probleem, stip per tester, aantal als "x van 2". Ernst 1 tot 4 met reden. Score en volgorde kloppen. Ramp gaat mee. Havo één, vwo twee verbeterpunten in drie delen (thuis nog één erbij), met een controle die je kunt uitvoeren. Vond het tweetal minder problemen, dan mag het er minder hebben | Een rij per notitie. Percentage bij twee testers. Score opgeteld. Een verbeterpunt zonder bewijs of controle |
| 4 (T2) | Minstens één scherm opnieuw getekend, genoteerd bij welk verbeterpunt. In blad 1 staat bij elke ontwerpkeuze "klopt" of "klopt niet" met reden | Versie 2 is hetzelfde scherm, mooier. "Klopt" zonder reden. Het ontwerp is veranderd zonder dat de test dat vroeg |

Vragen bij mijlpaal 3 (een per leerling, ik kies): "Waarom staat dit probleem bovenaan?" "Welk probleem heeft ernst 4, en wat doe je ermee?" "Hoe weet je dat je verbetering werkt?" "Welke verwachting klopte niet, en wat zegt dat over je model?"

## Een uitgewerkt voorbeeld: Studieplek

**Gebruiker:** een leerling uit klas 4 die onderweg een plek voor een uur boekt.
**Taak:** "Boek een plek voor morgen om tien uur." **Beperking:** één hand, onderweg.

**Schermen**

| Scherm | Titel | Wat staat erop? | Tik op | Gaat naar |
| --- | --- | --- | --- | --- |
| 1 | Kies uur | Dagen en uren; "Morgen" in groot lettertype; een rij per uur met knop Kies | Kies bij 10 uur | 2 |
| 2 | Kies plek | Drie plekken die er hetzelfde uitzien, met alleen in kleine grijze letters "vrij" of "bezet"; knop Boek deze plek groot onderaan | Boek deze plek | 3 (of 4 bij een bezette plek) |
| 3 | Gelukt | "Je plek: tafel 4, morgen 10 uur" en knop Klaar | Klaar | einde |
| 4 | Mislukt | "Deze plek is net bezet. Kies een andere." en knop Terug, op dezelfde plek als Boek | Terug | 2 |

**Ontwerpkeuzes**

| Ontwerpkeuze | Model | Verwachting | Klopt? |
| --- | --- | --- | --- |
| Kies en Boek deze plek zijn brede knoppen | Fitts | 2 van 2 testers tikken bij elk scherm de eerste keer op de goede knop | klopt niet: bij scherm 2 tikten beide meteen goed op Boek, maar bij scherm 1 tikten beide eerst op de regel "10 uur" |
| Drie plekken per scherm in plaats van een lange lijst | Hick | Beide testers kiezen een plek binnen 5 seconden | klopt niet: tester 1 zocht 10 seconden naar de vrije plek, tester 2 niet |
| "Morgen" in groot, donker lettertype | opvallen, contrast | Geen tester boekt de verkeerde dag | klopt: 2 van 2 boekten morgen |
| Terug op dezelfde plek als Boek (vwo) | Fitts, consistentie | Beide testers vinden bij Mislukt de weg terug in één tik | niet getest: geen tester kreeg Mislukt |

**Notulistblad:**

| Tester | Wat deed of zei de tester | Wat verwachtte hij | Zonder scherm |
| --- | --- | --- | --- |
| 1 | Tikt op de regel "10 uur" in plaats van op Kies | de hele regel is een knop | x |
| 1 | Zegt: "Welke plek is vrij?" en zoekt 10 seconden | vrije plekken staan boven | |
| 2 | Tikt op de regel "10 uur" in plaats van op Kies | de hele regel is een knop | x |
| 2 | Zegt na Gelukt: "En dan is het gelukt?" | een scherm met het uur erin | |

Afspraak vooraf: de taak is gelukt als het scherm Gelukt in beeld komt; een tik zonder scherm is een tik op iets wat geen knop is. Taak gelukt: tester 1 ja (3 tikken), tester 2 ja (3 tikken); bij beide was een tik zonder scherm.

**Matrix**

| Letter | Probleem | Tester 1 | Tester 2 | Aantal | Ernst | Score | Plek |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | De regel zelf lijkt een knop (alleen Kies werkt) | ● | ● | 2 van 2 | 1 | 2 | 3 |
| B | Gelukt noemt het uur niet | | ● | 1 van 2 | 2 | 2 | 2 |
| C | Niet te zien welke plek vrij is | ● | | 1 van 2 | 3 | 3 | 1 |

Score: A is 1 keer 2 is 2, B is 2 keer 1 is 2, C is 3 keer 1 is 3. A en B hebben dezelfde score; de ernst gaat voor, dus B staat boven A (zoals in O2.3 en P.10). Er is geen ramp. Havo: verbeterpunt voor C en B. Vwo: ook A, of een argument waarom A kan wachten (kost weinig, ernst 1; A valt weg bij een volgende ronde als de regel een knop wordt).

**Verbeterpunt C**

| Deel | Tekst |
| --- | --- |
| Probleem en bewijs | 1 van 2 testers zocht 10 seconden naar een vrije plek; de plekken zagen er allemaal hetzelfde uit. |
| Verandering | Vrije plekken krijgen een groene balk en het woord "vrij"; bezette plekken zijn grijs met "bezet". Kleur is niet het enige teken. |
| Controle | Volgende test: 2 van 2 testers vinden binnen 5 seconden een vrije plek zonder te vragen. |

**Versie 2:** scherm 2 opnieuw getekend met groene balk en woord "vrij" (bij verbeterpunt C); scherm 3 met het uur erbij (bij B).

Opmerking bij het voorbeeld: de verwachting bij keuze 1 klopte niet, en dat is een goed resultaat: het model voorspelde de knoppen goed (scherm 2), maar de test liet iets zien wat het model niet voorspelde (de tester dacht dat de hele regel een knop was). Dat is precies waarom je de verwachting vóór de test opschrijft.

## Heb je nu gelijk? (extra)

**a.** (I) Bijvoorbeeld: een derde tester zoekt wel, omdat hij de app niet kent, linkshandig is of buiten in de zon staat. "Iedereen" gaat over meer mensen dan er getest zijn.

**b.** (I) De ene tester die hem niet vindt. Die laat zien dat "iedereen" niet klopt. Twee testers die hem wel vinden, passen bij de verwachting, maar bewijzen haar niet.

## Goede en slechte verwachtingen

| Goed (telbaar, weerlegbaar) | Niet goed |
| --- | --- |
| 2 van 2 testers vinden Boek de eerste keer zonder zoeken | Gebruikers vinden het fijn |
| Beide testers kiezen binnen 5 seconden een plek | Het scherm is overzichtelijk |
| Geen tester boekt de verkeerde dag | Het ziet er mooi uit |
| De tester leest de datum zonder het scherm te kantelen (Roosterbord, zon) | Het werkt goed |

## Bij de slides

| Moment | Vraag | Antwoord |
| --- | --- | --- |
| Voorkennis | Tik op iets zonder scherm | B (niets laten gebeuren, opschrijven wat hij verwachtte) |
| 1 | Welke verwachting kan een test weerleggen | C (2 van 2 testers bestellen binnen 30 seconden) |
| 2 | Welke taak geef je de tester | B (Zoek een vrije plek voor je fiets) |
| 3 | P (ernst 3, twee testers) of Q (ernst 1, één tester) eerst | D (P: score 6 tegen 1) |

## Exit-ticket

X: ernst 3, bij 2 van 2 testers. Y: ernst 4, bij 1 van 2.

1. (T2) Doel 1. **Herkennen (of werkgeheugen):** de gebruiker ziet wat hij koos en hoeft het niet te onthouden. Verwachting, bijvoorbeeld: "2 van 2 testers betalen zonder terug te gaan." Een model zonder verwachting, of een verwachting zonder getal, is half goed. Fout: "Gebruikers vinden het handig" zonder getal (een mening).
2. (T1) Doel 2. **Wat de tester deed en zei,** zonder oordeel, bijvoorbeeld: "Tikt drie keer op de titel, zegt: 'dit is raar'; verwachtte dat de titel een knop is." Eventueel de vraag "Wat verwachtte je?" achteraf. "Het scherm is raar" of "de tester snapt het niet" is een oordeel.
3. (T1) Doel 3. **Beide aanpakken.** X: score 3 keer 2 is 6. Y: score 4 keer 1 is 4. X staat bovenaan; Y gaat mee omdat het een ramp is (ernst 4), ook al zag maar één van twee testers het. Wie Y laat liggen, behandelt de score als wet. Fout: X en Y optellen, of alleen X doen.
4. Eigen antwoord, zonder label.
