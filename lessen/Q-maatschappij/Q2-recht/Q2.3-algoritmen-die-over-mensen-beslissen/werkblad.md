# Werkblad Q2.3: Algoritmen die over mensen beslissen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je gaat na of een mens echt meebeslist en wat een brief moet uitleggen.

> **De regel van Gemeente Dorpsveld (kamerhuursubsidie).** 10 punten per verhuizing in twee jaar, 20 punten bij een wisselend inkomen, 25 punten als je in wijk Zuid woont, 15 punten als je eerder een fout hebt verbeterd. Vanaf 50 punten volgt een extra controle.

> **De vier briefvragen.** Een brief over een besluit moet zeggen: **Wie besliste? Welke feiten telden mee? Hoe zwaar telde elk feit? Wat kan ik doen?**
>
> Let op: een extra controle is nog geen besluit. Bezwaar maken kan meestal pas tegen het besluit op de aanvraag.

## Opdracht 1: beslist een mens echt mee?

Is het besluit uitsluitend geautomatiseerd? Dat is: het systeem beslist en een mens kan niet echt afwijken. Schrijf ja of nee, en waarom in één zin.

**a.** Een webwinkel keurt een betaling automatisch goed of af op basis van een score. Niemand kijkt mee.

..........................................................................................

**b.** Bij de gemeente krijgt een medewerker 300 scores per dag. Hij heeft een knop "akkoord", ziet het dossier niet en mag niet afwijken.

..........................................................................................

**c.** Een medewerker krijgt de score als advies, leest het dossier, belt de aanvrager en wijkt in één op de tien gevallen af.

..........................................................................................

**d.** Een bank gebruikt een kredietscore van een ander bedrijf. De medewerker van de bank volgt die score bijna altijd. Volgens de Europese rechter kan zo'n score zelf een geautomatiseerd besluit zijn, ook al tekent de bank. Leg uit waarom. Gebruik de woorden "in beslissende mate" (dat is: de score bepaalt het besluit grotendeels).

..........................................................................................

## Opdracht 2: herschrijf een brief

Yara krijgt een brief van Gemeente Dorpsveld: "Uw aanvraag is geselecteerd voor extra controle. Reden: risicoscore." Yara is in twee jaar 3 keer verhuisd, heeft een wisselend inkomen, woont in wijk Noord en heeft eerder een fout verbeterd.

**a.** Welke van de vier briefvragen beantwoordt de brief?

..........................................................................................

**b.** Bereken de score van Yara. Laat zien hoe.

..........................................................................................

**c.** Schrijf de brief opnieuw, zodat hij alle vier de briefvragen beantwoordt. Gebruik 5 of 6 zinnen.

..........................................................................................

..........................................................................................

..........................................................................................

..........................................................................................

..........................................................................................

..........................................................................................

## Opdracht 3: het echte geval

Bij de kinderopvangtoeslag gebruikte de Belastingdienst/Toeslagen een risicomodel waarin nationaliteit meetelde (Autoriteit Persoonsgegevens, 2020). Ouders moesten grote bedragen terugbetalen en kregen vaak geen duidelijke reden (Parlementaire ondervragingscommissie, "Ongekend onrecht", december 2020).

**a.** Welke van de vier briefvragen bleven volgens deze feiten onbeantwoord?

..........................................................................................

**b.** Er zijn drie waarborgen: een mens die echt meekijkt, uitleg en herstel. Kies er twee die ontbraken en leg bij elk uit waarom.

..........................................................................................

**c.** Wie was verantwoordelijk? Waarom is "het algoritme" geen goed antwoord?

..........................................................................................

## Opdracht 4: een controle die zichzelf bevestigt

In werkelijkheid komt fraude in wijk Noord en wijk Zuid even vaak voor: bij 5 van de 100 controles. Dorpsveld doet 100 controles per ronde: 70 in de wijk waar tot nu toe het meest is gevonden, 30 in de andere wijk.

