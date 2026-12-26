# Antwoorden L3.1: Client-server, peer-to-peer en de cloud

## Opdracht 1

Alle antwoorden volgen de drie vragen van het bord.

| | Systeem | Waar staan de gegevens? | Vorm | Wat valt uit? |
| --- | --- | --- | --- | --- |
| a (T1) | De mail van school | op de mailserver van school | client-server | Server uit: niemand krijgt of verstuurt mail. Eén telefoon uit: alleen die gebruiker |
| b (T1) | Een webwinkel | op de server van de winkel (of in de cloud) | client-server | Server uit: niemand kan bestellen. Eén klant uit: alleen die klant |
| c (T1) | Spel met server voor spelers en scores | op de server | client-server | Server uit: niemand speelt nog en de scores zijn niet bereikbaar |
| d (T1) | Twee telefoons sturen rechtstreeks een foto | op beide telefoons | peer-to-peer | Eén telefoon uit: de ander kan niet meer sturen of ontvangen, maar er is geen derde die het stilzet. De zender merkt het doordat de bevestiging uitblijft: de time-out van L1.3 |
| e (T2) | Bestanden delen, elke deelnemer geeft stukken door | verdeeld over alle deelnemers | peer-to-peer | Eén deelnemer uit: de rest kan nog steeds stukken halen bij anderen, zolang er genoeg kopieën zijn |
| f (T2) | Bel-app met server die de twee laat vinden | de afspraak wie wie is bij de server, het gesprek zelf tussen de telefoons | gemengd | Server uit: nieuwe gesprekken starten niet, een lopend gesprek kan doorgaan. Eén telefoon uit: dat gesprek stopt |

**g.** (T2) Bij f: het vinden van elkaar is client-server (de server weet wie waar is), het gesprek zelf is peer-to-peer. Een leerling die "client-server" of "peer-to-peer" zegt en daarbij uitlegt welk deel, heeft het goed. Goed antwoord is niet één woord maar de uitleg.

Controle 5 (slide 15) is opdracht 1d: antwoord C, peer-to-peer. Veelgemaakte fout: "client-server, want de ene telefoon vraagt en de andere antwoordt". Dan is iedereen client én server, en dat is precies peer-to-peer.

## Opdracht 2

**a.** (T1) 0. Alle foto's staan alleen op de server; de clients hebben er geen.

**b.** (T1) Ja. Foto A en B staan ook op computer 4 (A) en computer 2 (B), want elke foto staat op twee computers; computer 1 was maar één van de twee. De computers 2, 3 en 4 hebben samen A, B, C en D.

**c.** (T2) Foto A staat op 1 en 4, foto B op 1 en 2, foto C op 2 en 3, foto D op 3 en 4. Dus 1 en 4 samen laten A verdwijnen, 1 en 2 laten B verdwijnen, 2 en 3 laten C verdwijnen, 3 en 4 laten D verdwijnen.

**d.** (T2) Computer 1 en 3 samen mogen uit (A staat nog op 4, B op 2, C op 2 en D op 4), en 2 en 4 samen ook.

**e.** (T1) Schema 1: 4 foto's (A tot en met D, elk één keer). Schema 2: 8 (elke foto twee keer).

**f.** (T2) Schema 2 kost dubbel zoveel opslag en je moet kopieën gelijk houden, en je wint dat er geen zwakke schakel is.

## Opdracht 3

**a.** (T2)

1. 2400 : 500 = 4,8, dus 5 servers.
2. 4 servers erbij kopen: 4 × 1200 = 4800 euro.
3. 4 servers × 3 uur × 0,40 euro = 4,80 euro.
4. Bijvoorbeeld: de gegevens van de klanten staan bij de aanbieder; als de aanbieder een storing heeft, is de kaartverkoop ook weg; je betaalt elk uur dat je huurt. Alle drie gelden.

**b.** (T2)

1. 365 × 24 = 8760 uur. 8760 × 0,40 = 3504 euro per jaar.
2. 1200 : 4 = 300 euro per jaar, alleen de aanschaf.
3. Bijvoorbeeld stroom, een ruimte, koeling, onderhoud, iemand die updates doet, en een vervangende server als hij stukgaat.
4. Huren is slim bij pieken en bij een kort of onzeker gebruik: je betaalt alleen als het druk is. Bij een constante belasting kan kopen goedkoper zijn, als je de bijkomende kosten meetelt. Een leerling die met "cloud is altijd goedkoper" antwoordt, ziet dit niet: laat hem 3504 en 300 naast elkaar leggen.

