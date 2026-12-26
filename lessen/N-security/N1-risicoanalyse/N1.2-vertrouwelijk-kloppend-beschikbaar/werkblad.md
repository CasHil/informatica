# Werkblad N1.2: Wat beveilig je? Vertrouwelijk, kloppend, beschikbaar

Naam: ............................................  Klas: ..............

**Dit leer je.** Je kiest wat bij een systeem het belangrijkst is en wat beveiligen kost.

De systemen op dit werkblad bestaan niet echt.

## Opdracht 0: tien punten verdelen per systeem

**a.** Verdeel per systeem precies 10 punten over geheim, kloppend en bereikbaar. Hoe meer punten, hoe zwaarder het weegt. Schrijf erbij waarom.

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
| belang | hoe zwaar een eigenschap weegt: de schade als het misgaat, hoog, midden of laag, met een reden |
| afweging | een maatregel verhoogt de ene eigenschap en kan een andere verlagen |
| beschikbaarheidspercentage | het deel van de tijd dat het systeem werkt |

> **Uitvaltijd uitrekenen.** Een jaar rekenen we op 365 dagen van 24 uur: 8760 uur.
>
> Uitvaltijd per jaar = 8760 uur × (100 min het percentage) ÷ 100.

## Opdracht 1: afwegen bij het dossier van de huisarts

**a.** Vul rij 2 en 3 in: wat gaat omhoog en wat kan omlaag? Rij 1 is al ingevuld.

| Maatregel | Omhoog | Kan omlaag | Waarom |
| --- | --- | --- | --- |
| Het dossier versleutelen | geheim | bereikbaar | sleutel kwijt is alles kwijt |
| Een back-up op een andere plek | | | |
| Een maatregel van jezelf: | | | |

**b.** Bij deze drie maatregelen staat al wat omhoog gaat. Schrijf erbij wat omlaag kan.

| Maatregel | Omhoog | Kan omlaag |
| --- | --- | --- |
| Elke arts logt in met pas en sms-code | geheim | |
| Een kopie van alles op een tweede plek | bereikbaar | |
| Het systeem slaat elk uur automatisch op | kloppend | |

## Opdracht 2: vijf maatregelen afwegen

**a.** Schrijf bij elke maatregel wat omhoog gaat en wat omlaag kan of wat het kost.

| Maatregel | Omhoog | Kan omlaag of kost |
| --- | --- | --- |
| Een wachtwoord van 14 tekens verplicht | | |
| Updates installeren in de nacht | | |
| Een firewall die alles blokkeert behalve wat nodig is | | |
| Elk uur een back-up | | |
| Een logboek van wie wanneer inlogt | | |

## Opdracht 3: de uitvaltijd uitrekenen

**a.** Vul de tabel in. Rij 1 is al ingevuld.

| Beschikbaarheid | Uitval | Uitvaltijd per jaar in uren |
| --- | --- | --- |
| 90% | 10% | 876 |
| 99% | 1% | |
| 99,9% | 0,1% | |
| 99,99% | 0,01% | |

**b.** Een webshop verliest 200 euro per uur dat hij niet werkt. Reken uit wat hij per jaar verliest bij 99% en bij 99,9%. ........

**c.** Een extra negen in het percentage kost veel geld. Kies een systeem uit opdracht 0 waarvoor jij dat het waard vindt, en geef een reden. ........

Een app werkt alleen als de app én de server werken. De beschikbaarheid van het geheel krijg je door de twee beschikbaarheden te vermenigvuldigen.

**d.** (vwo) De app en de server zijn allebei 99,9% beschikbaar. Reken de beschikbaarheid van het geheel uit (0,999 × 0,999). ........

**e.** (vwo) Hoeveel uren uitval per jaar is dat? ........

**f.** (vwo) Nu is de app 99,9% en de server 99% beschikbaar. Reken de beschikbaarheid van het geheel uit. ........

**g.** (vwo) Welk onderdeel moet je dus eerst verbeteren? ........

## Opdracht 4: de uitvaltijd met Python

Deze opdracht maak je thuis. Heb je thuis geen computer, maak dan **a** en **b** op papier.

```python
def uitval_in_uren(percentage):
    uren_per_jaar = 365 * 24
    return uren_per_jaar * (100 - percentage) / 100

print(round(uitval_in_uren(99), 2))
```

**a.** Voorspel wat het programma laat zien, en controleer je voorspelling in Python. ........

