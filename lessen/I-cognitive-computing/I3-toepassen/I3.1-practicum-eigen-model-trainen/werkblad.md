# Werkblad I3.1: Practicum, een eigen model trainen

Namen: ............................................  Klas: ..............

In dit practicum train je een klein model: één neuron dat op een raster van 5 bij 5 vakjes een **T** van een **L** onderscheidt. Je maakt zelf de voorbeelden, je schrijft één stuk van het model, en je test het op de tekeningen van een ander tweetal.

Je krijgt twee bestanden uit de map `materiaal`: `leer.py` (het model, met een gat) en `voorbeelden.txt` (zes startvoorbeelden). Bewaar alles in één map. Het model draait met gewoon Python; je hebt geen extra bibliotheken nodig.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## De mijlpalen

Laat de docent elke mijlpaal aftekenen. Zonder paraaf ga je niet verder.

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

Alle voorbeelden van de letter T beginnen met de regel `T`, alle voorbeelden van de L met `L`. Gebruik hoofdletters.

## Deel 1: data klaar en een model dat leert

**Stap 1 (2 minuten).** Open `leer.py` en `voorbeelden.txt` naast elkaar. Draai `leer.py` één keer. Het model heeft nog een gat, dus de score is laag (ongeveer 50%). Dat klopt.

**Stap 2 (4 minuten).** Typ vier eigen tekeningen van de T en vier van de L onder de zes die er al staan. Kopieer een blok en verander een paar vakjes: laat de letter een rij lager staan, maak hem dikker, maak hem kleiner. Maak er één die je niet zeker weet. Je hebt dan 7 voorbeelden per letter.

Let op: elk blok heeft precies 5 regels van 5 tekens, met een lege regel erna. Een foutmelding van het programma vertelt je welke letter niet klopt.

**Stap 3 (3 minuten, schrijven).** Zoek de functie `voorspel` in `leer.py`. Het model rekent voor elk vakje uit hoeveel dat vakje meetelt: het gewicht keer het vakje (1 voor zwart, 0 voor wit). Alles bij elkaar plus de bias is `som`. Schrijf de regels die ontbreken:

1. Een `for`-lus die `i` van 0 tot en met 24 langs gaat (`range(AANTAL)`).
2. Een regel in de lus die bij `som` het gewicht van vakje `i` keer vakje `i` optelt.

De regel die van `som` een getal tussen 0 en 1 maakt, staat er al.

**Stap 4 (3 minuten).** Draai `leer.py` opnieuw. Noteer:

| | jouw antwoord |
| --- | --- |
| Gemiddelde fout in de laatste ronde | |
| Score op de trainingsdata | |
| Welk vakje heeft het hoogste gewicht? | |
| Welk vakje heeft het laagste (meest negatieve) gewicht? | |

Vraag mijlpaal 1 en 2 aan.

## Deel 2: testen op andermans tekeningen

**Stap 5 (2 minuten).** Stuur `voorbeelden.txt` naar een ander tweetal. Jullie krijgen hun bestand. Sla het op als `test.txt`, in dezelfde map als `leer.py`. Geen bestand beschikbaar? Gebruik `test_voorbeeld.txt` uit de map `materiaal`: hernoem het naar `test.txt`.

**Stap 6 (3 minuten).** Draai `leer.py`. De score op de testdata (de nieuwe tekeningen) staat onderaan.

| | jouw antwoord |
| --- | --- |
| Score op je eigen trainingsdata | |
| Score op de testdata (tekeningen van het andere tweetal) | |
| Welke tekeningen gaan fout? Teken er één na. | |

**Stap 7 (3 minuten, uitleggen).** Kies één fout. Kijk naar het gewichtenraster dat het programma bovenaan toont.

1. Welk vakje of welke vakjes hebben het model verleid? Schrijf de plek op (rij en kolom).
2. Is dit vakje positief (trekt naar T) of negatief (trekt naar L)? Past dat bij de fout?
3. Waarom had het model dit niet kunnen weten uit jullie trainingsdata?

Vraag mijlpaal 3 aan.

**Stap 8 (4 minuten).** Probeer één verbetering en meet wat er gebeurt. Kies er één:

- Voeg drie tekeningen toe die op de fout lijken en train opnieuw.
- Verander `LEERSNELHEID` (bovenaan `leer.py`) van 0.1 naar 0.5, of naar 0.01.
- Verander `RONDES` van 200 naar 20, of naar 2000.

| wat je veranderde | score trainingsdata | score testdata (tekeningen van het andere tweetal) |
| --- | --- | --- |
| niets (begin) | | |
| | | |

Wat verandert er, en wat niet? Eén zin.

## Vwo: een verwarringstabel (schrijven)

Een score van 90% zegt niet welke fouten het model maakt. Maak in `leer.py` een functie `verwarring(gewichten, bias, voorbeelden, letters)` die telt:

| | model zegt L | model zegt T |
| --- | --- | --- |
| het was een L | | |
| het was een T | | |

Hint: een dictionary met als sleutel `(echte_letter, gok)`, zoals in `beoordeel`. Print de vier getallen onder de score. Welke fout is vaker? Wat zegt dat over je tekeningen?

## Sneller klaar

Kies twee andere letters (bijvoorbeeld O en X, of E en F). Maak eigen voorbeelden, train, en meet. Is het makkelijker of moeilijker dan T en L? Waarom?

## Logboek

Vul na elke stap één regel in. Dit logboek lever je mee in voor de eindopdracht.

| tijd | wat deden we | wat ging goed of fout | wat doen we nu |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |

## Reflectieformulier (exit-ticket, alleen invullen)

1. Wat staat er in `voorbeelden.txt`, en waarom moeten er voorbeelden van beide letters in staan?

2. Je score was hoger op je eigen tekeningen dan op die van het andere tweetal. Wat zegt dat over het model?

3. Kies een fout die het model maakte. Welk vakje of welke vakjes verklaren die?

4. Noem één ding dat je de volgende keer anders doet.
