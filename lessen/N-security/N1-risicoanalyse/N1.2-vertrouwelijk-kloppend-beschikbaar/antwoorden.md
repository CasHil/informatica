# Antwoorden N1.2: Wat beveilig je? Vertrouwelijk, kloppend, beschikbaar

Alle rekenwerk en alle code is met Python 3 gecontroleerd.

## Opdracht 0

**a.** (T2) Open vraag: er is geen goed antwoord, de reden telt. Een redelijke verdeling om naast de klas te leggen (geheim, kloppend, bereikbaar):

| Systeem | Geheim | Kloppend | Bereikbaar | Reden |
| --- | --- | --- | --- | --- |
| Dossier op de spoedeisende hulp | 3 | 3 | 4 | privé, een verkeerde bloedgroep is gevaarlijk, en zonder dossier geen zorg |
| Weer-app | 0 | 3 | 7 | niets geheims, een verkeerde temperatuur is jammer, geen app is vervelend (of 0, 4, 6) |
| Saldo in een bank-app | 3 | 5 | 2 | een verkeerd saldo is erger dan even niet kijken |
| Rooster op de schoolsite | 0 | 4 | 6 | niets geheims, een verkeerd lokaal is vervelend, het rooster moet er 's ochtends zijn |

Goed werk: de som is 10, de verdelingen verschillen per systeem en elke verdeling heeft een reden met "als dit uitvalt, dan ...". Fout: voor alle systemen dezelfde verdeling kiezen zonder reden.

## Opdracht 1

**a.** (T1)

| Maatregel | Omhoog | Kan omlaag | Waarom |
| --- | --- | --- | --- |
| Het dossier versleutelen | geheim | bereikbaar | kwijte sleutel is alles kwijt |
| Een back-up op een andere plek | bereikbaar en kloppend | geheim | er is een extra kopie, die ook weg kan raken of gelezen kan worden |
| Een maatregel van jezelf | open | open | de omlaag-kolom moet iets echts zijn, geen "niets" |

**b.** (T1)

| Maatregel | Omhoog | Kan omlaag |
| --- | --- | --- |
| Pas en sms-code | geheim | bereikbaar (telefoon kwijt, geen bereik) |
| Een kopie op een tweede plek | bereikbaar | geheim (de kopie kan ook gelezen worden) |
| Elk uur automatisch opslaan | kloppend | bereikbaar (het systeem is even bezig) of de kosten |

## Opdracht 2

**a.** (T1)

| Maatregel | Omhoog | Kan omlaag of kost |
| --- | --- | --- |
| Wachtwoord van 14 tekens | geheim | bereikbaar voor wie het vergeet; gemak |
| Updates in de nacht | geheim en kloppend (fouten gerepareerd) | bereikbaar als een update misgaat of het systeem opnieuw moet starten |
| Firewall die alles blokkeert behalve wat nodig is | geheim | bereikbaar als iets nodigs per ongeluk wordt geblokkeerd |
| Elk uur een back-up | bereikbaar en kloppend | opslagruimte, geld; geheim als de kopie slecht beveiligd is |
| Logboek van wie wanneer inlogt | kloppend (je ziet wie iets deed) | privacy van de gebruikers; ruimte |

Andere goede antwoorden zijn welkom, als de omlaag-kolom iets echts noemt.

## Opdracht 3

**a.** (T1) Uitvaltijd = 8760 × uitval:

| Beschikbaarheid | Uitval | Uitvaltijd per jaar in uren |
| --- | --- | --- |
| 90% | 10% | 876 |
| 99% | 1% | 87,6 |
| 99,9% | 0,1% | 8,76 |
| 99,99% | 0,01% | 0,876 (ongeveer 52,6 minuten) |

**b.** (T1) Bij 99%: 87,6 uur × 200 euro = 17 520 euro. Bij 99,9%: 8,76 × 200 = 1752 euro. Het verschil is 15 768 euro per jaar.

**c.** (I) Open. Een goed antwoord kiest een systeem waar uitval veel kost of gevaarlijk is (het dossier, de brandmelder) en zegt dat de extra negen daar meer oplevert dan hij kost. Voor het weer of het rooster is 99% vaak genoeg.

