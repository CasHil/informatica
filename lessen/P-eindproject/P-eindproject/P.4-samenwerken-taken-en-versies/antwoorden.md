# Antwoorden P.4: Eindproject 4: taken, planning en versiebeheer

De uitvoer is gemaakt met Python 3.13 en git 2.43 in een proefmap. De id's in de geschiedenis (zeven tekens) zijn per computer anders.

## Deel A: de oefenmap

**Stap 2.** (T1) Verwacht 10 (3 + 5 + 2). Het klopt.

**Stap 3.** (T1) Uitvoer:

```
10
3.3333333333333335
```

Een goede boodschap zegt wat er nu werkt, bijvoorbeeld `Gemiddelde toegevoegd` of `Gemiddelde van een lijst punten werkt`. Niet goed: `update`, `nieuw`, `def2`.

**Stap 4.** (T1) Uitvoer na de verandering:

```
13
4.333333333333333
```

Het had 10 (en 3.3333333333333335) moeten zijn. Elk van de drie cijfers krijgt één punt erbij, dus het totaal is 3 hoger.

**Stap 5.**

a. (T1) Regel 4: `som = som + p` werd `som = som + p + 1`. In een geschiedenis met knoppen staat de oude regel rood (min) en de nieuwe groen (plus). In de terminal geeft `git show HEAD` of `git diff HEAD~1 HEAD` dit:

```
-        som = som + p
+        som = som + p + 1
```

b. (T1) Na het terugdraaien geeft het programma weer `10` en `3.3333333333333335`.

**Stap 6.** (T1) De geschiedenis, nieuwste bovenaan. Zo ziet `git log --oneline` er uit:

```
fb44e3b Revert "Bonuspunt per cijfer"
5dda40b Bonuspunt per cijfer
869930a Gemiddelde toegevoegd
9987a84 Totaal van een lijst punten werkt
```

| boodschap | werkt het programma bij deze versie? |
| --- | --- |
| Revert "Bonuspunt per cijfer" (de tekst verschilt per gereedschap) | ja |
| Bonuspunt per cijfer | nee |
| Gemiddelde toegevoegd | ja |
| Totaal van een lijst punten werkt | ja |

**Vragen.**

c. (R) Vier.

d. (R) Ja. Terugdraaien maakt een nieuwe versie die de wijziging ongedaan maakt; de oude versie blijft in de lijst staan.

e. (I) Een oude map terugzetten vervangt alles, ook wat daarna goed was, en je weet niet meer wat er verloren is. Een nieuwe commit maakt precies één wijziging ongedaan en laat zien dat je dat deed. Elk antwoord dat twee van deze drie dingen noemt (alleen die wijziging, de rest blijft, je ziet het in de geschiedenis) is goed.

### Extra: een oude versie bekijken (vwo)

(T2)

`git show <id van de eerste commit>:punten.py` toont het bestand van toen: 7 regels (de `def totaal`, de lus, `return som`, een lege regel en de `print`). Wie knoppen gebruikt, klikt in de geschiedenis de eerste commit aan en kijkt naar het bestand. Een leerling die ook ziet dat het bestand in zijn werkmap niet is veranderd, heeft het idee: kijken is niet hetzelfde als terugzetten.

## Afteken-punt 1: wat je controleert

Per leerling. Een groepsgenoot controleert eerst, jij doet steekproeven:

- Vier regels in de geschiedenis, waarvan één een terugdraaiing is.
- Drie boodschappen zeggen wat er nu werkt of wat er veranderde. `update`, `fix`, `test` en `def2` tellen niet.
- `punten.py` geeft `10` en `3.3333333333333335`.
- De leerling kan op een vraag antwoorden: "Waar zie je welke regel in commit 3 veranderde?"

Niet aftekenen als er maar drie versies staan (de terugdraaiing ontbreekt); de leerling doet stap 5 af. Bespreek een zwakke boodschap; opnieuw beginnen hoeft niet.

## Deel B: rollen en afspraken (T2)

