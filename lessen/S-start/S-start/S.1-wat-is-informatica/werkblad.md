# Werkblad S.1: Wat is informatica?

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

**De puzzel.** Een boer staat links van een rivier met een wolf, een geit en een kool. Alles moet naar de rechterkant.

- In de boot past naast de boer één ding.
- Alleen de boer kan varen.
- De wolf en de geit mogen nooit samen zijn zonder de boer.
- De geit en de kool mogen nooit samen zijn zonder de boer.

**Een toestand opschrijven.** B is de boer, W de wolf, G de geit, K de kool. De streep is de rivier. `WK | BG` betekent: de wolf en de kool staan links, de boer en de geit staan rechts. Staat er aan een kant niemand, dan schrijf je een streepje: `BWGK | -`.

## Opdracht 1: samen de kaart afmaken

Het begin van de kaart staat er al. Elke lijn is één overtocht. Maak de kaart af tot iedereen rechts staat.

Stel jezelf bij elke toestand drie vragen:

1. Waar is de boer?
2. Wat kan hij meenemen?
3. Is wat er dan ontstaat veilig? Teken alleen de veilige toestanden.

```
                                   K | BWG  ---  ..........
                                 /
BWGK | -  ---  WK | BG  ---  BWK | G
                                 \
                                   W | BGK  ---  ..........
```

Tip: een toestand die al op je kaart staat, teken je niet nog een keer. Trek er een lijn naartoe.

Aantal toestanden op mijn kaart: ........

## Opdracht 2: de kaart lezen (havo en vwo)

Gebruik je kaart uit opdracht 1.

**a.** Hoeveel overtochten heeft de kortste oplossing?

**b.** Hoeveel verschillende kortste oplossingen zijn er? Schrijf er één op door bij elke overtocht te noteren wat de boer meeneemt. Schrijf een streepje als hij alleen vaart.

**c.** Sam zegt: "Ik breng eerst de wolf naar de overkant." Welke toestand ontstaat er dan? Leg met je kaart uit waarom dat geen goed begin is.

**d.** (vwo) Kan het ook in precies 8 overtochten? En in precies 9? Leg uit.

## Opdracht 3: een nieuwe puzzel (havo en vwo)

Vier bladeren liggen op een rij in het water. Links zitten twee groene kikkers (G), rechts zit één bruine kikker (B). Eén blad is leeg (`_`).

Begin: `GG_B`  Doel: `B_GG`

De regels:

- Een groene kikker gaat alleen naar rechts, de bruine alleen naar links.
- Een kikker stapt naar het lege blad vlak naast hem, of springt over precies één andere kikker naar het lege blad.
- Er zit nooit meer dan één kikker op een blad.

Een toestand schrijf je op als vier tekens, zoals `GG_B`.

**a.** Vanuit `GG_B` zijn drie zetten mogelijk. Schrijf de drie toestanden op die dan ontstaan.

**b.** Teken de kaart van alle toestanden. Een zet teken je als een pijl, want een kikker kan niet terug.

*Havo:* de vorm van de kaart staat hieronder. Vul op elke stippellijn de toestand in.

```
           .......  (hier zit alles vast)
         /    ^
        /     |
GG_B  --->  G_GB  --->  .......  --->  GB_G  --->  .......  --->  B_GG
        \                                ^                          ^
         \                               |                          |
          ->  GGB_  --->  .......  ------+                          |
                             \                                      |
                              ->  .......  --->  .......  ----------+
```

*Vwo:* teken de kaart zelf op de achterkant van dit blad.

**c.** Hoeveel zetten heeft een oplossing? Hoeveel verschillende oplossingen zijn er?

**d.** In één toestand kan geen enkele kikker meer bewegen, terwijl het doel niet bereikt is. Welke toestand is dat?

## Opdracht 4: redeneren (vwo, huiswerk)

Terug naar de wolf, de geit en de kool.

**a.** Elk van de vier (boer, wolf, geit, kool) staat links of rechts. Hoeveel verschillende verdelingen zijn er in totaal? Hoeveel daarvan zijn niet veilig? Schrijf ze op. Hoeveel verdelingen zouden er zijn als de boer ook nog een kip bij zich had?

**b.** Leg uit waarom elke oplossing een oneven aantal overtochten heeft.

**c.** In de les zeiden we: "Korter dan 7 kan niet, dat zie je op de kaart." Wat moet er waar zijn aan de kaart om dat te mogen zeggen?

**d.** Een computer maakt de kaart met deze stappen: schrijf de begintoestand op; probeer bij een toestand elke overtocht; teken alleen de veilige toestanden; herhaal bij elke nieuwe toestand. Leg uit waarom de computer altijd een keer klaar is, hoe de puzzel er ook uitziet.

## Opdracht 5: extra

Nu zitten er twee groene kikkers links en twee bruine rechts, met één leeg blad in het midden: `GG_BB`. Het doel is `BB_GG`. De regels zijn dezelfde als in opdracht 3.

**a.** Vind een oplossing. Schrijf alle toestanden onder elkaar.

**b.** Hoeveel zetten heeft je oplossing? Kan het korter?
