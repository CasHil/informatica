# Antwoorden L1.5: Practicum: je eigen protocol ontwerpen

Alle getallen komen uit de referentieoplossing hieronder, met de vaste dobbelzaden 1 tot en met 20 van `kanaal.py`. Een andere maar goede oplossing mag een paar tienden afwijken, vooral bij het aantal rondes. Het gaat om de volgorde en de verhoudingen, niet om het tiende. Wat altijd moet kloppen: bij een goed protocol is "goed aangekomen" 20 van 20.

## Referentieoplossing

```python
def ontvanger(staat, aangekomen):
    bevestigingen = []
    for nummer, tekst in aangekomen:
        staat["binnen"][nummer] = tekst
        bevestigingen.append(nummer)
    return bevestigingen


def zender(staat, ronde, bevestigd):
    if ronde == 1:
        staat["open"] = list(range(len(staat["stukken"])))
        staat["laatst"] = {}
    for nummer in bevestigd:
        if nummer in staat["open"]:
            staat["open"].remove(nummer)
    if not staat["open"]:
        staat["klaar"] = True
    uit = []
    for nummer in staat["open"]:
        if nummer in staat["laatst"]:
            gewacht = ronde - staat["laatst"][nummer]
            if gewacht < staat.get("timeout", 1):
                continue
        if len(uit) == staat.get("venster", 99):
            break
        uit.append((nummer, staat["stukken"][nummer]))
        staat["laatst"][nummer] = ronde
    return uit
```

Zonder de twee instellingen is dit precies de zender uit opdracht 1 (het venster en de time-out staan er dan niet in, of ze doen niets: venster 99 en time-out 1).

## Opdracht 1

**a.** (T1) `staat["binnen"][nummer] = tekst` (regel 4): hetzelfde nummer overschrijft zichzelf. En regel 5 bevestigt ook het tweede pakketje.

**c.** (T2) Op "ver weg": 78,4 berichten, zie de tabel bij d. Veelgemaakt: "druk" noemen, omdat dat kanaal het drukst klinkt. Op "ver weg" doet alles er een ronde langer over, dus de zender stuurt vaker opnieuw.

**d.** (T1) Controle 4 is de rij wisselvallig.

| Kanaal | goed aangekomen | rondes | verstuurd |
| --- | --- | --- | --- |
| rustig | 20 van 20 | 2,0 | 24,0 |
| wisselvallig | 20 van 20 | 6,5 | 43,8 |
| druk | 20 van 20 | 6,6 | 51,0 |
| ver weg | 20 van 20 | 7,2 | 78,4 |

Rustig: ronde 1 stuurt twaalf pakketjes en twaalf bevestigingen (24 berichten); in ronde 2 komen de bevestigingen aan en wordt de zender klaar. Dat is ook waarom "rondes" 2,0 is en niet 1,0: de zender weet pas een ronde later dat alles binnen is.

Veelgemaakte fouten:

- Geen `return` in de ontvanger of zender: `TypeError: 'NoneType' object is not iterable` (zelfde tekst in alle versies vanaf Python 3.8).
- `staat["open"]` niet in ronde 1 aangemaakt: `KeyError: 'open'`.
- Alleen de nieuwe pakketjes bevestigen: zie opdracht 3a.

## Opdracht 2

**a.** (T1) 51,0 berichten.

**b.** (T2) Bij venster 4: 33,6 berichten, 6,6 rondes, 20 van 20.

**c.** (T2)

| venster | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| rondes | 19,8 | 10,8 | 8,1 | 6,6 | 6,6 | 6,6 | 6,6 | 6,6 |
| verstuurd | 33,9 | 33,3 | 33,0 | 33,6 | 37,1 | 40,5 | 43,0 | 45,3 |

**d.** (I) Goed antwoord: venster 4. Tot en met 4 wordt het sneller als het venster groter is (19,8 naar 6,6 rondes), en het kost bijna niets extra (rond de 33 berichten). Vanaf 5 is het niet sneller maar duurder: de pakketjes boven de vier vallen toch weg in het kanaal. Ook goed: venster 3 met de beredenering dat het zuinigst is (33,0) maar trager (8,1 rondes); wie rondes zwaar telt, kiest 4. Niet goed: "venster 8, want dat is het snelst" zonder te zien dat 4 even snel is.

Waarom precies 4: het kanaal laat er vier door. Een zender die dat weet, hoeft het niet te testen; echte zenders weten het niet en zoeken het zelf, door op te voeren tot er iets wegvalt en dan af te remmen (dat deed L1.4 met Sam en Noor).

Mijlpaal M2: 20 van 20 en minder dan 40 berichten: venster 1 tot en met 5 voldoet (alle onder 40), maar met venster 1 tot en met 3 duurt het langer; mik op 4 of 5.

## Opdracht 3

**a.** (T2) De ontvanger bevestigt alleen pakketjes die hij nog niet had. Raakt een bevestiging kwijt, dan stuurt de zender het pakketje opnieuw, maar de ontvanger zwijgt omdat hij het al heeft. De zender krijgt nooit een bevestiging, wordt nooit klaar en haalt 60 rondes.

**b.** (T2) Op "rustig" raakt niets kwijt, dus de eerste bevestiging komt altijd aan. Op "druk" lukt het soms (1 van 20) als er toevallig niets misgaat.

