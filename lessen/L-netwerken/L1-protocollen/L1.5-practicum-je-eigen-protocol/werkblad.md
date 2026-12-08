# Werkblad L1.5: Practicum: je eigen protocol

Naam: ............................................  Klas: ..............

Je hebt `kanaal.py` en `protocol.py` in dezelfde map. In `protocol.py` schrijf je twee functies: `zender` en `ontvanger`. Het kanaal verliest onderweg pakketjes en bevestigingen. Een test draait twintig keer met ander geluk en laat drie getallen zien:

- **goed aangekomen**: in hoeveel van de twintig keer stond het hele bericht er aan het eind goed;
- **rondes**: gemiddeld hoeveel rondes het duurde;
- **verstuurd**: gemiddeld hoeveel berichten (pakketjes en bevestigingen samen) over het kanaal gingen.

De vier kanalen:

| Kanaal | Wat er gebeurt |
| --- | --- |
| rustig | er raakt niets kwijt |
| wisselvallig | 3 van de 10 pakketjes en 3 van de 10 bevestigingen raken kwijt |
| druk | 2 van de 10 raken kwijt, en er komen hoogstens 4 pakketjes per ronde door |
| ver weg | 2 van de 10 raken kwijt, en pakketjes en bevestigingen doen er een ronde extra over |

Je beoordeelt eerst op **goed aangekomen** (moet 20 van 20 zijn), dan op **rondes** en **verstuurd** (lager is beter).

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: samen bouwen

**a. (uitleggen)** Typ de ontvanger van slide 12. Welke regel zorgt ervoor dat een pakketje dat voor de tweede keer komt, geen kwaad kan?

Regel: ........

**b. (schrijven)** Typ de zender van slide 13.

**c. (traceren)** Draai `test_alles(zender, ontvanger)` en vul de tabel in.

| Kanaal | goed aangekomen | rondes | verstuurd |
| --- | --- | --- | --- |
| rustig | | | |
| wisselvallig | | | |
| druk | | | |
| ver weg | | | |

Mijlpaal M1: wisselvallig is 20 van 20. Laat het aftekenen: ........

## Opdracht 2: zuiniger op een druk kanaal

Op "druk" laat het kanaal hoogstens vier pakketjes per ronde door. De rest valt weg.

**a. (traceren)** Hoeveel berichten verstuurt jouw protocol gemiddeld op "druk"? ........

**b. (schrijven)** Laat de zender niet alles tegelijk sturen, maar hoogstens `venster` pakketjes per ronde. Dat aantal, hoeveel pakketjes de zender per ronde stuurt (zoals in L1.4), heet het **venster**. In de lus over `staat["open"]` komt voor het toevoegen:

```python
        if len(uit) == staat.get("venster", 99):
            break
```

Draai daarna `test(zender, ontvanger, "druk", venster=4)`. Wat staat er nu bij verstuurd? ........

**c. (schrijven)** Draai een lus over verschillende vensters en vul de tabel in:

```python
for venster in range(1, 9):
    test(zender, ontvanger, "druk", venster=venster)
```

| venster | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| rondes | | | | | | | | |
| verstuurd | | | | | | | | |

**d. (uitleggen)** Welk venster kies je? Leg uit met twee zinnen en de getallen uit de tabel.

........................................................................................

........................................................................................

Mijlpaal M2: druk is 20 van 20 met minder dan 40 berichten. Laat het aftekenen: ........

## Opdracht 3: fouten lezen

Drie leerlingen hebben een protocol geschreven dat niet goed werkt. Bij elk staat de uitkomst van `test_alles`. Wat is er waarschijnlijk mis? Kies uit: de ontvanger bevestigt niet alles, de zender zegt te vroeg klaar, of een regel in de zender crasht.

**a. (uitleggen)**