```python
echt = 0.05
gevonden = {"Noord": 4.0, "Zuid": 5.0}
for ronde in range(1, 6):
    if gevonden["Zuid"] > gevonden["Noord"]:
        meeste = "Zuid"
    else:
        meeste = "Noord"
    for wijk in gevonden:
        if wijk == meeste:
            controles = 70
        else:
            controles = 30
        gevonden[wijk] += controles * echt
    aandeel = gevonden["Zuid"] / (gevonden["Noord"] + gevonden["Zuid"])
    print(ronde, round(aandeel * 100, 1))
```

**a.** Bereken welk deel van de vondsten aan de start uit Zuid komt, in procenten met één decimaal.

..........................................................................................

**b.** Voorspel: is dat aandeel na vijf rondes groter, kleiner of even groot?

..........................................................................................

**c.** Voer de code uit. Schrijf de uitvoer op.

..........................................................................................

..........................................................................................

..........................................................................................

..........................................................................................

..........................................................................................

**d.** Verander `70` en `30` in `50` en `50`. Wat gebeurt er nu met het aandeel van Zuid?

..........................................................................................

**e.** Waarom merkt het systeem zelf niet dat het zichzelf bevestigt?

..........................................................................................

## Opdracht 5: stel eisen aan het systeem

Dorpsveld wil de wijk laten meetellen, omdat in Zuid vroeger meer fouten zijn gevonden.

Denk eerst na: waar vind je meer fouten, als je ergens vaker kijkt?

**a.** Waarom is dat een slecht argument? Gebruik de woorden "gecontroleerd" en "gevonden".

..........................................................................................

**b.** Schrijf drie eisen aan het systeem van Dorpsveld, elk in één zin: één over de mens, één over uitleg en één over herstel.

..........................................................................................

..........................................................................................

..........................................................................................

## Opdracht 6: zoek een echt algoritme (extra)

Zoek op de computer in het Algoritmeregister van de Nederlandse overheid (algoritmes.overheid.nl) een algoritme dat iets over mensen bepaalt.

**a.** Van welke organisatie is het algoritme?

..........................................................................................

**b.** Wat doet het algoritme?

..........................................................................................

**c.** Welke van de vier briefvragen beantwoordt het register?

..........................................................................................

**d.** Bestaat er een brief die alle vier de briefvragen beantwoordt en toch oneerlijk is? Geef een voorbeeld en leg het uit in twee zinnen.

..........................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk per situatie wat de mens kan zien en wat hij mag.
- **Opdracht 1, hint 2.** Stel steeds de vraag: kan deze mens tot een ander besluit komen?
- **Opdracht 1, hint 3.** Bij d: kijk wat de medewerker van de bank in de praktijk met de score doet.
- **Opdracht 2, hint 1.** Leg de brief naast de vier briefvragen in het kader.
- **Opdracht 2, hint 2.** Bij b: loop de regel in het bovenste kader zin voor zin langs.
- **Opdracht 2, hint 3.** Bij c: begin elke zin met het antwoord op één briefvraag.
- **Opdracht 3, hint 1.** Kijk wat de tekst zegt over wat ouders wel en niet te horen kregen.
- **Opdracht 3, hint 2.** Bij c: aan wie zou een ouder een brief kunnen sturen?
- **Opdracht 4, hint 1.** Bij a: tel de twee getallen in `gevonden` op. Welk deel is van Zuid?
- **Opdracht 4, hint 2.** Bij b: kijk welke wijk in ronde 1 de meeste controles krijgt.
- **Opdracht 4, hint 3.** Bij e: vergelijk `echt` met de getallen die in `gevonden` terechtkomen.
- **Opdracht 5, hint 1.** Bij a: wat moet er gebeuren voordat je een fout kunt vinden?
- **Opdracht 5, hint 2.** Bij b: schrijf per eis op wat de gemeente moet doen en voor wie.
- **Opdracht 6, hint 1.** Zoek in het register op een woord als `controle` of `aanvraag`.
- **Opdracht 6, hint 2.** Bij d: kijk nog eens naar de brief aan Yara en naar de regel van Dorpsveld.
