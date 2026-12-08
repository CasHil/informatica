# Werkblad Q2.3: Algoritmen die over mensen beslissen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Alle gemeenten, personen en bedragen op dit werkblad zijn verzonnen, behalve opdracht 3.

De regel van Gemeente Dorpsveld (kamerhuursubsidie): 10 punten per verhuizing in twee jaar, 20 punten bij wisselend inkomen, 25 punten in wijk Zuid, 15 punten bij een eerder verbeterde fout. Vanaf 50 punten volgt extra controle.

De vier vragen die een brief moet beantwoorden (de vier briefvragen): **Wie besliste? Welke feiten telden? Hoe zwaar? Wat kan ik doen?**

## Opdracht 1: wie beslist echt?

Schrijf bij elke situatie of het besluit **uitsluitend geautomatiseerd** is (ja of nee) en één zin waarom.

**a.** (samen) Een webwinkel keurt een betaling automatisch goed of af op basis van een score. Niemand kijkt mee.

**b.** Bij de gemeente krijgt een medewerker 300 scores per dag. Hij heeft een knop "akkoord", ziet het dossier niet en mag niet afwijken.

**c.** Een medewerker krijgt de score als advies, leest het dossier, belt de aanvrager en wijkt in één op de tien gevallen af.

**d.** (verdieping) Een bank gebruikt een kredietscore van een extern bureau. De bankmedewerker volgt die score vrijwel altijd. Zo'n score kan zelf een geautomatiseerd besluit zijn, ook al tekent de bank. Leg uit met de woorden "in beslissende mate" waarom.

## Opdracht 2: een brief herschrijven (basis)

Yara krijgt een brief van Gemeente Dorpsveld: "Uw aanvraag is geselecteerd voor extra controle. Reden: risicoscore." Yara heeft 3 verhuizingen in twee jaar, een wisselend inkomen, woont in wijk Noord en heeft eerder een fout verbeterd.

**a.** Welke van de vier vragen beantwoordt de brief? Welke niet?

**b.** Bereken de score van Yara. Laat zien hoe.

**c.** Schrijf de brief opnieuw zodat hij alle vier de vragen beantwoordt. Gebruik 5 tot 6 zinnen.

## Opdracht 3: het echte geval (huiswerk)

Bij de kinderopvangtoeslag gebruikte de Belastingdienst/Toeslagen een risicomodel waarin nationaliteit meetelde (Autoriteit Persoonsgegevens, 2020). Ouders moesten grote bedragen terugbetalen en kregen vaak geen duidelijke reden (Parlementaire ondervragingscommissie, "Ongekend onrecht", december 2020).

**a.** Welke van de vier vragen had de organisatie volgens deze feiten niet beantwoord?

**b.** Welke van de drie waarborgen (mens die echt meekijkt, uitleg, herstel) ontbrak? Kies er twee en leg uit.

**c.** Wie was verantwoordelijk? Waarom is "het algoritme" geen goed antwoord?

## Opdracht 4: een controle die zichzelf bevestigt (verdieping, huiswerk)

In werkelijkheid is fraude in wijk Noord en wijk Zuid even vaak (5 op de 100 controles). Dorpsveld stuurt 100 controles per ronde: 70 naar de wijk met de meeste vondsten tot nu toe, 30 naar de andere. Zo bekijkt het systeem zijn eigen eerdere vondsten.

```python
echt = 0.05
gevonden = {"Noord": 4.0, "Zuid": 5.0}
for ronde in range(1, 6):
    if gevonden["Zuid"] > gevonden["Noord"]:
        meeste = "Zuid"
    else:
        meeste = "Noord"
    for wijk in gevonden:
        controles = 70 if wijk == meeste else 30
        gevonden[wijk] += controles * echt
    aandeel = gevonden["Zuid"] / (gevonden["Noord"] + gevonden["Zuid"])
    print(ronde, round(aandeel * 100, 1))
```

**a.** (traceren) Voorspel: wordt het aandeel van Zuid in de vondsten na vijf rondes groter, kleiner of gelijk aan de start? Wat is het aandeel aan de start (rond af op één decimaal)?

**b.** (traceren) Voer uit en schrijf de uitvoer op.

**c.** (uitleggen) Verander `70` en `30` in `50` en `50`. Wat gebeurt er met het aandeel? Wat zegt dit over hoe controles verdeeld moeten worden?

**d.** (uitleggen) Waarom ziet het systeem zelf niet dat het zichzelf bevestigt?

## Opdracht 5: eisen stellen (verdieping)

Dorpsveld wil de wijk laten meetellen, omdat in Zuid in het verleden meer fouten zijn gevonden.

**a.** Waarom is dat een slecht argument? Gebruik de woorden "gecontroleerd" en "gevonden".

**b.** Schrijf drie eisen aan het systeem van Dorpsveld, in één zin elk. Eén gaat over de mens, één over uitleg en één over herstel.

## Opdracht 6: een echt algoritme zoeken (extra, computer)

Zoek in het Algoritmeregister van de Nederlandse overheid een algoritme dat iets over mensen bepaalt. Schrijf op: de organisatie, wat het algoritme doet, en welke van de vier vragen het register beantwoordt.
