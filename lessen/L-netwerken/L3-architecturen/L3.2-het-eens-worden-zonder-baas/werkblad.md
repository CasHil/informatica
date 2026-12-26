# Werkblad L3.2: Hoe computers het eens worden zonder baas

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit hoe computers samen één besluit nemen, ook als er eentje uitvalt.

Zet `consensus.py` en `knopen.py` in dezelfde map. In `knopen.py` schrijf je twee functies. Een **knoop** is een computer in de groep, met een eigen kopie van de lijst met verkochte kaarten. In `consensus.py` staan twee nabootsingen (simulaties) klaar.

- `proef(n, drempel, uitval)`: Sam en Noor vragen tegelijk alle `n` knopen om de laatste kaart. `uitval` is het aantal kapotte knopen. Elke werkende knoop zegt ja tegen de eerste die vraagt. De **drempel** is het aantal ja's dat je nodig hebt. De simulatie draait 10000 keer. Ze laat zien hoe vaak de kaart **dubbel verkocht** is, **een koper** heeft of **niemand**.
- `pat_kans(n, kandidaten, uitval)`: meerdere knopen willen tegelijk leider zijn (voor opdracht 5).

## Opdracht 1: bouw samen de twee functies

```python
def meerderheid(n):
    return ........


def kan_besluiten(n, uitgevallen):
    levend = ........
    return ........
```

**a.** Maak `meerderheid` af in `knopen.py`.

**b.** Wat geeft `meerderheid(4)`? ........

**c.** Maak `kan_besluiten` af in `knopen.py`.

**d.** Wat geeft `kan_besluiten(5, 3)`? ........

**e.** Draai `proef(5, 2)` en `proef(5, 3)` en vul de tabel in.

| drempel | dubbel verkocht | een koper | niemand |
| --- | --- | --- | --- |
| 2 | | | |
| 3 | | | |

**f.** Een klasgenoot zet in `meerderheid` alleen `return n // 2`. Pas jouw functie zo aan en draai `meerderheid(4)`.

**g.** Draai nu `proef(4, 2)`. Hoe vaak is de kaart dubbel verkocht? ........ Zet `meerderheid` daarna terug.

## Opdracht 2: zoek uit hoeveel knopen mogen uitvallen

**a.** Schrijf een lus over `n` van 3 tot en met 9 die voor elke `n` de meerderheid print en het grootste aantal knopen dat mag uitvallen. Vul daarmee de tabel in.

| n | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| meerderheid | | | | | | | |
| hoogstens uit | | | | | | | |

**b.** Vergelijk 3 en 4, 5 en 6, en 7 en 8. Wat valt je op?

........................................................................................

**c.** Leg uit waarom een vierde knoop bij drie knopen geen goede koop is.

........................................................................................

## Opdracht 3: kies de drempel

**a.** Draai `proef(5, drempel)` voor drempel 1 tot en met 5 (zonder uitval) en vul de tabel in.

| drempel | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| dubbel verkocht | | | | | |
| een koper | | | | | |
| niemand | | | | | |

**b.** Draai `proef(5, 3, uitval)` voor uitval 0, 1, 2 en 3 en vul de tabel in.

| uitval | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| dubbel verkocht | | | | |
| een koper | | | | |
| niemand | | | | |

**c.** Wat is de laagste drempel die nooit dubbel verkoopt? ........

**d.** Leg met de getallen uit waarom je geen hogere drempel kiest, bijvoorbeeld 5.

........................................................................................

Bij uitval 1 is `kan_besluiten(5, 1)` waar. Toch geeft `proef(5, 3, 1)` bij ongeveer vier op de tien keer "niemand".

**e.** Leg uit hoe dat kan.

........................................................................................

**f.** Wat moeten Sam en Noor dan doen?

........................................................................................

## Opdracht 4: redeneer over uitval en breuken

**a.** Een bedrijf heeft drie servers en denkt erover er een vierde bij te kopen. Schrijf op wat de vierde server oplevert voor het aantal servers dat mag uitvallen, en wat hij kost.

........................................................................................

