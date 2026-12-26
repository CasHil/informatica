# Antwoorden UX2.4: Practicum: je app bouwen en bijsturen

Voor de docent: een uitgewerkt voorbeeld van het dossier, de checklists voor mijlpaal 3, 4 en 5 met veelgemaakte fouten, de antwoorden op de controlevragen en het exit-ticket.

## Een uitgewerkt voorbeeld (Fietsklaar, Noor)

**Opdracht 1.** (T1) Versie 1 heeft de schermen `start`, `tijd`, `gegevens`, `klaar`, `mislukt` (vijf). Elke knop leidt naar een bestaand scherm; `mislukt` wordt bereikt vanaf `tijd` (Donderdag 10:00, die tijd is net weg). `padcheck.py` meldt dat het pad klopt. Taakkaart: "Maak een afspraak voor woensdag." Fout: "Tik op Afspraak maken" (noemt de knop).

**Opdracht 2.** (T2) De tester (naam ingevuld) tikt:

| Tik | Scherm | Waar tikte hij | Nodig? |
| --- | --- | --- | --- |
| 1 | start | Afspraak maken | ja |
| 2 | tijd | op de titel Kies een tijd | nee |
| 3 | tijd | Woensdag 16:00 | ja |
| 4 | gegevens | Andere tijd kiezen | nee |
| 5 | tijd | Woensdag 16:00 | nee |
| 6 | gegevens | Bevestig | ja |

Aantal tikken: 6. Nodig: 3. Extra: 3 (tik 2, 4 en 5). Waar zocht hij: op `gegevens` tikte hij op de knop Andere tijd kiezen en kwam terug bij `tijd`. Op `tijd` tikte hij eerst op de titel. Wat zei hij: "Wat doet dit? Ik wil toch bevestigen?" Gevoel: 3. In de reis was het cijfer voor deze stap 1 en hoopten we op 4.

**Opdracht 3a.** (T2)

| Probleem | Extra tikken | Gevoelscijfer | Past bij dalpunt? |
| --- | --- | --- | --- |
| Op `gegevens` tikte hij op Andere tijd kiezen, en moest opnieuw kiezen | 2 (tik 4 en 5) | 3 | ja, het dalpunt is de stap Afspraak maken |
| Tik op de titel van `tijd` | 1 (tik 2) | 3 | nee |

**b.** Het eerste probleem (2 extra tikken).

**c.** (vwo) "Eerst het eerste: het kost twee extra tikken en het zit in het dalpunt van de reis. De titel kost één tik en zit niet in het dalpunt."

**Opdracht 4.** (T2) Eén wijziging in `v2`: Andere tijd kiezen wordt een klein tekstlinkje in plaats van een knop (de knop Bevestig blijft de enige grote knop). Verwachting: 3 tikken. Meten: tikken tellen bij de volgende test.

Voor de leerling bij de hertest (zoals op slide 8): uitslag 4 tikken; de tik op de titel is gebleven. De verwachting klopte niet: het eerste probleem is opgelost, en nu wordt het volgende (de titel) zichtbaar. Dit voorbeeld komt terug in UX2.5.

## Checklists voor het aftekenen

**Mijlpaal 3: versie 1 loopt.**

| Controle | Goed | Veelgemaakte fout |
| --- | --- | --- |
| Hele taak van `start` tot bevestiging te tikken | De leerling tikt hem voor mij | Een knop wijst naar een naam die niet bestaat; zie UX2.3 |
| Minstens vijf schermen (vwo zes) | Schermenlijst en bestand komen overeen | Schermen in de lijst die niet in het bestand staan |
| Een scherm voor mislukt | Bereikt via een knop | Een mislukt-scherm waar niemand heen kan (onbereikbaar) |
| Bewaard als `v1` | Een kopie met die naam, ongewijzigd | Alleen één bestand dat daarna verandert |
| Vwo: `padcheck.py` | Meldt dat het pad klopt | Nooit gedraaid |

**Mijlpaal 4: test gedaan.**

| Controle | Goed | Veelgemaakte fout |
| --- | --- | --- |
| De tester kende het prototype niet | Naam van de tester staat erbij | De partner die het zelf maakte |
| Taak zonder aanwijzing | "Maak een afspraak voor woensdag" | "Tik op ..." of de naam van een knop |
| Tikken geteld, nodige tikken genoteerd | Een tabel met een rij per tik | Alleen een totaal |
| Waar zocht hij | Wat de notulist zag, zonder oordeel | "Hij was dom" of "hij las niet" |
| Wat zei hij | Letterlijk, tussen aanhalingstekens | Een samenvatting of de mening van de notulist |
| Gevoel 1 tot 5 | Een cijfer vergeleken met de reis | Geen cijfer |