Goede voorbeelden van afspraken (een afspraak is goed als je kunt zien of hij is gehouden):

1. "Een taak is klaar als het klaar-als van het bord waar is én de eigenaar het heeft vastgelegd met een boodschap."
2. "Als iemand een taak niet af heeft, zegt hij het in de stand-up (zie P.5) en dan kijken we wie kan helpen, voordat de les is afgelopen."
3. "Als we het oneens zijn over een keuze, kijken we eerst wat de gebruiker nodig heeft, daarna stemmen we, en bij gelijk aantal beslist de testleider."

4. "Voor we iets delen, kijkt de testleider naar de regels die veranderd zijn. Een opmerking zegt: op regel 12, ik zag dat Sam None% toont, kun je eerst op None controleren? We bespreken het niet langer dan een minuut." (Dit is mijlpaal 4: afspraken over elkaars werk bekijken.)

Niet goed: "we helpen elkaar" (geen controle mogelijk), "we doen ons best", "iedereen levert op tijd".

Een groep die al een afspraak heeft die niet past bij een groep van drie of vier (bijvoorbeeld "de planner beslist"): vraag "Wat als de planner er een les niet is?" Gedeelde afspraken die ook zonder die persoon werken, zijn beter.

## Deel C: het takenbord, een ingevuld voorbeeld (T2)

De aanwezigheidslijst voor Noor, ronde 1 en 2. Bij een groep van vier:

| Taak | Eis | Eigenaar | Klaar als | Ronde | Status |
| --- | --- | --- | --- | --- | --- |
| Proefspelers in de lijst | M1 | Yara | drie spelers met naam, aanwezig en trainingen | 1 | klaar |
| `percentage(speler)` | M1 | Lotte | 8 van 10 geeft 80 | 1 | bezig |
| `toon_percentages()` | M1 | Sam | elke regel toont naam en percentage | 1 | te doen |
| Test voor M1 | M1 | Daan | `assert percentage(...) == 80` slaagt | 1 | te doen |
| `registreer(spelers, naam, was_er)` | M2 | Daan | na registreren staat de aanwezigheid in de lijst | 2 | te doen |
| `voeg_toe(spelers, naam)` | M3 | Yara | een nieuwe speler staat in de lijst met 0 trainingen | 2 | te doen |

Waar je op let bij het aftekenen:

- Voor elke moet-eis staat een kaart met één eigenaar met naam, geen "iedereen" of "samen".
- Het klaar-als is te controleren zonder de eigenaar: het noemt een invoer en een uitkomst, of iets wat je kunt aanwijzen. "Het werkt" en "mooi" zijn niet goed.
- Elke taak past in één les werk voor één persoon. Zo niet: opknippen via de functiekaart.
- Is er een taak voor de test, of staat de test in het klaar-als? Beide is goed.
- Niemand heeft alle taken; niemand heeft er geen.
- Elk groepslid heeft een eigen onderdeel (in het voorbeeld: Yara de gegevens, Lotte de logica, Sam het scherm, Daan de test). Over alle rondes heen komt iedereen aan minstens twee eigen functies; dat is de basiseis uit P.1.

**Vraag bij afteken-punt 2:** "Waar zie ik dat de taak van Lotte klaar is?" Een goed antwoord: de kaart staat in Klaar en het klaar-als (8 van 10 geeft 80) is te controleren. Een zwak antwoord: "Ze zegt het".

## Deel D: planning, een voorbeeld (T2)

| Les | Ronde | Wat er klaar moet zijn | Eisen |
| --- | --- | --- | --- |
| P.5 | 1 | De dunste lijn werkt: proefspelers, percentage, het scherm | M1 |
| P.6 | 2 | De rest van de moet-eisen, met tests | M2, M3 |
| P.7 | | Demo en feedback | |
| P.8 | 3 | Feedback verwerkt, de zou-moeten-eisen | S1 |
| P.9 | 4 | Afmaken en opruimen, de kan-eis als er tijd is | C1 |
| P.10 | | Testen met echte gebruikers | |
| P.11 | | Presenteren en opleveren | |

