# Werkblad L1.5: Practicum: je eigen protocol ontwerpen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je schrijft in Python regels waarmee een bericht heel aankomt, en je test ze.

Je docent deelt `kanaal.py` en `protocol.py` uit; zet ze in dezelfde map. In `protocol.py` staan `test` en `test_alles` al klaar. Daarin schrijf je twee functies: `zender` en `ontvanger`. `staat` is een dictionary waarin de zender en de ontvanger bijhouden wat ze weten. Het kanaal raakt onderweg pakketjes en bevestigingen kwijt. Een test draait twintig keer met ander geluk en laat drie getallen zien:

- **goed aangekomen**: in hoeveel van de twintig keer stond het hele bericht er aan het eind goed;
- **rondes**: gemiddeld hoeveel rondes het duurde (in een ronde stuurt de zender pakketjes en komt er van alles aan);
- **verstuurd**: gemiddeld hoeveel berichten (pakketjes en bevestigingen samen) over het kanaal gingen.

De vier kanalen:

| Kanaal | Wat er gebeurt |
| --- | --- |
| rustig | er raakt niets kwijt |
| wisselvallig | 3 van de 10 pakketjes en 3 van de 10 bevestigingen raken kwijt |
| druk | 2 van de 10 raken kwijt, en er komen hoogstens 4 pakketjes per ronde door |
| ver weg | 2 van de 10 raken kwijt, en pakketjes en bevestigingen doen er een ronde extra over |

> **Zo vergelijk je protocollen.** Eerst moet **goed aangekomen** 20 van 20 zijn. Daarna is lager beter bij **rondes** en **verstuurd**.

## Opdracht 1: bouw samen de zender en de ontvanger

De ontvanger:

```python
def ontvanger(staat, aangekomen):
    bevestigingen = []
    for nummer, tekst in aangekomen:
        staat["binnen"][nummer] = tekst
        bevestigingen.append(nummer)
    return bevestigingen
```

De zender:

```python
def zender(staat, ronde, bevestigd):
    if ronde == 1:
        staat["open"] = list(range(len(staat["stukken"])))
    for nummer in bevestigd:
        if nummer in staat["open"]:
            staat["open"].remove(nummer)
    if not staat["open"]:
        staat["klaar"] = True
    uit = []
    for nummer in staat["open"]:
        uit.append((nummer, staat["stukken"][nummer]))
    return uit
```

**a.** Typ de ontvanger over in `protocol.py`. Welke regel zorgt ervoor dat een pakketje dat voor de tweede keer komt, geen kwaad kan?

Regel: ........

**b.** Typ de zender over in `protocol.py`.

`lijst.remove(x)` haalt x uit de lijst. Staat x er niet in, dan stopt het programma met een fout.

**c.** Voorspel op welk kanaal de zender de meeste berichten verstuurt. ........

**d.** Draai `test_alles(zender, ontvanger)` en vul de tabel in. Klopt je voorspelling?

| Kanaal | goed aangekomen | rondes | verstuurd |
| --- | --- | --- | --- |
| rustig | | | |
| wisselvallig | | | |
| druk | | | |
| ver weg | | | |

Mijlpaal M1: wisselvallig is 20 van 20. Laat je docent dit aftekenen: ........

## Opdracht 2: maak je protocol zuiniger op een druk kanaal

Op "druk" laat het kanaal hoogstens vier pakketjes per ronde door. De rest valt weg.

**a.** Hoeveel berichten verstuurt jouw protocol gemiddeld op "druk"? ........

Het aantal pakketjes dat de zender per ronde stuurt, heet het **venster**.

**b.** Laat de zender hoogstens `venster` pakketjes per ronde sturen. Zet daarvoor in de lus over `staat["open"]`, vóór de regel met `append`:

`break` stopt de lus meteen.

```python
        if len(uit) == staat.get("venster", 99):
            break
```

Draai daarna `test(zender, ontvanger, "druk", venster=4)`. Wat staat er nu bij verstuurd? ........

**c.** Draai deze lus en vul de tabel in:

```python
for venster in range(1, 9):
    test(zender, ontvanger, "druk", venster=venster)
```

| venster | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| rondes | | | | | | | | |
| verstuurd | | | | | | | | |

**d.** Welk venster kies je? Leg het uit in twee zinnen, met de getallen uit de tabel.

........................................................................................

........................................................................................

Mijlpaal M2: druk is 20 van 20 met minder dan 40 berichten. Laat je docent dit aftekenen: ........

## Opdracht 3: lees uit de test wat er mis is

Drie leerlingen schreven een protocol dat niet goed werkt. Bij elk staat de uitkomst van `test_alles`. Kies steeds uit: de ontvanger bevestigt niet alles, de zender zegt te vroeg klaar, of een regel in de zender crasht.

Protocol 1:

```
rustig        goed aangekomen: 20 van 20   rondes: 2.0   verstuurd: 24.0
wisselvallig  goed aangekomen: 0 van 20
druk          goed aangekomen: 1 van 20   rondes: 5.0   verstuurd: 42.0
ver weg       goed aangekomen: 0 van 20
```

**a.** Wat is de fout in protocol 1? ........................................................................

**b.** Leg uit waarom het wel lukt op "rustig". ........................................................................

Protocol 2:

