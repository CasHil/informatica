# Werkblad I1.1: Wat noemen we intelligent?

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Je gebruikt drie vragen om een systeem te beoordelen:

1. **Wat is het doel?**
2. **Wat is nieuw?** Wat doet het bij een situatie die niemand specifiek uitschreef?
3. **Wie voorzag dat?** Kon een mens voor elk geval een regel schrijven? Zo ja, dan zijn het vaste regels. Zo nee, dan is het AI.

## Opdracht 1: samen

Vul de tabel in. Systeem 1 doet de docent voor, systeem 2 doen jullie samen, systeem 3 doe je alleen. Systeem 4 bespreken we daarna.

| Systeem | Wat is nieuw? | Doet het daar iets goeds mee? | Vaste regels (V) of AI (A)? |
| --- | --- | --- | --- |
| 1. Een verkeerslicht dat om de 40 seconden wisselt | | | |
| 2. Een stemassistent die een zin begrijpt die nog nooit is gezegd | | | |
| 3. Een webwinkel met een lijstje dat een medewerker schreef: wie een tent koopt, ziet een slaapzak | | | |
| 4. Een app die een zin vertaalt die nog nooit is vertaald | | | |

## Opdracht 2: pas de drie vragen toe

**a.** Schrijf in eigen woorden op: wat is de test voor intelligent gedrag?

**b.** Beoordeel de systemen. Zet erbij of het gedrag intelligent is en geef één reden.

1. Een kassa die de prijs van een artikel opzoekt in een lijst.
2. Een spamfilter dat een nieuwe phishingmail vangt die het nog nooit zag.
3. Een rolluik dat om 22:00 uur sluit.

**c.** In de les werd P voor een mens aangezien. Waarom was P toch geen intelligent systeem? Gebruik de test uit **a**.

## Opdracht 3: waar of niet waar? (havo)

Zeg of de stelling klopt en leg uit met één zin.

1. Een snelle computer is intelligent.
2. Een programma met veel regels is slimmer dan een met weinig regels.
3. Een systeem dat leert, laat altijd intelligent gedrag zien.

## Opdracht 4: schaken en het AI-effect (vwo)

In 1997 versloeg een schaakcomputer de wereldkampioen. Het programma zocht vooruit en gebruikte regels die mensen hadden geschreven.

**a.** Laat het schaakprogramma intelligent gedrag zien volgens de test? Leg uit.

**b.** Betekent "AI" dus dat een systeem zelf leert? Leg uit met dit voorbeeld.

**c.** Veel mensen noemen schaakprogramma's nu "gewoon software", terwijl ze het vroeger AI noemden. Waarom, denk je? Verzin een ander voorbeeld van iets dat eerst AI leek en nu gewoon is.

## Opdracht 5: extra, met computer (huiswerk, ongeveer 15 minuten)

Typ het programma `antwoord` van slide 6 over en draai het. Hulp: `zin.startswith("ik ben ")` is waar als de zin zo begint, `strip(".?! ")` haalt die tekens van het begin en eind weg, en `zin[7:]` is de zin vanaf teken 7, dus zonder "ik ben ".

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

**a.** (traceren) Wat geeft `antwoord("Ik heb honger")` terug? Voorspel eerst, draai daarna.

**b.** (schrijven) Voeg een regel toe voor zinnen met het woord "school". Welke zin typ je om hem te testen?

**c.** (uitleggen) Bedenk drie zinnen waar het programma een raar antwoord op geeft. Wat zegt dat over een programma met vaste regels?

## Afsluiting: exit-ticket

Op een los briefje:

1. Wat is de test voor intelligent gedrag?
2. Noem een programma met vaste regels en een AI-systeem.
3. Wat is cognitive computing, in één zin?
