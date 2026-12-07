# Antwoorden L3.1: Client-server, peer-to-peer en de cloud

## Opdracht 1

Alle antwoorden volgen de drie vragen van het bord.

| | Systeem | Waar staan de gegevens? | Vorm | Wat valt uit? |
| --- | --- | --- | --- | --- |
| a | De mail van school | op de mailserver van school | client-server | Server uit: niemand krijgt of verstuurt mail. Eén telefoon uit: alleen die gebruiker |
| b | Een webwinkel | op de server van de winkel (of in de cloud) | client-server | Server uit: niemand kan bestellen. Eén klant uit: alleen die klant |
| c | Spel met server voor spelers en scores | op de server | client-server | Server uit: niemand speelt nog en de scores zijn niet bereikbaar |
| d | Twee telefoons sturen rechtstreeks een foto | op beide telefoons | peer-to-peer | Eén telefoon uit: de ander kan niet meer sturen of ontvangen, maar er is geen derde die het stilzet. De zender merkt het doordat de bevestiging uitblijft: de time-out van L1.3 |
| e | Bestanden delen, elke deelnemer geeft stukken door | verdeeld over alle deelnemers | peer-to-peer | Eén deelnemer uit: de rest kan nog steeds stukken halen bij anderen, zolang er genoeg kopieën zijn |
| f | Bel-app met server die de twee laat vinden | de afspraak wie wie is bij de server, het gesprek zelf tussen de telefoons | gemengd | Server uit: nieuwe gesprekken starten niet, een lopend gesprek kan doorgaan. Eén telefoon uit: dat gesprek stopt |

Bij f: het vinden van elkaar is client-server (de server weet wie waar is), het gesprek zelf is peer-to-peer. Een leerling die "client-server" of "peer-to-peer" zegt en daarbij uitlegt welk deel, heeft het goed. Goed antwoord is niet één woord maar de uitleg.

Controle 5 (slide 15) is opdracht 1d: antwoord C, peer-to-peer. Veelgemaakte fout: "client-server, want de ene telefoon vraagt en de andere antwoordt". Dan is iedereen client én server, en dat is precies peer-to-peer.

## Opdracht 2

**a.** 0. Alle foto's staan alleen op de server; de clients hebben er geen.

**b.** Ja. Foto A en B staan ook op computer 4 (A) en computer 2 (B), want elke foto staat op twee computers; computer 1 was maar één van de twee. De computers 2, 3 en 4 hebben samen A, B, C en D.

**c.** Foto A staat op 1 en 4, foto B op 1 en 2, foto C op 2 en 3, foto D op 3 en 4. Dus 1 en 4 samen laten A verdwijnen, 1 en 2 laten B verdwijnen, 2 en 3 laten C verdwijnen, 3 en 4 laten D verdwijnen. Computer 1 en 3 samen mogen uit (A staat nog op 4, B op 2, C op 2 en D op 4), en 2 en 4 samen ook.

**d.** Schema 1: 4 foto's (A tot en met D, elk één keer). Schema 2: 8 (elke foto twee keer). Schema 2 kost dubbel zoveel opslag en je moet kopieën gelijk houden, en je wint dat er geen zwakke schakel is.

## Opdracht 3

**a.**

1. 2400 : 500 = 4,8, dus 5 servers.
2. 4 servers erbij kopen: 4 × 1200 = 4800 euro.
3. 4 servers × 3 uur × 0,40 euro = 4,80 euro.
4. Bijvoorbeeld: de gegevens van de klanten staan bij de aanbieder; als de aanbieder een storing heeft, is de kaartverkoop ook weg; je betaalt elk uur dat je huurt. Alle drie gelden.

**b.**

1. 365 × 24 = 8760 uur. 8760 × 0,40 = 3504 euro per jaar.
2. 1200 : 4 = 300 euro per jaar, alleen de aanschaf.
3. Bijvoorbeeld stroom, een ruimte, koeling, onderhoud, iemand die updates doet, en een vervangende server als hij stukgaat.
4. Huren is slim bij pieken en bij een kort of onzeker gebruik: je betaalt alleen als het druk is. Bij een constante belasting kan kopen goedkoper zijn, als je de bijkomende kosten meetelt. Een leerling die met "cloud is altijd goedkoper" antwoordt, ziet dit niet: laat hem 3504 en 300 naast elkaar leggen.

## Opdracht 4

Er is geen enkel goed ontwerp. Wat telt: de leerling kiest, noemt waar de gegevens staan, wie wat doet en wat uitvalt, en de redenering klopt.

Voorbeeld van een goed antwoord (havo):

- **a.** Op een server: dan zien alle telefoons dezelfde planning.
- **b.** Client-server. De telefoons (clients) tonen de planning en sturen wijzigingen. De server bewaart de planning en past wijzigingen toe.
- **c.** De server. Valt hij uit, dan ziet niemand de planning. Oplossing: de planning staat ook bij de aanbieder in de cloud, of er is een tweede server met een kopie.

**d.** Het probleem: er zijn twee kopieën met een verschillende deadline en geen van beide weet dat de ander veranderd is; welke is de goede? Twee regels met een nadeel:

- De laatste wijziging wint. Nadeel: Sams wijziging gaat verloren zonder dat iemand dat merkt; de klok van een telefoon kan ook verkeerd staan.
- Iemand beslist (bijvoorbeeld de projectleider) of beide kopieën worden getoond met de vraag welke klopt. Nadeel: er moet iemand beschikbaar zijn, en het kost tijd.

Een leerling die ziet dat dit "welke kopie is de goede" is, heeft het kernprobleem van gedeelde gegevens gevonden; benoem dat als mooi punt.

## Opdracht 5

1. App gebruiken (de aanbieder doet alles, jij gebruikt alleen): minste werk, minste controle.
2. Omgeving voor je eigen programma (de aanbieder doet het besturingssysteem, jij je programma).
3. Een lege server huren: jij doet alles, ook de updates. Meeste controle, meeste werk.

Bron: NIST SP 800-145 (2011), de drie service models (software, platform, infrastructure).

## Opdracht 6

**a.**

```
[]
['A']
[]
```

Eén computer uit laat nooit een foto verdwijnen, omdat elke foto op twee computers staat. Comp1 en comp4 samen halen beide kopieën van A weg. Comp2 en comp3 staan niet bij dezelfde foto: B staat op comp2 en comp5, C op comp3 en comp6.

**b.**

```python
namen = ["comp1", "comp2", "comp3", "comp4", "comp5", "comp6"]
tel = 0
for a in namen:
    for b in namen:
        if a < b and verloren(fotos, [a, b]) != []:
            print(a, b, verloren(fotos, [a, b]))
            tel = tel + 1
print(tel)
```

Uitvoer:

```
comp1 comp4 ['A']
comp1 comp6 ['D']
comp2 comp5 ['B']
comp3 comp6 ['C']
4
```

Vier van de vijftien paren. Dat zijn precies de paren die dezelfde foto delen.

**c.** `['A', 'B', 'C', 'D']`: als de server uitvalt, verdwijnt alles.