## Opdracht 4

Er is geen enkel goed ontwerp. Wat telt: de leerling kiest, noemt waar de gegevens staan, wie wat doet en wat uitvalt, en de redenering klopt.

Voorbeeld van een goed antwoord (havo):

- **a.** (T2) Op een server: dan zien alle telefoons dezelfde planning.
- **b.** (T2) Client-server. De telefoons (clients) tonen de planning en sturen wijzigingen. De server bewaart de planning en past wijzigingen toe.
- **c.** (I) De server. Valt hij uit, dan ziet niemand de planning. Oplossing: de planning staat ook bij de aanbieder in de cloud, of er is een tweede server met een kopie.

**d.** (I) Vraag 1, het probleem: er zijn twee kopieën met een verschillende deadline en geen van beide weet dat de ander veranderd is. Welke is de goede?

Vraag 2 en 3, twee regels met elk een nadeel:

- De laatste wijziging wint. Nadeel: Sams wijziging gaat verloren zonder dat iemand dat merkt; de klok van een telefoon kan ook verkeerd staan.
- Iemand beslist (bijvoorbeeld de projectleider) of beide kopieën worden getoond met de vraag welke klopt. Nadeel: er moet iemand beschikbaar zijn, en het kost tijd.

Een leerling die ziet dat dit "welke kopie is de goede" is, heeft het kernprobleem van gedeelde gegevens gevonden; benoem dat als mooi punt.

## Opdracht 5

**a.**

1. (T2) App gebruiken (de aanbieder doet alles, jij gebruikt alleen): minste werk, minste controle.
2. (T2) Omgeving voor je eigen programma (de aanbieder doet het besturingssysteem, jij je programma).
3. (T2) Een lege server huren: jij doet alles, ook de updates. Meeste controle, meeste werk.

**b.** (T2) Meeste controle: een lege server huren. Minste werk: app gebruiken. Hoe meer de aanbieder voor je doet, hoe minder je zelf kunt bepalen.

Bron: NIST SP 800-145 (2011), de drie service models (software, platform, infrastructure).

## Opdracht 6

**a.** (T1)

```
[]
['A']
[]
```

Eén computer uit laat nooit een foto verdwijnen, omdat elke foto op twee computers staat. Comp1 en comp4 samen halen beide kopieën van A weg. Comp2 en comp3 staan niet bij dezelfde foto: B staat op comp2 en comp5, C op comp3 en comp6.

**b.** (T1) De uitvoer staat bij a.

**c.** (T2) Foto A staat dan op `comp1`, `comp2` en `comp4`. Zonder `comp1` en `comp4` staat A nog op `comp2`, dus de uitvoer is `[]`.

**d.** (T2)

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

**e.** (T1) Vier van de vijftien paren. Dat zijn precies de paren die dezelfde foto delen.

**f.** (T2) `['A', 'B', 'C', 'D']`: als de server uitvalt, verdwijnt alles.

**g.** (I) Met drie kopieën mogen er altijd twee computers uitvallen: er blijft van elke foto minstens één kopie over. Met twee kopieën kan dat niet bij elk paar. Zet je precies de twee computers met foto A uit, dan is A weg.

## Exit-ticket

1. (R, doel 3) Een voordeel is bijvoorbeeld extra servers bij drukte of geen eigen servers beheren; een nadeel is dat je gegevens bij een ander staan of dat je afhankelijk bent van de aanbieder. Veelgemaakte fouten: "de cloud is gratis", "de cloud is een netwerk zonder servers" of een nadeel zonder reden ("het is ver weg").
2. (T2, doel 2) Ja, de andere kopie staat nog op een andere computer. Pas als beide computers met dezelfde foto uitvallen, is de foto weg. Veelgemaakte fout: nee, want een foto die op die computer stond, is weg (de leerling vergeet de tweede kopie).
3. (T1, doel 1) Client-server: de gegevens (de mail) staan op de mailserver van school, de telefoon of laptop is client. Veelgemaakte fout: peer-to-peer, omdat mensen elkaar mailen (de leerling kijkt naar wie praat en niet naar waar de gegevens staan).
