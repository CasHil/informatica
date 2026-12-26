# Werkblad I3.1: Practicum: je eigen AI-model trainen

Namen: ............................................  Klas: ..............

**Dit leer je.** Je laat de computer twee letters herkennen aan je eigen tekeningen en controleert of dat lukt.

Je traint een klein model dat op een raster van 5 bij 5 vakjes een **T** van een **L** onderscheidt. Je maakt zelf de voorbeelden, schrijft één stuk van het model en test het op de tekeningen van een ander tweetal.

Je krijgt van de docent twee bestanden: `leer.py` (het model, waarin een stuk ontbreekt) en `voorbeelden.txt` (zes startvoorbeelden). Zet ze samen in één map.

## De mijlpalen

Laat elke mijlpaal aftekenen door de docent. Zonder paraaf (handtekening) ga je niet verder.

| Mijlpaal | Wat de docent ziet | Paraaf |
| --- | --- | --- |
| 1 Data klaar | minstens 6 voorbeelden van elke letter, waarvan minstens 4 per letter van jou; `leer.py` leest het bestand zonder foutmelding | |
| 2 Het model leert | je hebt `voorspel` zelf geschreven; de score op de trainingsdata is 100% (of je legt uit waarom niet) | |
| 3 Getest op andermans tekeningen | `test.txt` is van een ander tweetal; je laat de score en één fout zien en zegt waarom het model zich vergiste | |
| 4 Afgesloten | het reflectieformulier is ingevuld | |

## Hoe een tekening eruitziet

In `voorbeelden.txt` staat elk voorbeeld als een blok: eerst de letter, dan vijf regels van vijf tekens. `#` is zwart en `.` is wit. Tussen twee blokken staat een lege regel.

```text
T
#####
..#..
..#..
..#..
..#..

L
#....
#....
#....
#....
#####
```

Gebruik hoofdletters: elk voorbeeld van de T begint met de regel `T`, elk voorbeeld van de L met `L`.

## Deel 1: data klaar en een model dat leert

**Stap 1 (2 minuten).** Open `leer.py` en `voorbeelden.txt` naast elkaar. Draai `leer.py`. Er ontbreekt nog een stuk, dus de score is ongeveer 50%. Dat klopt.

**Stap 2 (4 minuten).** Typ vier eigen tekeningen van de T en vier van de L onder de zes die er al staan. Kopieer een blok en verander een paar vakjes: zet de letter een rij lager, maak hem dikker of kleiner. Maak er ook één waarvan je twijfelt welke letter het is. Je hebt dan 7 voorbeelden per letter.

Elk blok heeft precies 5 regels van 5 tekens, met een lege regel erna. Klopt een blok niet, dan zegt het programma welk.

**Stap 3 (3 minuten).** Zoek de functie `voorspel` in `leer.py`. Voor elk vakje telt het gewicht keer het vakje mee (zwart is 1, wit is 0). Al die getallen samen plus de bias is `som`. Schrijf de twee regels die ontbreken:

1. Een `for`-lus waarin `i` van 0 tot en met 24 loopt (`range(AANTAL)`).
2. Een regel in de lus die het gewicht van vakje `i` keer vakje `i` bij `som` optelt.

De regel die van `som` een getal tussen 0 en 1 maakt, staat er al.

**Stap 4 (3 minuten).** Draai `leer.py` opnieuw. Vul de tabel in.

| | jouw antwoord |
| --- | --- |
| Gemiddelde fout in de laatste ronde | |
| Score op de trainingsdata | |
| Welke vakjes hebben het hoogste gewicht? | |
| Welke vakjes hebben het laagste (meest negatieve) gewicht? | |

Vraag mijlpaal 1 en 2 aan.

## Deel 2: testen op andermans tekeningen

**Stap 5 (2 minuten).** Stuur je `voorbeelden.txt` naar een ander tweetal. Sla hun bestand op als `test.txt`, in dezelfde map als `leer.py`. Haal er de zes startvoorbeelden uit (de bovenste zes blokken): die heeft jouw model al gezien. Lukt dat niet? Vraag de docent om `test_voorbeeld.txt` en noem het `test.txt`.

**Stap 6 (3 minuten).** Draai `leer.py`. Onderaan staat de score op de testdata: de tekeningen van het andere tweetal. Vul de tabel in.

| | jouw antwoord |
| --- | --- |
| Score op je eigen trainingsdata | |
| Score op de testdata (tekeningen van het andere tweetal) | |
| Welke tekeningen gaan fout? Teken er één na. | |

