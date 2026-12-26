# Antwoorden J2.1: Welk paradigma past bij welk probleem?

Er staat in deze les geen code. Bij elke opdracht gaat het erom dat de leerling een paradigma kiest, het probleem noemt, twee criteria noemt, een nadeel noemt en een alternatief noemt. Er is vaak meer dan één goed antwoord. Beoordeel de redenering, niet het label.

## Ophaalvraag (slide 2)

**Ophaalvraag.** (R) B. Alle drie gaven 18; ze verschilden in wat er verandert en waar de regel staat.

**Mondelinge vraag uit D1.17.** (R) `Noor`. Wie `Sam` zegt, telt vanaf 1 of leest de lijst als dictionary.

## Opdracht 1

(T1)

| # | Meest voor de hand liggend | Reden | Ook goed als |
| --- | --- | --- | --- |
| 1 | F | Gegevens gaan door filteren, omrekenen en middelen; er is niets om te onthouden | I, met een lus en een teller, als de leerling zegt dat de reeks bewerkingen niet lang is |
| 2 | O | Elk monster houdt zijn eigen levens en plek bij, en nieuwe soorten passen als subklasse | Niet I: bij elke soort wordt de lus langer |
| 3 | I | Vaste volgorde van stappen, een korte klus | Niet O: er is niets wat blijft bestaan |
| 4 | O | Een bestelling heeft een status die verandert | I met een lijst van dictionaries is ook goed bij een klein programma |
| 5 | F | Een berekening op gegevens, geen toestand | I, met twee lussen en een vergelijking |
| 6 | I | Stappen en een teller; klein genoeg voor een lus | Niet F: er wordt gevraagd en er moet iets onthouden worden (de pogingen) |

De antwoorden bij 4 en 5 mogen verschillen. Dat is de les: er is meer dan één goed antwoord, mits de reden klopt.

## Opdracht 2

(T1)

| | Voorbeeldantwoord |
| --- | --- |
| **Probleem** | Het programma neemt honderd getallen per uur, rekent ze om en bepaalt per dag het gemiddelde |
| **Ik kies** | Functioneel, omdat de gegevens door een reeks bewerkingen gaan (omrekenen, middelen) en er niets onthouden hoeft te worden |
| **Het helpt bij** | Testbaar: de functie `naar_celsius` kun je met één getal los uitproberen. En begrijpelijk, want de bewerkingen staan in de volgorde waarin ze gebeuren |
| **Het kost** | Wie `map` en `filter` niet kent, leest het moeilijker. Ook goed: een nieuwe eis die toestand vraagt (bijvoorbeeld "onthoud de hoogste meting") past er slecht in |
| **Ook mogelijk** | Imperatief, met een lus die de som bijhoudt, maar dan staan omrekenen en middelen door elkaar |

## Opdracht 3

**a.** (T1) Het rooster.

| | Voorbeeldantwoord |
| --- | --- |
| **Probleem** | Het programma controleert of een docent of lokaal op één tijdstip twee keer voorkomt |
| **Ik kies** | Functioneel, omdat er gegevens door een berekening gaan en er geen toestand verandert. Ook goed: imperatief |
| **Het helpt bij** | Testbaar: een functie `heeft_dubbel(lessen)` met een lijst erin en ja of nee eruit. En begrijpelijk: de naam van de functie zegt wat ze controleert |
| **Het kost** | Een nieuwe controle (bijvoorbeeld ook voor klassen) vraagt een nieuwe functie, maar de bestaande veranderen niet. Nadeel: wie geen `filter` kent, vindt het lastig |
| **Ook mogelijk** | Imperatief, met twee lussen over de lessen, maar dan groeit de lus bij elke nieuwe controle |

**b.** (T2) De bioscoop.

