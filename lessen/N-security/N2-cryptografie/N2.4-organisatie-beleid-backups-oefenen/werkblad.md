# Werkblad N2.4: Beveiliging organiseren: beleid, back-ups en oefenen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit hoe een bedrijf zich voorbereidt op het moment dat het misgaat.

Je probeert niets uit op een echt systeem.

> **Woorden van vandaag**
>
> | Woord | Wat het betekent |
> | --- | --- |
> | 3-2-1-regel | 3 kopieën, op 2 soorten opslag, 1 op een andere plek; plus een kopie die niet meeverandert |
> | synchroniseren | een map overal gelijk houden, ook als je per ongeluk wist of als ransomware versleutelt; dus geen back-up |
> | dataverlies | het werk sinds de laatste back-up dat je kwijt bent |
> | hersteltijd | hoe lang het stil ligt tot alles terug is |
> | herstelproef | een back-up echt terugzetten, om te weten of het werkt en hoe lang het duurt |
> | ransomware | een virus dat je bestanden versleutelt en losgeld eist |
> | minste rechten | iedereen krijgt alleen de rechten die hij nodig heeft |
> | beleid | een afspraak op papier: wie, wat en wanneer |
> | draaiboek | de handelingen, in volgorde en met namen, voor als het misgaat |
> | organisatie | bepaalt wie wat mag en oefent wat je doet als het misgaat; techniek kan dat niet kiezen |

> **De vier vragen bij een back-upschema**
>
> 1. Wat mag ik kwijt?
> 2. Hoe lang mag het stil?
> 3. Wat kost het?
> 4. Wat is de grens van mijn keuze? (Wat lost de keuze niet op?)

## Opdracht 1: Oefen samen

**a.** Zaterdag 08:00: alle bestanden zijn onleesbaar. Zet de handelingen in de goede volgorde. Een ervan doe je nooit.

A computers loskoppelen van het netwerk, B losgeld betalen, C de eigenaar en de beheerder bellen, D op een schone computer herstellen uit de offline back-up, E wachtwoorden wijzigen, F klanten informeren.

Volgorde: ........ ........ ........ ........ ........   Nooit: ........

**b.** Noem één ding dat misgaat bij een draaiboek dat nooit is geoefend.

...............................................................

## Opdracht 2: Beoordeel drie back-upopzetten

Bakkerij De Korenbloem heeft een bestelsysteem op een server in de achterkamer. Drie opzetten:

- **X.** Elke nacht een kopie op een tweede schijf in dezelfde serverkast. De schijf blijft aangesloten: wie bij de server kan, kan ook bij de oude versies. Oude versies blijven 30 dagen bewaard.
- **Y.** Een cloudmap die alles automatisch bijwerkt.
- **Z.** Elke nacht een kopie op een tweede schijf in de serverkast, en elke week gaat een schijf offline mee naar het huis van de bakker. Oude versies blijven 30 dagen bewaard.

**a.** Vul in: blijft de data, of is hij weg?

| ramp | X | Y | Z |
| --- | --- | --- | --- |
| de schijf van de server valt uit | | | |
| brand in de serverruimte | | | |
| ransomware versleutelt alles | | | |
| een map is per ongeluk gewist, na 3 dagen gemerkt | | | |

**b.** Welke opzet overleeft het meest? Leg uit waarom.

...............................................................

**c.** Verbeter opzet X met één kleine, goedkope verandering zodat hij ook brand en ransomware overleeft. Wat verander je?

...............................................................

**d.** (vwo) Controleer opzet Z met de vier regels van de 3-2-1-regel: 3 kopieën, 2 soorten, 1 elders, 1 die niet meeverandert. Welke regel mist?

...............................................................

**e.** (vwo) Wat voeg je toe aan opzet Z?

...............................................................

## Opdracht 3: Reken dataverlies en schade uit

**a.** Vul in. Tijden zijn op een 24-uurs klok. Bij de tweede en derde regel moet je de dag goed tellen.

| back-upschema | wanneer de storing is | dataverlies |
| --- | --- | --- |
| elke nacht om 02:00 | 16:00 | |
| elk uur, op het hele uur | 09:30 | |
| elke vrijdag om 18:00 | zondag 12:00 | |
| elke avond om 22:00 | 03:00 (de nacht erna) | |

**b.** Bakkerij De Korenbloem verkoopt overdag 6 bestellingen per uur van gemiddeld 25 euro. Herstellen duurt 3 uur. Hoeveel euro aan bestellingen loopt de bakker mis zolang het stil ligt?

...............................................................

**c.** (vwo) Webwinkel Bloem verkoopt overdag (08:00 tot 22:00) 12 bestellingen per uur van 30 euro. De storing komt in het slechtste geval vlak voor sluiting. Vul de tabel in voor twee schema's.

| schema | uren met bestellingen die je kwijt bent | bestellingen kwijt | schade in euro |
| --- | --- | --- | --- |
| elke nacht om 02:00 | | | |
| elk uur | | | |

**d.** (vwo) Een storing komt gemiddeld eens per twee jaar voor (kans 0,5 per jaar). Reken voor beide schema's de verwachte schade per jaar uit: kans maal schade, zoals bij de risicoanalyse.

...............................................................

**e.** (vwo) Elk uur een back-up kost 600 euro per jaar extra. Welk schema kies je? Leg uit waarom.

...............................................................

