# Werkblad N2.4: Organisatie: beleid, back-ups en oefenen

Naam: ............................................  Klas: ..............

Alle organisaties, namen en bedragen in dit werkblad zijn verzonnen. Je probeert niets uit op een echt systeem.

**Woorden van vandaag**

| Woord | Wat het betekent |
| --- | --- |
| 3-2-1-regel | 3 kopieën, op 2 soorten opslag, 1 op een andere plek; plus een kopie die niet meeverandert |
| synchroniseren | een map overal gelijk houden, ook als je per ongeluk wist of als ransomware versleutelt; dus geen back-up |
| dataverlies | het werk sinds de laatste back-up dat je kwijt bent |
| hersteltijd | hoe lang het stil ligt tot alles terug is |
| herstelproef | een back-up echt terugzetten, om te weten of het werkt en hoe lang het duurt |
| minste rechten | iedereen krijgt alleen de rechten die hij nodig heeft |
| beleid | een afspraak op papier: wie, wat en wanneer |
| draaiboek | de handelingen, in volgorde en met namen, voor als het misgaat |

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

**De vier vragen bij een back-upschema:**

1. Wat mag ik kwijt?
2. Hoe lang mag het stil?
3. Wat kost het?
4. Wat is de grens van mijn keuze?

## Opdracht 1: samen oefenen

**a.** Zaterdag 08:00: alle bestanden zijn onleesbaar. Zet de handelingen in de goede volgorde. Een ervan doe je nooit.

A computers loskoppelen van het netwerk, B losgeld betalen, C de eigenaar en de beheerder bellen, D op een schone computer herstellen uit de offline back-up, E wachtwoorden wijzigen, F klanten informeren.

Volgorde: ........ ........ ........ ........ ........   Nooit: ........

**b.** Noem één ding dat misgaat bij een draaiboek dat nooit is geoefend.

...............................................................

## Opdracht 2: back-upopzetten beoordelen

Bakkerij De Korenbloem heeft een bestelsysteem op een server in de achterkamer. Drie opzetten:

- **X.** Elke nacht een kopie op een tweede schijf in dezelfde serverkast. De schijf blijft aangesloten. Oude versies blijven 30 dagen bewaard.
- **Y.** Een cloudmap die alles automatisch bijwerkt.
- **Z.** Elke nacht een kopie op een tweede schijf in de serverkast, en elke week gaat een schijf offline mee naar het huis van de bakker. Oude versies blijven 30 dagen bewaard.

**a.** Vul in: blijft de data, of is hij weg?

| ramp | X | Y | Z |
| --- | --- | --- | --- |
| de schijf van de server valt uit | | | |
| brand in de serverruimte | | | |
| ransomware versleutelt alles | | | |
| een map is per ongeluk gewist, na 3 dagen gemerkt | | | |

**b.** Welke opzet overleeft het meest? Waarom?

...............................................................

**c. (thuis)** Verbeter opzet X met één kleine, goedkope verandering zodat hij ook brand en ransomware overleeft. Wat verander je?

...............................................................

**d. (vwo)** Controleer opzet Z met de vier regels van de 3-2-1-regel (3 kopieën, 2 soorten, 1 elders, 1 die niet meeverandert). Welke regel mist? Wat voeg je toe?

...............................................................

## Opdracht 3: dataverlies en hersteltijd uitrekenen

**a.** Vul in. Tijden zijn op een 24-uurs klok. Bij de tweede en derde regel moet je de dag goed tellen.

| back-upschema | wanneer de storing is | dataverlies |
| --- | --- | --- |
| elke nacht om 02:00 | 16:00 | |
| elk uur, op het hele uur | 09:30 | |
| elke vrijdag om 18:00 | zondag 12:00 | |
| elke avond om 22:00 | 03:00 (de nacht erna) | |

**b.** Bakkerij De Korenbloem verkoopt overdag 6 bestellingen per uur van gemiddeld 25 euro. Herstellen duurt 3 uur. Hoeveel omzet loopt de bakker mis zolang het stil ligt?

...............................................................