```
rustig        goed aangekomen: 20 van 20   rondes: 2.0   verstuurd: 24.0
wisselvallig  goed aangekomen: 0 van 20
druk          goed aangekomen: 1 van 20   rondes: 5.0   verstuurd: 42.0
ver weg       goed aangekomen: 0 van 20
```

Fout: ........................................................................

Waarom lukt het wel op "rustig"? ........................................................................

**b. (uitleggen)**

```
rustig        goed aangekomen: 20 van 20   rondes: 3.0   verstuurd: 24.0
wisselvallig  goed aangekomen: 14 van 20   rondes: 3.0   verstuurd: 38.1
druk          goed aangekomen: 0 van 20
ver weg       goed aangekomen: 11 van 20   rondes: 3.0   verstuurd: 55.7
```

Fout: ........................................................................

Let op het getal bij rondes. Wat valt je op? ........................................................................

**c. (uitleggen)**

```
rustig        goed aangekomen: 20 van 20   rondes: 2.0   verstuurd: 24.0
wisselvallig  goed aangekomen: 20 van 20   rondes: 6.5   verstuurd: 43.8
druk          goed aangekomen: 20 van 20   rondes: 6.6   verstuurd: 51.0
ValueError: list.remove(x): x not in list
```

Fout: ........................................................................

Waarom gebeurt dit alleen op "ver weg"? ........................................................................

## Opdracht 4: een time-out (verdieping)

Op "ver weg" is een pakketje een ronde onderweg en de bevestiging nog een ronde. Jouw zender stuurt nu elke ronde opnieuw wat nog open staat, ook als de bevestiging nog onderweg is.

**a. (traceren)** Hoeveel berichten verstuurt jouw protocol gemiddeld op "ver weg"? ........

**b. (schrijven)** Laat de zender per nummer onthouden in welke ronde hij het stuurde. Hij stuurt het pas opnieuw als er minstens `timeout` rondes voorbij zijn. Bouw dit in. Hulp:

```python
if ronde == 1:
    staat["laatst"] = {}
...
for nummer in staat["open"]:
    if nummer in staat["laatst"] and ronde - staat["laatst"][nummer] < staat.get("timeout", 1):
        continue
    ...
    staat["laatst"][nummer] = ronde
```

**c. (schrijven)** Draai `test(zender, ontvanger, "ver weg", timeout=t)` voor t van 1 tot en met 5.

| timeout | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| rondes | | | | | |
| verstuurd | | | | | |

**d. (uitleggen)** Welke time-out is het beste en waarom is dat precies deze? Denk aan hoeveel rondes een pakketje en zijn bevestiging onderweg zijn.

........................................................................................

**e.** Draai dezelfde time-outs op "wisselvallig". Wat verandert er, en wat zegt dat over de beste time-out?

........................................................................................

Mijlpaal M3: ver weg is 20 van 20 met minder dan 40 berichten. Laat het aftekenen: ........

## Opdracht 5: één instelling, eigen kanaal (extra)

**a. (traceren)** Draai `test_alles(zender, ontvanger, timeout=3, venster=4)`. Vul de tabel in. Is er een kanaal waar deze instelling slecht uitpakt? Welk, en waarom?

| Kanaal | goed aangekomen | rondes | verstuurd |
| --- | --- | --- | --- |
| rustig | | | |
| wisselvallig | | | |
| druk | | | |
| ver weg | | | |

**b. (schrijven)** Bedenk een eigen kanaal. Zet bovenaan `protocol.py` (na de `import`) een regel zoals deze, met je eigen getallen voor verlies (tussen 0 en 1), capaciteit en vertraging:

```python
import kanaal
kanaal.KANALEN["mijn"] = (0.5, 3, 1)
```

Draai `test(zender, ontvanger, "mijn")`. Maak een kanaal waarop jouw protocol zonder instelling faalt of heel veel kost, en pas de instellingen aan tot het weer goed gaat. Noteer je kanaal, je instelling en de getallen.

........................................................................................

........................................................................................