## Opdracht 4: Verdeel de rechten

Dierenpension De Poot heeft vier mensen en zes mappen. Iedereen krijgt alleen de rechten die hij nodig heeft (minste rechten).

| | Klantgegevens | Dieren en medisch | Planning | Boekhouding | Website | Back-ups |
| --- | --- | --- | --- | --- | --- | --- |
| Eigenaar (alles regelen) | | | | | | |
| Baliemedewerker (afspraken, klanten ontvangen) | | | | | | |
| Verzorger (dieren eten geven, medisch) | | | | | | |
| Boekhouder (een dag per week, van buiten) | | | | | | |

**a.** Zet een kruisje waar iemand de map echt nodig heeft.

**b.** Het account van de baliemedewerker wordt gehackt. Hoeveel van de zes mappen ziet de aanvaller?

...............................................................

**c.** Hoeveel mappen zou de aanvaller zien als iedereen alles mocht?

...............................................................

**d.** Schrijf een beleidsregel met wie, wat en wanneer voor een medewerker die vertrekt.

...............................................................

## Opdracht 5: Reken dataverlies uit in Python

Je hebt een computer met Python nodig, bijvoorbeeld Thonny.

```python
def dataverlies(backup_uur, storing_uur):
    return (storing_uur - backup_uur) % 24

print(dataverlies(2, 16))
print(dataverlies(22, 3))
```

**a.** Voorspel de twee uitvoerregels. Typ de code daarna over en controleer.

**b.** Leg uit waarom er `% 24` staat.

**c.** Pas de aanroepen aan: een back-up om 06:00 en een storing om 02:00 de volgende nacht. Wat is het dataverlies? ........

**d.** Schrijf een `for`-lus die voor elk uur van de storing (0 tot en met 23) het dataverlies bij een back-up om 02:00 print.

**e.** Wat is het grootste dataverlies?

**f.** (vwo) Pas de functie aan voor een back-up elke `interval` uur, met de eerste om uur `begin`:

```python
def dataverlies_elke(interval, begin, storing):
    return (storing - begin) % interval
```

Bereken met een lijst of lus voor elk storingsuur 0 tot en met 23 het grootste en het gemiddelde dataverlies bij interval 24, 6 en 1 (`begin` is 2).

**g.** (vwo) Wat valt je op aan de uitkomsten van f?

## Opdracht 6: Kies maatregelen binnen een budget (extra)

Fotostudio Lente heeft 150 euro per jaar. De top drie risico's (risico is kans maal gevolg, elk 6): ransomware, de laptop wordt gestolen en een account wordt gekraakt.

| maatregel | kosten per jaar |
| --- | --- |
| A een schijf bij familie, elke maand bijwerken | 10 euro |
| B een cloud back-up met oude versies | 120 euro |
| C een herstelproef twee keer per jaar | 0 euro (een uur eigen tijd) |
| D een wachtwoordkluis | 36 euro |
| E een tweede stap met een sleutel | 50 euro |

**a.** Kies maatregelen die samen binnen het budget blijven.

...............................................................

**b.** Leg uit welke risico's je ermee kleiner maakt en welke niet.

...............................................................

## Exit-ticket (op een briefje)

1. Waarom is synchroniseren geen back-up?
2. Back-up om 21:00, storing om 04:00. Het herstel duurt 3 uur en elk uur stil kost 100 euro. Wat is het dataverlies, en wat kost het stilliggen?
3. Noem een organisatorische maatregel en wat hij doet wat techniek niet doet.
4. Wat snap je nog niet helemaal?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Bij a: wat verspreidt zich nu nog, en hoe stop je dat?
- **Opdracht 1, hint 2.** Bij b: wat kan er veranderd zijn sinds het draaiboek is geschreven?
- **Opdracht 2, hint 1.** Vraag per vakje: staat de kopie op een andere plek dan de server?
- **Opdracht 2, hint 2.** Vraag ook: verandert de kopie mee als iemand wist of versleutelt?
- **Opdracht 2, hint 3.** Bij d: loop de vier regels één voor één langs en tel bij Z mee.
- **Opdracht 3, hint 1.** Zoek eerst het moment van de laatste back-up vóór de storing.
- **Opdracht 3, hint 2.** Bij de vrijdag: tel eerst tot zaterdag 00:00 en dan verder.
- **Opdracht 3, hint 3.** Bij c: op welke uren van de dag komen er bestellingen binnen?
- **Opdracht 4, hint 1.** Vraag bij elk vakje: kan deze persoon zijn werk zonder deze map doen?
- **Opdracht 4, hint 2.** Bij b: welke rij van je tabel hoort bij het gehackte account?
- **Opdracht 4, hint 3.** Bij d: begin met "De eigenaar ...". Wat doet die, en vóór wanneer?
- **Opdracht 5, hint 1.** Bij a: reken eerst `storing_uur - backup_uur` uit.
- **Opdracht 5, hint 2.** Bij b: wat gebeurt er met de klok na 23:00? `-19 % 24` is 5: Python telt er 24 bij op.
- **Opdracht 5, hint 3.** Bij d: welke waarden moet `storing` één voor één krijgen? Kijk bij `range`.
- **Opdracht 6, hint 1.** Schrijf per risico op welke maatregelen erbij passen.
- **Opdracht 6, hint 2.** Tel de kosten op. Welk risico blijft over als het geld op is?