**d.** (T2) 0,999 × 0,999 = 0,998001, dus 99,8001%.

**e.** (T2) De uitval is 0,1999% van 8760 uur, ongeveer 17,5 uur per jaar. Dat is bijna het dubbele van elk onderdeel apart: twee dingen die allebei moeten werken, maken het geheel zwakker dan elk deel.

**f.** (T2) 0,999 × 0,99 = 0,98901, dus 98,901%. Dat is ongeveer 96,3 uur uitval per jaar.

**g.** (T2) Eerst de server: de zwakste schakel bepaalt het meest.

## Opdracht 4

**a.** (T1) Uitvoer: `87.6`.

**b.** (T1) `uren_per_jaar` is 8760 en `(100 - percentage) / 100` is 0,01 (in Python `0.01`). Daaruit komt 8760 × 0,01 = 87,6.

**c.** (T1) `print(round(uitval_in_uren(99.9), 2))` geeft `8.76`; `print(round(uitval_in_uren(99.99), 2))` geeft `0.88` (afgerond op twee decimalen). Dat klopt met opdracht 3 (0,876). Zonder `round` staat er een staartje door de manier waarop de computer decimale getallen bewaart (bijvoorbeeld 8.759999999999502).

**d.** (T2)

```python
def uitval_in_minuten(percentage):
    return uitval_in_uren(percentage) * 60
```

**e.** (T1) Ongeveer 52,6 (zonder `round` staat er 52.56000000002689).

**f.** (T2)

```python
def haalbaar(percentage, max_uren):
    return uitval_in_uren(percentage) <= max_uren
```

`haalbaar(99.9, 10)` is `True` (8,76 uur); `haalbaar(99, 10)` is `False` (87,6 uur).

## Opdracht 5

**a.** (T1) `True` en `False`.

**b.** (I) Je ziet dát de tekst veranderd is: bij één teken verschil is de vingerafdruk een heel andere. Je ziet niet wat het was, en niet door wie. En de hash voorkomt de verandering niet.

**c.** (I) Op een andere plek dan de gegevens zelf, en zo dat niemand ze kan aanpassen. Een aanvaller die de tekst én de vingerafdruk samen kan veranderen, wordt niet betrapt.

## Opdracht 6

**a.** (I) Open. Let op: elke eigenschap heeft een niveau én een reden.

**b.** (I) Open. De maatregel noemt iets echts dat omlaag kan.

**c.** (I) Bijna nooit. Ook een maatregel die niets aan de drie eigenschappen schaadt, kost tijd, geld of aandacht. Een update installeren kost bijvoorbeeld een herstart. Een goed antwoord noemt een voorbeeld en wat het toch kost, of legt uit waarom de prijs heel klein kan zijn.

## Exit-ticket

1. (T2, doel 1) Een goed voorbeeld: geheim hoog (medische gegevens zijn privé), kloppend hoog (een verkeerde afspraak of medicijn kan schade geven), bereikbaar midden of hoog (zonder agenda geen afspraken, maar de praktijk kan bellen). De reden telt, niet het niveau. Veelgemaakt: alle drie hoog zonder reden, of alleen een niveau.
2. (T1, doel 2) Geheim omhoog. Bereikbaar omlaag: raakt de sleutel kwijt, dan is alles kwijt. Veelgemaakt: "alles gaat omhoog" (de maatregel heeft geen prijs).
3. (T1, doel 3) Ongeveer 4,4 uur (4,38). Veelgemaakt: 0,44 (verkeerde macht van tien), 8,76 (het percentage 99,9 genomen) of 43,8 (0,5% in plaats van 0,05%).

## Veelgemaakte fouten

- Een maatregel noemen zonder prijs. Vraag: "Wat kost het?"
- 99% lezen als "bijna altijd": het is 87,6 uur per jaar.
- Bij opdracht 3d tot en met 3g de percentages optellen in plaats van vermenigvuldigen.
- Het belang als gevoel opschrijven ("ik vind geheim belangrijk") in plaats van als schade als het misgaat.
