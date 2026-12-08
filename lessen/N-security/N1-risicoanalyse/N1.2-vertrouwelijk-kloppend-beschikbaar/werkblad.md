# Werkblad N1.2: Vertrouwelijk, kloppend, beschikbaar

Naam: ............................................  Klas: ..............

Alles op dit werkblad is verzonnen. Een jaar rekenen we op 365 dagen van 24 uur: 8760 uur.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 0: tien punten per systeem (ontdekken, in de les)

Verdeel per systeem precies 10 punten over geheim, kloppend en bereikbaar. Hoe meer punten, hoe zwaarder het weegt. Schrijf erbij waarom.

| Systeem | Geheim | Kloppend | Bereikbaar | Samen | Waarom |
| --- | --- | --- | --- | --- | --- |
| Dossier op de spoedeisende hulp | | | | 10 | |
| Weer-app | | | | 10 | |
| Saldo in een bank-app | | | | 10 | |
| Rooster op de schoolsite | | | | 10 | |

## Wat je nu weet

| Woord | Wat het is |
| --- | --- |
| geheim (vertrouwelijkheid) | alleen wie het mag, ziet het |
| kloppend (integriteit) | gegevens zijn juist en blijven heel |
| bereikbaar (beschikbaarheid) | je kunt erbij als het nodig is |
| belang | hoe zwaar een eigenschap weegt: de schade bij uitval, hoog, midden of laag, met een reden |
| afweging | een maatregel verhoogt de ene eigenschap en kan een andere verlagen |
| beschikbaarheidspercentage | het deel van de tijd dat het systeem werkt |

Uitvaltijd per jaar = 8760 uur × (100 min het percentage) ÷ 100.

## Opdracht 1: het dossier van de huisarts (samen)

**a.** Kies een maatregel. Schrijf op wat omhoog gaat en wat omlaag kan. Rij 1 doen we samen.

| Maatregel | Omhoog | Kan omlaag | Waarom |
| --- | --- | --- | --- |
| Het dossier versleutelen | geheim | bereikbaar | kwijte sleutel is alles kwijt |
| Een back-up op een andere plek | | | |
| Een maatregel van jezelf: | | | |

**b.** Extra steun. Hier staat bij drie maatregelen wat omhoog gaat. Schrijf erbij wat omlaag kan.

| Maatregel | Omhoog | Kan omlaag |
| --- | --- | --- |
| Elke arts logt in met pas en sms-code | geheim | |
| Een kopie van alles op een tweede plek | bereikbaar | |
| Het systeem slaat elk uur automatisch op | kloppend | |

## Opdracht 2: vijf maatregelen (havo en vwo)

Zet bij elke maatregel wat omhoog gaat en wat kan omlaag (of wat het kost).

| Maatregel | Omhoog | Kan omlaag of kost |
| --- | --- | --- |
| Een wachtwoord van 14 tekens verplicht | | |
| Updates installeren in de nacht | | |
| Een firewall die alles blokkeert behalve wat nodig is | | |
| Elk uur een back-up | | |
| Een logboek van wie wanneer inlogt | | |

## Opdracht 3: de uitvaltijd uitrekenen (havo en vwo)

**a.** Vul de tabel in. Rij 2 is al gedaan.

| Beschikbaarheid | Uitval | Uitvaltijd per jaar in uren |
| --- | --- | --- |
| 90% | 10% | |
| 99% | 1% | 87,6 |
| 99,9% | 0,1% | |
| 99,99% | 0,01% | |

**b.** Een webshop verliest 200 euro per uur dat hij niet werkt. Wat verliest hij per jaar bij 99% en wat bij 99,9%?

**c.** Een extra negen in het percentage kost veel geld. Voor welke systemen uit opdracht 0 vind jij dat het waard is? Noem er één en geef een reden.

## Opdracht 4: Python, de uitvaltijd (huiswerk)

```python
def uitval_in_uren(percentage):
    uren_per_jaar = 365 * 24
    return uren_per_jaar * (100 - percentage) / 100

print(round(uitval_in_uren(99), 2))
```

**a.** (traceren) Voorspel wat het programma laat zien. Controleer het in Python.

**b.** (schrijven) Laat het programma ook de uitval voor 99,9 en 99,99 zien. Klopt dat met opdracht 3?

**c.** (schrijven) Schrijf een tweede functie `uitval_in_minuten(percentage)` die de uitval in minuten teruggeeft. Wat geeft hij voor 99,99?

**d.** (schrijven, vwo) Schrijf een functie `haalbaar(percentage, max_uren)` die `True` teruggeeft als de uitval per jaar niet groter is dan `max_uren`, en anders `False`. Test hem met `haalbaar(99.9, 10)` en `haalbaar(99, 10)`.

## Opdracht 5: kloppend controleren met een hash (vwo, huiswerk)

```python
import hashlib

def vingerafdruk(tekst):
    return hashlib.sha256(tekst.encode()).hexdigest()

origineel = vingerafdruk("Cijfer: 7")
print(vingerafdruk("Cijfer: 7") == origineel)
print(vingerafdruk("Cijfer: 4") == origineel)
```

**a.** (traceren) Voorspel de twee regels uitvoer. Controleer het.

**b.** (uitleggen) Wat kun je met deze vingerafdruk wel zien, en wat niet? Denk aan: dát iets veranderd is, wat het was en door wie.

**c.** (uitleggen) Waar moet je de vingerafdruk van het origineel bewaren om iets aan de controle te hebben?

## Opdracht 6: een eigen systeem afwegen (extra)

Kies een systeem uit je eigen leven (een spel met een account, het wifi-netwerk thuis, het ov-systeem). Geef per eigenschap hoog, midden of laag met een reden. Kies dan één maatregel en schrijf op wat omhoog gaat en wat omlaag kan.

## Opdracht 7: twee onderdelen na elkaar (vwo)

Een app werkt alleen als de app én de server werken.

**a.** Allebei zijn 99,9% beschikbaar. Wat is de beschikbaarheid van het geheel? (Vermenigvuldig de twee kansen: 0,999 × 0,999.) Hoeveel uren uitval per jaar is dat?

**b.** De app is 99,9% en de server 99%. Wat is de beschikbaarheid van het geheel? Welk onderdeel moet je dus eerst verbeteren?

## Exit-ticket (knip af en lever in)

Naam: ............................................

1. De webagenda van de huisarts. Per eigenschap hoog, midden of laag, met één zin reden.
2. Je versleutelt alle bestanden met één sleutel. Wat gaat omhoog en wat kan omlaag?
3. Een dienst belooft 99,99%. Hoeveel minuten per jaar uit de lucht?