**Stap 7 (3 minuten).** Kies één fout. Geen fout? Voeg aan `test.txt` lastige tekeningen toe, bijvoorbeeld een L met de stam in de middelste kolom, tot het model zich vergist. Kijk naar de gewichten die het programma bovenaan laat zien.

1. Door welk vakje of welke vakjes ging het model de fout in? Schrijf rij en kolom op.
2. Is dit vakje positief (trekt naar T) of negatief (trekt naar L)? Past dat bij de fout?
3. Leg uit waarom het model dit niet uit jullie trainingsdata kon leren.

Vraag mijlpaal 3 aan.

**Stap 8 (4 minuten).** Probeer één verbetering en meet wat er gebeurt. Kies één van deze drie:

- Voeg drie tekeningen toe die op de fout lijken en train opnieuw.
- Verander `LEERSNELHEID` (bovenaan `leer.py`; hoe groot elke stap is) van 0.1 naar 0.5, of naar 0.01.
- Verander `RONDES` (hoe vaak het model alle tekeningen langsloopt) van 200 naar 20, of naar 2000.

| wat je veranderde | score trainingsdata | score testdata (tekeningen van het andere tweetal) |
| --- | --- | --- |
| niets (begin) | | |
| | | |

Schrijf in één zin op wat er veranderde en wat niet.

.....................................................................................................

## Een verwarringstabel (vwo)

Een score van 90% zegt niet welke fouten het model maakt. Schrijf in `leer.py` een functie `verwarring(gewichten, bias, voorbeelden, letters)` die deze tabel telt en print:

| | model zegt L | model zegt T |
| --- | --- | --- |
| het was een L | | |
| het was een T | | |

Tip: gebruik een dictionary met als sleutel `(echte_letter, gok)`. Hoe je `gok` berekent, zie je in `beoordeel`.

Schrijf op welke fout het model vaker maakt, en wat dat over je tekeningen zegt.

.....................................................................................................

## Twee andere letters (extra)

Kies twee andere letters, bijvoorbeeld O en X, of E en F. Maak eigen voorbeelden, train en meet. Is het makkelijker of moeilijker dan T en L? Leg uit waarom.

## Fop je model (extra)

**a.** Teken een T waarvan het model denkt dat het een L is. Zet hem in `test.txt` en draai `leer.py`.

**b.** Leg met de gewichten uit waarom het model zich vergist.

.....................................................................................................

**c.** Kun je met meer tekeningen zorgen dat het model elke T herkent, waar hij ook staat? Leg uit.

.....................................................................................................

## Logboek

Vul na stap 2, 4, 6 en 8 één regel in. Dit logboek lever je in bij de eindopdracht.

| tijd | wat deden we | wat ging goed of fout | wat doen we nu |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |

## Reflectieformulier

Vul dit alleen in, aan het eind van de les.

1. Wat staat er in `voorbeelden.txt`, en waarom moeten er voorbeelden van beide letters in staan?

2. Vergelijk je score op je eigen tekeningen met die op de tekeningen van het andere tweetal. Wat zegt dat over het model?

3. Kies een fout die het model maakte. Welk vakje of welke vakjes verklaren die?

4. Noem één ding dat je de volgende keer anders doet.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Stap 2, hint 1.** Kopieer een heel blok, met de regel met de letter erbij.
- **Stap 2, hint 2.** Zet er een lege regel tussen. Tel daarna de regels en de tekens per regel.
- **Stap 3, hint 1.** Wat moet bij `som` komen voor vakje 0? En voor vakje 1?
- **Stap 3, hint 2.** De eerste regel is `for i in range(AANTAL):`.
- **Stap 3, hint 3.** In de lus tel je iets bij `som` op: `gewichten[i]` keer iets van hetzelfde vakje.
- **Stap 4, hint 1.** Onder `gewichten per vakje` staan vijf regels. Zoek het grootste en het kleinste getal.
- **Stap 6, hint 1.** Kijk naar de regels die met `fout:` beginnen.
- **Stap 7, hint 1.** Leg de foute tekening naast het raster met gewichten. Welke zwarte vakjes hebben een groot getal?
- **Stap 7, hint 2.** Vraag je af of zo'n tekening in `voorbeelden.txt` stond.
- **Stap 8, hint 1.** Verander maar één ding en noteer eerst de oude scores.
- **Verwarringstabel, hint 1.** Begin met een lege dictionary en loop met `for pixels, letter in voorbeelden:`.
- **Fop je model, hint 1.** Welke vakjes hebben een negatief gewicht?
- **Fop je model, hint 2.** Maak de T kleiner en schuif hem naar linksonder.