**Mijlpaal 5: versie 2 klaar.**

| Controle | Goed | Veelgemaakte fout |
| --- | --- | --- |
| `v1` is ongewijzigd, `v2` is een kopie | Twee bestanden met verschil op één plek | Twee dingen tegelijk veranderd |
| Een wijziging bij het gekozen probleem | De wijziging past bij de extra tikken | Een wijziging die niets met de test te maken heeft ("mooier") |
| Verwachting als getal | "3 tikken" of "4 tikken of minder, met 3 nodig" | "Het wordt beter" |
| Plan om te meten | "Tikken tellen bij een nieuwe tester" | Geen plan |
| Logboek | Wat ik deed en welke hulp | Leeg |

In de les haal je ongeveer twaalf tweetallen. Wie niet aan de beurt komt, laat het zien aan het begin van UX2.5.

## Opdracht 6 (vwo)

**a.** (T1) Het aantal hangt van de tweede tester af; de leerling schrijft zijn echte getal. Een kloppend antwoord noemt tikken én nodige tikken.
**b.** (T2) Een goed antwoord noemt ten minste één verschil (een andere plek waar hij zocht, een ander aantal tikken) en één overeenkomst (bijvoorbeeld dezelfde knop). Een tweede tester die op dezelfde plek zoekt, is sterker bewijs voor het probleem; een tweede tester die ergens anders zoekt, laat zien dat het niet maar één probleem is.
**c.** (I) Voorbeeld: "Ik weet niet hoe vaak gebruikers hier vastlopen. Ik zou meer testers laten proberen die de app niet kennen, en tellen hoeveel er bij de titel tikken." Twee testers geven geen percentage en geen zekerheid, wel een eerste signaal waar je moet kijken. Een leerling die zegt "een tweede tester bewijst het" krijgt de vraag: "Wat zou je zeggen bij twee verschillende uitkomsten?"

## Opdracht 7 (extra)

**a en b.** (I) De hertest levert een getal. Klopt het met de verwachting, dan is het gekozen probleem op te lossen gebleken (bij één tester). Klopt het niet, dan staat er in het logboek wat het zegt: het probleem was niet de enige oorzaak, of de wijziging werkte anders dan gedacht. Beide zijn bruikbaar voor de verantwoording van UX2.5.

**c.** (I) Ja. Voorbeeld: zonder controlescherm heb je een tik minder, maar de tester verstuurt de verkeerde tijd of voelt zich onzeker. Goed is: een voorbeeld waarin het gevoel, een fout of het doel van de persona slechter wordt.

## Controlevragen

| Moment | Vraag | Antwoord |
| --- | --- | --- |
| Voorkennis | Een knop wijst naar iets wat niet bestaat | C (een doodlopende knop) |
| Ontdekken | Hoeveel tikken heeft een nieuwe tester nodig | 6 tikken, 3 nodig |
| 1 | De tester vraagt waar hij moet tikken | B (zwijgen en opschrijven waar hij zoekt) |
| 2 | Twee wijzigingen, 4 tikken tegenover 6 | D (je weet niet welke wijziging hielp) |
| 3 | Bibliotheek-app: welke taak geef je | C (Je boek moet morgen terug en is nog niet uit. Regel dat) |

De goede letters zijn C, B, D en C: de laatste twee volgen elkaar niet op, de eerste twee ook niet.

## Exit-ticket (slide 15)

1. (R) Doel 1. **Dan zie je waar hij zoekt.** Helpen verbergt het probleem, en je weet niet of de volgende tester dezelfde fout maakt.
2. (T1) Doel 1. **4 extra tikken** (7 tegenover 3), of het verschil. Niet goed: "7", want dat is het aantal tikken zonder de nodige tikken ernaast.
3. (T1) Doel 2. **Scherm B**: 3 extra tikken is meer dan 1. Vwo zet het gevoelscijfer erbij. Niet goed: "A, die is makkelijk" (kiezen op gemak in plaats van op extra tikken).
4. (T2) Doel 2 en 3. **Eén wijziging, en een verwachting in een getal**, bijvoorbeeld "4 tikken of minder". Niet goed: "dat het beter wordt", of twee wijzigingen.
5. Geen label. Vrije reflectie; sorteer de briefjes op vraag 4.