Vijf knopen. De verbinding breekt: drie knopen zitten links, twee rechts.

**b.** Welke kant kan nog een besluit nemen? ........

**c.** Sam zit links en Noor rechts. Ze willen allebei de kaart. Wat gebeurt er?

........................................................................................

Nu zijn er vier knopen. De verbinding breekt: twee links, twee rechts.

**d.** Wat gebeurt er?

........................................................................................

**e.** Wat zegt dat over een even aantal knopen?

........................................................................................

## Opdracht 5: twee leiders tegelijk (verdieping)

Soms willen twee knopen tegelijk de leider zijn. Elke kandidaat stemt op zichzelf, elke andere knoop stemt op een willekeurige kandidaat. Wie een meerderheid van alle `n` knopen heeft, wint. Haalt niemand het, dan is er een **patstelling** en volgt een nieuwe ronde.

**a.** Draai `pat_kans(n, 2)` voor n van 3 tot en met 8 en vul de tabel in.

| n | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- |
| patstelling (%) | | | | | | |
| gemiddeld aantal rondes | | | | | | |

**b.** Wat valt je op bij oneven en even `n`?

........................................................................................

**c.** Leg uit waarom twee kandidaten bij oneven `n` nooit een patstelling krijgen.

........................................................................................

**d.** Draai ook `pat_kans(5, 3)`. Wat gebeurt er met de kans op een patstelling bij drie kandidaten?

........................................................................................

**e.** In het echt wachten knopen een willekeurige tijd voor ze zich kandidaat stellen. Leg uit waarom dat helpt.

........................................................................................

## Opdracht 6: kies veilige lees- en schrijfgroepen (extra)

Een lijst staat op 5 knopen. Een **schrijfactie** moet W knopen bereiken, een **leesactie** vraagt R knopen en neemt het nieuwste antwoord. De lezer moet zeker minstens één knoop zien die de laatste schrijfactie kent.

**a.** Vul R + W in en zet een kruisje bij elke veilige combinatie.

| W | R | R + W | veilig? |
| --- | --- | --- | --- |
| 3 | 3 | | |
| 4 | 2 | | |
| 2 | 3 | | |
| 3 | 2 | | |
| 1 | 5 | | |
| 2 | 4 | | |

**b.** Schrijf de regel in R, W en n op die zegt wanneer het veilig is. ........

**c.** Denk aan de twee groepen uit de les die een knoop delen. Leg daarmee uit waarom die regel werkt.

........................................................................................

Een webwinkel schrijft zelden en leest vaak.

**d.** Welke combinatie (W, R) kiest hij? ........

**e.** Wat kost die keuze als er een knoop uitvalt?

........................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Schrijf voor 3, 4 en 5 knopen op hoeveel ja's meer dan de helft is.
- **Opdracht 1, hint 2.** Probeer `//` op die drie getallen. Wat moet er nog bij?
- **Opdracht 1, hint 3.** Bij `kan_besluiten`: reken eerst uit hoeveel knopen nog werken. Vergelijk dat met een meerderheid van hoeveel knopen?
- **Opdracht 2, hint 1.** Gebruik `range(3, 10)` en roep in de lus `meerderheid(n)` aan.
- **Opdracht 2, hint 2.** Hoeveel knopen moeten er blijven werken? De rest kun je missen.
- **Opdracht 3, hint 1.** Zet elke aanroep op een eigen regel, dan draai je alles in één keer.
- **Opdracht 3, hint 2.** Bij e: verdeel 4 werkende knopen over Sam en Noor. Welke verdelingen kunnen er?
- **Opdracht 4, hint 1.** Reken voor elke kant uit of ze een meerderheid van álle knopen heeft.
- **Opdracht 5, hint 1.** Bij c: elke kandidaat stemt op zichzelf. Hoeveel stemmen zijn er dan nog te verdelen?
- **Opdracht 5, hint 2.** Is dat aantal even of oneven? Kunnen beide kandidaten dan evenveel krijgen?
- **Opdracht 6, hint 1.** Teken vijf cirkels. Kleur W knopen voor schrijven en R andere voor lezen. Past dat?