**c. (vwo, begin in de les, rest thuis)** Webwinkel Bloem verkoopt overdag (08:00 tot 22:00) 12 bestellingen per uur van 30 euro. De storing komt in het slechtste geval vlak voor sluiting. Vergelijk twee schema's.

| schema | slechtste dataverlies in uren | bestellingen kwijt | schade in euro |
| --- | --- | --- | --- |
| elke nacht om 02:00 | | | |
| elk uur | | | |

Een storing komt gemiddeld eens per twee jaar voor (kans 0,5 per jaar). Elk uur een back-up kost 600 euro per jaar extra. Reken de verwachte schade per jaar uit (kans maal schade, N1.5) voor beide schema's. Welk schema kies je, en waarom?

...............................................................

## Opdracht 4: rechten en beleid

(4a en 4b: havo in de les, vwo thuis.)

Dierenpension De Poot heeft vier mensen en zes mappen. Maak een tabel met minste rechten: zet een kruisje waar iemand de map echt nodig heeft.

| | Klantgegevens | Dieren en medisch | Planning | Boekhouding | Website | Back-ups |
| --- | --- | --- | --- | --- | --- | --- |
| Eigenaar (alles regelen) | | | | | | |
| Baliemedewerker (afspraken, klanten ontvangen) | | | | | | |
| Verzorger (dieren eten geven, medisch) | | | | | | |
| Boekhouder (een dag per week, van buiten) | | | | | | |

**a.** Vul de tabel in.

**b.** Het account van de baliemedewerker wordt gehackt. Hoeveel van de zes mappen ziet de aanvaller? Hoeveel zou het zijn als iedereen alles mocht?

...............................................................

**c. (thuis)** Schrijf een beleidsregel met wie, wat en wanneer voor een medewerker die vertrekt.

...............................................................

## Opdracht 5: dataverlies in Python (huiswerk, computer)

Thonny is een voorbeeld; elke Python-omgeving werkt.

```python
def dataverlies(backup_uur, storing_uur):
    return (storing_uur - backup_uur) % 24

print(dataverlies(2, 16))
print(dataverlies(22, 3))
```

**a. (traceren, uitleggen)** Voorspel de twee uitvoerregels. Typ de code en controleer. Waarom staat er `% 24`?

**b. (schrijven)** Schrijf een `for`-lus die voor elk uur van de storing (0 tot en met 23) het dataverlies bij een back-up om 02:00 print. Wat is het grootste dataverlies?

**c. (vwo, schrijven)** Pas de functie aan voor een back-up elke `interval` uur, met de eerste om uur `begin`:

```python
def dataverlies_elke(interval, begin, storing):
    return (storing - begin) % interval
```

Bereken met een lijst of lus voor elk storingsuur 0 tot en met 23 het grootste en het gemiddelde dataverlies bij interval 24, 6 en 1 (`begin` is 2). Wat valt op?

## Opdracht 6: extra, kiezen binnen een budget

Fotostudio Lente heeft 150 euro per jaar. De top drie risico's (N1.5, kans maal gevolg, elk 6): ransomware, de laptop wordt gestolen en een account wordt gekraakt. Kies maatregelen die binnen het budget blijven en leg uit welke risico's je ermee kleiner maakt en welke niet.

| maatregel | kosten per jaar |
| --- | --- |
| A een schijf bij familie, elke maand bijwerken | 10 euro |
| B een cloud back-up met oude versies | 120 euro |
| C een herstelproef twee keer per jaar | 0 euro (een uur eigen tijd) |
| D een wachtwoordkluis | 36 euro |
| E een tweede stap met een sleutel | 50 euro |

...............................................................

## Exit-ticket (op een briefje)

1. Waarom is synchroniseren geen back-up?
2. Back-up om 22:00, storing om 03:00. Het herstel duurt 3 uur en elk uur stil kost 100 euro. Wat is het dataverlies, en wat kost het stilliggen?
3. Noem een organisatorische maatregel en wat hij doet wat techniek niet doet.
4. Wat snap je nog niet helemaal?
