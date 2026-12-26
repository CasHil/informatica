# Werkblad I1.1: Wanneer noem je een computer intelligent?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ontdekt wanneer je een computer intelligent noemt, en wanneer niet.

> **Drie vragen om een systeem te beoordelen.**
> 1. Wat is het doel?
> 2. Wat is nieuw? Wat doet het bij een situatie die niemand vooraf uitschreef?
> 3. Wie voorzag dat? Schreef een mens precies op wat het in dit geval moet doen? Zo ja, dan zijn het vaste regels. Zo nee, en gaat het goed met iets nieuws om? Dan noemen we het AI.

## Opdracht 1: vaste regels of AI?

Vul de tabel in. Is er niets nieuws? Schrijf dan "niets" en zet een streep in de kolom erna.

| Systeem | Wat is nieuw? | Doet het daar iets goeds mee? | Vaste regels (V) of AI (A)? |
| --- | --- | --- | --- |
| 1. Een verkeerslicht dat om de 40 seconden wisselt | | | |
| 2. Een stemassistent die een zin begrijpt die nog nooit is gezegd | | | |
| 3. Een webwinkel met een lijstje dat een medewerker schreef: wie een tent koopt, ziet een slaapzak | | | |
| 4. Een app die een zin vertaalt die nog nooit is vertaald | | | |

## Opdracht 2: intelligent of niet?

**a.** Een klasgenoot was er niet. Leg in twee zinnen uit hoe je test of gedrag intelligent is. Geef er een eigen voorbeeld bij.

**b.** Is het gedrag van deze systemen intelligent? Schrijf bij elk systeem ja of nee, met één reden.

1. Een kassa die de prijs van een artikel opzoekt in een lijst.
2. Een spamfilter dat een nieuwe phishingmail tegenhoudt die het nog nooit zag.
3. Een rolluik dat om 22:00 uur dichtgaat.

**c.** In de les hield de klas P eerst voor een mens. P is het programma met vier vaste regels. Je ziet het bij opdracht 5. Gebruik je test uit **a** en leg uit waarom P geen intelligent gedrag laat zien.

## Opdracht 3: klopt de stelling? (havo)

Schrijf bij elke stelling of hij klopt, en leg in één zin uit waarom.

1. Een snelle computer is intelligent.
2. Een programma met veel regels is slimmer dan een programma met weinig regels.
3. Een systeem dat leert, laat altijd intelligent gedrag zien.

## Opdracht 4: schaken en het AI-effect (vwo)

In 1997 versloeg een schaakcomputer de wereldkampioen. Het programma zocht zetten vooruit en gebruikte regels die mensen hadden geschreven.

**a.** Laat het schaakprogramma intelligent gedrag zien volgens de test? Leg uit.

**b.** Betekent AI dat een systeem zelf leert? Leg uit met dit voorbeeld.

**c.** Veel mensen noemen schaakprogramma's nu "gewoon software", maar vroeger noemden ze het AI. Hoe komt dat, denk je?

**d.** Bedenk nog een voorbeeld van iets wat eerst AI leek en nu gewoon is.

## Opdracht 5: het programma P (extra)

Dit is het programma P uit de les. Typ het over en voer het uit.

> **Nieuwe Python.** `zin.startswith("ik ben ")` is waar als de zin zo begint. `strip(".?! ")` haalt die tekens weg aan het begin en het eind. `zin[7:]` is de zin vanaf teken 7, dus zonder "ik ben ".

```python
def antwoord(zin):
    zin = zin.lower().strip(".?! ")
    if zin.startswith("ik ben "):
        return "Waarom ben je " + zin[7:] + "?"
    if zin.startswith("ik heb "):
        return "Hoe lang heb je al " + zin[7:] + "?"
    if "vader" in zin or "moeder" in zin:
        return "Vertel eens meer over je gezin."
    return "Wat denk jij zelf?"

print(antwoord("Ik ben blij."))
```

**a.** Wat geeft `antwoord("Ik heb honger")` terug? Schrijf eerst je voorspelling op en controleer die daarna.

**b.** Voeg een regel toe voor zinnen met het woord "school". Schrijf op met welke zin je hem test.

**c.** Bedenk drie zinnen waarop P een raar antwoord geeft. Wat zegt dat over een programma met vaste regels?

**d.** Stel dat je P een miljoen regels geeft. Geeft P dan nooit meer een raar antwoord? Leg uit.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk per systeem: kan er iets gebeuren wat niemand vooraf heeft opgeschreven?
- **Opdracht 1, hint 2.** Verkeerslicht: het wisselt elke 40 seconden, wat er ook gebeurt. Wat is daar nieuw?
- **Opdracht 2, hint 1.** Denk aan de olifantvraag. Waarom ging P daar de mist in?
- **Opdracht 2, hint 2.** Vraag je bij elk systeem af: dekt één regel alle gevallen?
- **Opdracht 3, hint 1.** Zoek bij elke stelling een voorbeeld waarbij hij niet klopt.
- **Opdracht 3, hint 2.** Bij 1: een rekenmachine is heel snel. Wat doet hij bij iets nieuws?
- **Opdracht 3, hint 3.** Bij 3: een app zag alleen foto's van witte honden. Wat doet hij bij een zwarte hond?
- **Opdracht 4, hint 1.** Gebruik de drie vragen boven aan het blad. Wat is nieuw bij een schaakpartij?
- **Opdracht 4, hint 2.** Bij c: wat verandert er in je hoofd als je weet hoe een goocheltruc werkt?
- **Opdracht 5, hint 1.** Loop de regels van boven naar beneden langs. Welke regel past als eerste?
- **Opdracht 5, hint 2.** Bij b: zet je nieuwe regel vóór de laatste `return`.
- **Opdracht 5, hint 3.** Bij d: hoeveel verschillende zinnen kan iemand typen?