**c.** (T2) Bij rondes 3,0 op alle kanalen zie je dat: elke run eindigt in dezelfde ronde, ook als het bericht nog niet compleet is.

**d.** (T2) De zender zegt te vroeg klaar (hier in ronde 3, ook als er nog iets open staat). Wie "klaar" zet zonder te kijken of er iets open staat, slaagt alleen als er geen verlies is of het toevallig meezit.

**e.** (T2) In de zender haalt `remove` een nummer weg dat al weg is: een bevestiging komt twee keer. Oplossing: `if nummer in staat["open"]:` voor `remove` (regel 5 van de zender in opdracht 1).

**f.** (T2) Dat gebeurt op "ver weg" omdat de bevestiging er twee rondes over doet: de zender stuurt het pakketje in de tussentijd opnieuw, en beide bevestigingen komen later aan. De tweede bevestiging vindt het nummer niet meer in `open`.

## Opdracht 4

Een pakketje dat in ronde r wordt gestuurd, komt in ronde r + 1 aan. De ontvanger bevestigt in dezelfde ronde, en de bevestiging doet er weer een ronde over en komt aan het begin van ronde r + 3 binnen. Dus: wacht minstens drie rondes.

**a.** (T1) 78,4 berichten (zonder time-out, zonder venster).

**c.** (T2)

| timeout | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| rondes | 7,2 | 9,2 | 11,2 | 13,6 | 16,0 |
| verstuurd | 78,4 | 55,5 | 33,5 | 33,5 | 33,5 |

**d.** (I) Time-out 3: dan is de bevestiging van het eerste pakketje net aangekomen voor de zender opnieuw stuurt. Is de time-out korter (1 of 2), dan stuurt de zender opnieuw terwijl de bevestiging nog onderweg is: de berichten verdubbelen of verdrievoudigen (78,4 en 55,5). Is hij langer (4 of 5), dan is er niets te winnen aan berichten (33,5) maar het duurt langer (13,6 en 16,0 rondes). Dus de beste time-out is de reistijd van pakketje plus bevestiging: 3 rondes. Fout antwoord: "hoe langer hoe zuiniger" zonder naar de rondes te kijken.

**e.**

| timeout | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| rondes | 6,5 | 10,9 | 15,3 | 19,8 | 24,2 |
| verstuurd | 43,8 | 43,8 | 43,8 | 43,8 | 43,8 |

Op "wisselvallig" komen bevestigingen na één ronde terug, dus time-out 1 is het beste. Elke grotere time-out maakt het alleen trager (zelfde 43,8 berichten). De beste time-out hangt dus af van het kanaal: je moet de reistijd kennen of meten. Dat is wat echte protocollen doen: ze meten hoe lang bevestigingen er over doen.

Mijlpaal M3: voldoet aan time-out 3, 4 en 5 (alle onder 40).

## Opdracht 5

**a.** (T2) `test_alles(zender, ontvanger, timeout=3, venster=4)`:

| Kanaal | goed aangekomen | rondes | verstuurd |
| --- | --- | --- | --- |
| rustig | 20 van 20 | 4,0 | 24,0 |
| wisselvallig | 20 van 20 | 17,4 | 44,6 |
| druk | 20 van 20 | 10,4 | 34,0 |
| ver weg | 20 van 20 | 12,9 | 32,8 |

**b.** (T2) Op "wisselvallig" pakt het slecht uit: 17,4 rondes tegen 6,5 zonder instelling, omdat daar de bevestiging maar één ronde onderweg is en time-out 3 dus twee rondes te lang wacht. Op "druk" is de time-out 3 ook te lang (10,4 rondes tegen 6,6 met venster 4). Een goede leerling ziet dat één vaste instelling niet voor alle kanalen kan; echte protocollen meten en passen aan.

**c.** (I) Open antwoord. Controleer: het kanaal staat in de vorm (verlies, capaciteit, vertraging), de leerling noemt wat er zonder instelling gebeurt en welke instelling hij koos met welke getallen. Voorbeeld: `(0.5, 3, 1)`: zonder instelling 20 van 20 met 30,2 rondes en 216,2 berichten; met `timeout=1, venster=3` 20 van 20 met 30,2 rondes en 110,8 berichten. Met `timeout=3, venster=3` zijn het maar 74,2 berichten, maar dan lukt het 18 van de 20 keer: te krap kost betrouwbaarheid.

## Exit-ticket

1. (T2) Doel 3. Er kan bevestigen ontbreken (de ontvanger meldt niets terug), opnieuw sturen ontbreken (de zender stuurt alleen één keer), of de ontvanger bevestigt niet alles. Ook goed: de zender zegt te vroeg klaar. Fout: "het kanaal is slecht" (dat is de situatie, niet de oorzaak) of "Python". Veelgemaakte antwoorden: "het kanaal is slecht", "Python", "sneller sturen".
2. (I) Doel 2. S. Kijk eerst hoe vaak het bericht aankomt: S 20 van 20, R maar 14. Daarna pas naar de kosten. Veelgemaakte antwoorden: R "want 38 berichten is zuiniger", of S "want meer berichten is veiliger".
3. Open vraag, geen label. Noteer wat leerlingen zeggen.