**b.** Wat zijn de waarden van `uren_per_jaar` en van `(100 - percentage) / 100` als `percentage` 99 is? ........

**c.** Laat het programma ook de uitval voor 99,9 en 99,99 printen. Vergelijk met je tabel van opdracht 3. ........

**d.** Schrijf een tweede functie `uitval_in_minuten(percentage)` die de uitval in minuten teruggeeft. ........

**e.** Wat geeft `uitval_in_minuten(99.99)`? ........

**f.** (vwo) Schrijf een functie `haalbaar(percentage, max_uren)` die `True` teruggeeft als de uitval per jaar niet groter is dan `max_uren`, en anders `False`. Test hem met `haalbaar(99.9, 10)` en `haalbaar(99, 10)`. ........

## Opdracht 5: kloppend controleren met een hash (vwo)

Deze opdracht maak je thuis. De hash van een tekst heet hier een vingerafdruk: dezelfde tekst geeft altijd dezelfde vingerafdruk.

```python
import hashlib

def vingerafdruk(tekst):
    return hashlib.sha256(tekst.encode()).hexdigest()

origineel = vingerafdruk("Cijfer: 7")
print(vingerafdruk("Cijfer: 7") == origineel)
print(vingerafdruk("Cijfer: 4") == origineel)
```

**a.** Voorspel de twee regels uitvoer, en controleer je voorspelling in Python. ........

**b.** Leg uit wat je met deze vingerafdruk wel en niet kunt zien. Denk aan: dát iets veranderd is, wat het was en door wie. ........

**c.** Waar moet je de vingerafdruk van het origineel bewaren om iets aan de controle te hebben? ........

## Opdracht 6: een eigen systeem afwegen (extra)

Kies een systeem uit je eigen leven: een spel met een account, het wifi-netwerk thuis of het ov.

**a.** Geef per eigenschap hoog, midden of laag, met een reden. ........

**b.** Kies één maatregel en schrijf op wat omhoog gaat en wat omlaag kan. ........

**c.** Bestaat er een maatregel die niets kost? Geef een voorbeeld of leg uit waarom niet. ........

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 0, hint 1.** Vraag per systeem: wat gebeurt er als dit misgaat, en voor wie?
- **Opdracht 0, hint 2.** Kies eerst wat bij dit systeem het minst erg is. Geef dat de minste punten.
- **Opdracht 1, hint 1.** Wat is na de maatregel moeilijker, trager of duurder geworden?
- **Opdracht 1, hint 2.** Bij een back-up is er een tweede kopie. Wat kan daarmee gebeuren?
- **Opdracht 2, hint 1.** Vraag per rij: wie kan nu niet meer wat eerst wel kon?
- **Opdracht 2, hint 2.** Zie je geen eigenschap die omlaag gaat? Denk aan geld of werk.
- **Opdracht 3, hint 1.** Gebruik de formule uit het kader. Reken eerst 100 min het percentage uit.
- **Opdracht 3, hint 2.** Bij b: hoeveel uur staat de winkel stil, en wat kost elk uur?
- **Opdracht 3, hint 3.** Bij d tot en met f: reken met 0,999 en 0,99 en maak er daarna weer een percentage van.
- **Opdracht 4, hint 1.** Reken eerst uit wat tussen de haakjes staat.
- **Opdracht 4, hint 2.** Bij d: een uur heeft 60 minuten. Welke functie kun je opnieuw gebruiken?
- **Opdracht 4, hint 3.** Bij f: welke vergelijking met `max_uren` is soms waar en soms niet?
- **Opdracht 5, hint 1.** Vergelijk de twee regels uitvoer. Wat vertellen ze je niet?
- **Opdracht 5, hint 2.** Bij c: wat kan iemand doen die bij de tekst én bij de vingerafdruk kan?
- **Opdracht 6, hint 1.** Stel per eigenschap dezelfde vraag als bij opdracht 0.
- **Opdracht 6, hint 2.** Bij c: kijk verder dan de drie eigenschappen. Wat kost een maatregel nog meer?

## Exit-ticket (knip af en lever in)

Naam: ............................................

1. De webagenda van de huisarts. Per eigenschap hoog, midden of laag, met één zin reden.
2. Je versleutelt alle bestanden met één sleutel. Wat gaat omhoog en wat kan omlaag?
3. Een dienst belooft 99,99%. Hoeveel minuten per jaar is hij uit de lucht?