```
rustig        goed aangekomen: 20 van 20   rondes: 3.0   verstuurd: 24.0
wisselvallig  goed aangekomen: 14 van 20   rondes: 3.0   verstuurd: 38.1
druk          goed aangekomen: 0 van 20
ver weg       goed aangekomen: 11 van 20   rondes: 3.0   verstuurd: 55.7
```

**c.** Kijk naar het getal bij rondes. Wat valt je op? ........................................................................

**d.** Wat is de fout in protocol 2? ........................................................................

Protocol 3:

```
rustig        goed aangekomen: 20 van 20   rondes: 2.0   verstuurd: 24.0
wisselvallig  goed aangekomen: 20 van 20   rondes: 6.5   verstuurd: 43.8
druk          goed aangekomen: 20 van 20   rondes: 6.6   verstuurd: 51.0
ValueError: list.remove(x): x not in list
```

**e.** Wat is de fout in protocol 3? ........................................................................

**f.** Leg uit waarom dit alleen op "ver weg" gebeurt. ........................................................................

## Opdracht 4: bouw een time-out in (verdieping)

Op "ver weg" doet alles er een ronde langer over. Jouw zender stuurt elke ronde opnieuw wat nog open staat, ook als de bevestiging al onderweg is.

**a.** Hoeveel berichten verstuurt jouw protocol gemiddeld op "ver weg"? ........

**b.** Laat de zender per nummer onthouden in welke ronde hij het stuurde. Hij stuurt het pas opnieuw als er minstens `timeout` rondes voorbij zijn.

`continue` gaat meteen door naar het volgende nummer. De regels met `# nieuw` komen erbij:

```python
def zender(staat, ronde, bevestigd):
    if ronde == 1:
        staat["open"] = list(range(len(staat["stukken"])))
        staat["laatst"] = {}                                      # nieuw
    for nummer in bevestigd:
        if nummer in staat["open"]:
            staat["open"].remove(nummer)
    if not staat["open"]:
        staat["klaar"] = True
    uit = []
    for nummer in staat["open"]:
        if nummer in staat["laatst"]:                             # nieuw
            gewacht = ronde - staat["laatst"][nummer]             # nieuw
            if gewacht < staat.get("timeout", 1):                 # nieuw
                continue                                          # nieuw
        if len(uit) == staat.get("venster", 99):
            break
        uit.append((nummer, staat["stukken"][nummer]))
        staat["laatst"][nummer] = ronde                           # nieuw
    return uit
```

**c.** Draai `test(zender, ontvanger, "ver weg", timeout=t)` voor t van 1 tot en met 5.

| timeout | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| rondes | | | | | |
| verstuurd | | | | | |

**d.** Welke time-out is het beste? Leg uit waarom het precies deze is. Denk aan hoeveel rondes een pakketje en zijn bevestiging onderweg zijn.

........................................................................................

**e.** Draai dezelfde time-outs op "wisselvallig". Wat zegt de uitkomst over de beste time-out?

........................................................................................

Mijlpaal M3: ver weg is 20 van 20 met minder dan 40 berichten. Laat je docent dit aftekenen: ........

## Opdracht 5: test één instelling op alle kanalen (extra)

**a.** Draai `test_alles(zender, ontvanger, timeout=3, venster=4)` en vul de tabel in.

| Kanaal | goed aangekomen | rondes | verstuurd |
| --- | --- | --- | --- |
| rustig | | | |
| wisselvallig | | | |
| druk | | | |
| ver weg | | | |

**b.** Op welk kanaal pakt deze instelling slecht uit? Leg uit waarom.

........................................................................................

**c.** Bedenk een eigen kanaal. Zet bovenaan `protocol.py` (na de `import`) een regel zoals deze, met je eigen getallen voor verlies (tussen 0 en 1), capaciteit en vertraging:

```python
import kanaal
kanaal.KANALEN["mijn"] = (0.5, 3, 1)
```

Draai `test(zender, ontvanger, "mijn")`. Kies de getallen zo dat je protocol zonder instelling faalt of heel veel kost. Zoek dan een instelling waarmee het weer goed gaat. Schrijf je kanaal, je instelling en de getallen op.

........................................................................................

........................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Bij a: kijk in de ontvanger waar het woord wordt bewaard.
- **Opdracht 1, hint 2.** Bij c: kijk in de tabel met kanalen. Waar moet de zender vaker hetzelfde sturen?
- **Opdracht 2, hint 1.** Zet de `if` met `break` binnen de `for`, met evenveel inspringen als `uit.append`.
- **Opdracht 2, hint 2.** Bij d: kijk per venster naar twee dingen: hoe snel en hoe duur.
- **Opdracht 3, hint 1.** Vergelijk "rustig" met de andere kanalen. Wat gebeurt daar niet?
- **Opdracht 3, hint 2.** Bij c: leg de rondes van protocol 2 naast die van protocol 1.
- **Opdracht 3, hint 3.** Bij e: lees de foutmelding. In welke regel van de zender komt dat woord voor?
- **Opdracht 4, hint 1.** Kijk naar de regels met `# nieuw`. Wanneer slaat `continue` een nummer over?
- **Opdracht 4, hint 2.** Bij d: volg één pakketje dat in ronde 1 vertrekt. In welke ronde hoort de zender iets?
- **Opdracht 5, hint 1.** Vergelijk per kanaal met de tabel van opdracht 1d.
- **Opdracht 5, hint 2.** Bij c: begin met veel verlies en kijk wat er bij verstuurd gebeurt.
