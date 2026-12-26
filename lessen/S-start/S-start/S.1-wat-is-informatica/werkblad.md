# Werkblad S.1: Wat is informatica?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je lost een puzzel op en tekent alle mogelijkheden, zodat je het beste antwoord zeker weet.

> **De puzzel.** Een boer staat links van een rivier met een wolf, een geit en een kool. Alles moet naar de rechterkant.
>
> - In de boot past naast de boer één ding.
> - Alleen de boer kan varen.
> - De wolf en de geit mogen nooit samen zijn zonder de boer.
> - De geit en de kool mogen nooit samen zijn zonder de boer.

> **Een toestand opschrijven.** B is de boer, W de wolf, G de geit, K de kool. De streep is de rivier. `WK | BG` betekent: de wolf en de kool staan links, de boer en de geit staan rechts. Staat er aan een kant niemand, dan schrijf je een streepje: `BWGK | -`.

## Opdracht 1: maak de kaart af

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

Schrijf op hoeveel toestanden je kaart heeft: ........

## Opdracht 2: lees de kaart

Gebruik je kaart uit opdracht 1.

**a.** Hoeveel overtochten heeft de kortste oplossing? ........

**b.** Hoeveel verschillende kortste oplossingen zijn er? ........

**c.** Schrijf één kortste oplossing op: noteer bij elke overtocht wat de boer meeneemt. Schrijf een streepje als hij alleen vaart.

Sam zegt: "Ik breng eerst de wolf naar de overkant."

**d.** Welke toestand ontstaat er dan? ........

**e.** Leg met je kaart uit waarom dat geen goed begin is.

**f.** (vwo, of als je klaar bent) Kan het ook in precies 8 overtochten? En in precies 9? Leg uit.

## Opdracht 3: los een nieuwe puzzel op

Vier bladeren liggen op een rij in het water. Links zitten twee groene kikkers (G), rechts zit één bruine kikker (B). Eén blad is leeg (`_`).

Begin: `GG_B`  Doel: `B_GG`

De regels:

- Een groene kikker gaat alleen naar rechts, de bruine alleen naar links.
- Een kikker stapt naar het lege blad vlak naast hem, of springt over precies één andere kikker naar het lege blad.
- Er zit nooit meer dan één kikker op een blad.
- Een zet is één stap of één sprong van één kikker.

Een toestand schrijf je op als vier tekens, zoals `GG_B`.

**a.** Vanuit `GG_B` zijn drie zetten mogelijk. Schrijf de drie toestanden op die dan ontstaan.

**b.** Teken de kaart van alle toestanden. Een zet teken je als een pijl, want een kikker kan niet terug.

*Vwo:* teken de kaart zelf op de achterkant van dit blad. Gebruik de kaart hieronder niet.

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

**c.** Hoeveel zetten heeft een oplossing? ........

**d.** Hoeveel verschillende oplossingen zijn er? ........

**e.** In één toestand kan geen enkele kikker meer bewegen, terwijl het doel niet bereikt is. Welke toestand is dat?

## Opdracht 4: redeneren over de kaart (vwo)

Terug naar de wolf, de geit en de kool.

Elk van de vier (boer, wolf, geit, kool) staat links of rechts. Een mogelijke indeling noem je een verdeling.

**a.** Hoeveel verschillende verdelingen zijn er in totaal?

**b.** Schrijf de verdelingen op die niet veilig zijn. Hoeveel zijn het er?

**c.** Hoeveel verdelingen zouden er zijn als de boer ook nog een kip bij zich had?

**d.** Leg uit waarom elke oplossing een oneven aantal overtochten heeft.

**e.** In de les zeiden we: "Korter dan 7 kan niet, dat zie je op de kaart." Wat moet er voor de kaart gelden om dat te mogen zeggen?

**f.** Een computer maakt de kaart met deze stappen: schrijf de begintoestand op; probeer bij een toestand elke overtocht; teken alleen de veilige toestanden; herhaal bij elke nieuwe toestand. Leg uit waarom de computer bij deze puzzel, en bij elke puzzel met eindig veel toestanden, ooit klaar is.

## Opdracht 5: een strengere regel (extra)

Nu mogen ook de wolf en de kool niet samen zijn zonder de boer.

**a.** Bestaat er nog een veilige eerste overtocht? Leg uit.

**b.** De boot krijgt naast de boer twee plaatsen. Schrijf de kortste oplossing op.

**c.** Een computer maakt de kaart bij a. Wanneer stopt hij, en wat weet hij dan?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Bij `K | BWG` is de boer rechts. Wat kan hij mee terugnemen?
- **Opdracht 1, hint 2.** Neemt hij de geit mee terug, dan krijg je `BGK | W`. Is dat veilig?
- **Opdracht 2, hint 1.** Tel de lijnen tussen het begin en het eind.
- **Opdracht 2, hint 2.** Zoek voor d en e de lijn vanaf `BWGK | -`. Welk dier hoort daarbij?
- **Opdracht 3, hint 1.** Probeer bij `GG_B` elke kikker. Kan hij stappen of springen?
- **Opdracht 3, hint 2.** De linker groene kikker springt over de andere. Dan krijg je `_GGB`.
- **Opdracht 4, hint 1.** Op hoeveel plekken kan de boer staan? En de wolf?
- **Opdracht 4, hint 2.** Kijk bij d aan welke kant de boer is na 1, 2 en 3 overtochten.
- **Opdracht 5, hint 1.** Laat de boer één ding meenemen. Wat blijft er samen achter?
- **Opdracht 5, hint 2.** Bij b: begin met twee dingen. Aan de overkant mag je er ook één mee terugnemen.