| | Voorbeeldantwoord |
| --- | --- |
| **Probleem** | Het programma houdt van elke stoel bij of hij vrij, gereserveerd of bezet is, en laat reserveringen verlopen |
| **Ik kies** | Objectgeoriënteerd, omdat elke stoel een status heeft die verandert en het gedrag (verlopen na tien minuten) bij de stoel hoort |
| **Het helpt bij** | Wijzigbaar: een nieuw soort stoel (rolstoelplek) is een nieuwe klasse. En begrijpelijk: de regels over verlopen staan bij de stoel |
| **Het kost** | Meer regels vooraf: een klasse `Stoel`, een klasse `Zaal`. Voor één zaal is een lijst met dictionaries genoeg |
| **Ook mogelijk** | Imperatief met een lijst van dictionaries, maar de regels over verlopen komen dan in de lus |

## Opdracht 4

**a.** (T2) Vraag 1 (dingen die veranderen: de sensoren met hun laatste meting) en vraag 2 (gegevens door een reeks bewerkingen: omrekenen en middelen) zijn beide ja.

**b.** (I) Een goed antwoord: een klasse `Sensor` met `naam`, `laatste_meting` en een methode `is_stuk()` (objectgeoriënteerd, want elke sensor onthoudt iets en heeft gedrag); en daarnaast functies `naar_celsius` en `gemiddelde` die de metingen van alle sensoren verwerken (functioneel, want dit is een reeks bewerkingen zonder toestand). De hoofdlus van het programma is imperatief.

**c.** (I) Levert op: elk onderdeel gebruikt de vorm die bij zijn deel van het probleem past. Kost: de lezer moet meer dan één manier van denken kennen, en je moet duidelijk afspreken welk deel waar hoort (de objecten onthouden, de functies rekenen). Een leerling die schrijft dat mengen niet mag, heeft J1.7 gemist: Daans programma deed het ook.

## Opdracht 5

(I)

1. Zwak: "nieuwer" zegt niets over het probleem. Sterker: "Ik kies objectgeoriënteerd, want elke bestelling heeft een status die verandert."
2. Zwak: "ken niets anders" is een reden om te leren, geen reden om te kiezen. Sterker: "Ik gebruik een lus, want het is een vaste volgorde van stappen in een korte klus."
3. Zwak: "altijd sneller" klopt niet: snelheid hangt vooral van het algoritme af. Sterker: "Ik kies functioneel voor het rooster, want er is geen toestand en ik kan elke controle los testen."

**b.** (I) Een goed antwoord noemt een geval en er een reden over het probleem bij. Bijvoorbeeld: een klein script dat morgen af moet, in een groep die alleen met lussen werkt. Dan kan een ander het snel lezen (begrijpelijk), en het probleem is een vaste volgorde van stappen. "Ik ken niets anders" is dan niet het enige argument.

## Exit-ticket

1. (T1, doel 1) Objectgeoriënteerd, want elke rekening heeft een saldo dat verandert. Ook goed: imperatief, met een lijst van dictionaries en een duidelijke reden. Veelgemaakte fout: functioneel, omdat "er wordt gerekend"; de leerling mist dat elke rekening iets onthoudt.
2. (T2, doel 2) Twee van begrijpelijk, wijzigbaar en testbaar, en een echt nadeel (meer regels vooraf; weinig voordeel bij zestig rekeningen zonder nieuwe soorten). "Het nadeel is er niet" is onvoldoende. Veelgemaakte fout: "snel" als criterium, of twee keer hetzelfde criterium in andere woorden.
3. (I, doel 3) Dat is een zwak argument: snelheid hangt vooral af van het algoritme, en bij een klein probleem merk je geen verschil. Noem eerst wat het probleem nodig heeft. Veelgemaakte fout: "Ja, dat klopt", of "nee, objectgeoriënteerd is sneller"; beide mogen het probleem niet vergeten.

## Veelgemaakte fouten

- Een keuzekaart zonder nadeel: de leerling maakt reclame.
- Het paradigma dat de leerling kent, als reden: "ik kies imperatief" zonder het probleem te noemen.
- Elk probleem met één label: wie "objectgeoriënteerd" schrijft bij de sensoren van opdracht 2, zoekt een toestand die er niet is. Vraag dan: "Wat onthoudt het programma?"