Deel D begint in de les (5 minuten) en wordt thuis afgemaakt. Nakijken bij de planning: staan alle moet-eisen vóór P.7 (de demo)? Staat er in elke ronde niet meer dan een groep in één les kan? Een planning waarin alles in ronde 1 staat, is geen planning: vraag "Wat laat je vallen als ronde 1 niet af komt?" Het goede antwoord noemt de kan-eisen eerst.

## Deel E (vwo): welke taak moet eerst klaar zijn?

Voor het voorbeeldbord: `toon_percentages()` hangt af van `percentage(speler)` en van de proefspelers, de test hangt af van `percentage(speler)`.

a. (T1) `percentage(speler)` (twee pijlen van zich af, naar de test en naar het scherm).

b. (I) Sam en Daan kunnen hun taak niet afmaken, of alleen met een voorlopige versie. Ronde 1 loopt uit.

c. (I) Een voorlopige versie van `percentage` (die altijd 0 teruggeeft, zoals in D1.19) laat Sam en Daan eerder beginnen. Of: Lotte begint met de functie waar anderen op wachten. Beide zijn goed.

## Extra: kan terugdraaien iets kapotmaken?

(I) Ja. Commit 1 zet `percentage` in `logica.py`. Commit 2 roept die functie aan in `scherm.py`. Draai je alleen commit 1 terug, dan meldt git geen probleem, maar het scherm stopt met een `AttributeError`. Terugdraaien haalt één wijziging weg, ook als latere code die nodig heeft. Daarom voer je na het terugdraaien het programma weer uit.

## Exit-ticket

1. (T1) Doel 1. Een boodschap die zegt wat er nu werkt, bijvoorbeeld "Percentage per speler geeft 80 bij 8 van 10". Veelgemaakte foute antwoorden: `update`, `fix`, `klaar`, `def2`.
2. (T1) Doel 2. Terugdraaien. Ja, commit 7 blijft in de geschiedenis staan, en er komt een nieuwe commit bij die de wijziging ongedaan maakt. Een leerling die "weggooien" of "overtypen" zegt, heeft de geschiedenis niet als hulpmiddel gezien.
3. (T2) Doel 3. Een taakkaart met een taak, één eigenaar met naam, een klaar-als dat een ander kan controleren, en een ronde.

Veel gemaakte fouten bij vraag 3: "iedereen" als eigenaar; "het werkt" als klaar-als; een eis die twee lessen werk is.

## Logboek

Het logboek (drie zinnen per les, uit P.1) voedt onderdeel 8. Een logboekregel van deze les is goed als hij iets concreets noemt ("ik legde `percentage` vast en draaide het bonuspunt terug") en niet alleen "geoefend met git".

## Na de les

| Wat | Waar je het ziet | Wat je doet in P.5 |
| --- | --- | --- |
| Bord zonder klaar-als of met "iedereen" | Briefjes, vraag 3 | Eerst naar die groepen, tijdens de stand-up en het delen |
| Geen terugdraaiing in de geschiedenis | Afteken-punt 1 | De leerling doet stap 5 thuis opnieuw en laat het de volgende les zien |
| Boodschappen als `update` | Afteken-punt 1 | Eén voorbeeld voorlezen bij de stand-up |
| Een groep zonder takenbord | Afteken-punt 2 | Het bord eerst af, daarna pas bouwen |

## Materiaalcontrole

- `python3 punten.py` met de drie versies (stap 1 tot en met 4) is uitgevoerd; de uitvoer hierboven is die van die uitvoering.
- De opdrachten voor git (`init`, `add`, `commit`, `log`, `show`, `diff`, `revert --no-edit`) zijn in een proefmap uitgevoerd (git 2.43; zonder `--no-edit` opent `revert` een editor), met de uitvoer van `git log --oneline` hierboven.
- **Nakijken:** de knoppen en menu's van het gekozen programma (zie Materiaal in het lesplan) staan niet in deze antwoorden, omdat ze per versie verschillen.
