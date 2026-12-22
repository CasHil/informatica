# Antwoorden S.1: Wat is informatica?

Alle antwoorden zijn nagerekend met een script dat elke toestand en elke zet afloopt.

## Opdracht 1

(T1) De hele kaart heeft **10 toestanden** en 10 lijnen:

```
                                   K | BWG  ---  BGK | W
                                 /                       \
BWGK | -  ---  WK | BG  ---  BWK | G                       G | BWK  ---  BG | WK  ---  - | BWGK
                                 \                       /
                                   W | BGK  ---  BWG | K
```

Wat de boer bij elke lijn meeneemt:

| Lijn | In de boot naast de boer |
| --- | --- |
| `BWGK \| -` en `WK \| BG` | geit |
| `WK \| BG` en `BWK \| G` | niets |
| `BWK \| G` en `K \| BWG` | wolf |
| `BWK \| G` en `W \| BGK` | kool |
| `K \| BWG` en `BGK \| W` | geit (terug) |
| `W \| BGK` en `BWG \| K` | geit (terug) |
| `BGK \| W` en `G \| BWK` | kool |
| `BWG \| K` en `G \| BWK` | wolf |
| `G \| BWK` en `BG \| WK` | niets |
| `BG \| WK` en `- \| BWGK` | geit |

Veelgemaakte fouten:

- Een tak vergeten (8 of 9 toestanden). Meestal de onderste, omdat de leerling stopt zodra er één oplossing is.
- Een onveilige toestand tekenen, vaak `BK | WG` of `BW | GK`. De leerling kijkt dan alleen naar de kant waar de boer aankomt.
- De geit niet mee terug durven nemen. Zonder die overtocht loopt de kaart dood bij `K | BWG` en `W | BGK`.
- Dezelfde toestand twee keer tekenen (meer dan 10 toestanden), meestal `G | BWK`.

## Opdracht 2

**a.** (T1) 7 overtochten.

**b.** (T1) Twee.

**c.** (T1) Wat de boer meeneemt, een van deze twee:

- geit, -, wolf, geit, kool, -, geit
- geit, -, kool, geit, wolf, -, geit

De oplossingen verschillen alleen in de volgorde van de wolf en de kool.

**d.** (T1) `GK | BW`.

**e.** (T2) De geit en de kool staan samen links zonder de boer, en de geit eet de kool op. Die toestand is niet veilig en staat daarom niet op de kaart. Vanuit het begin loopt er maar één lijn, en die hoort bij "de geit mee".

**f.** (I) In precies 8 overtochten kan het niet. Na elke overtocht is de boer aan de andere kant. Hij begint links en moet rechts eindigen, dus het aantal overtochten is oneven. In precies 9 kan het wel: vaar ergens één lijn heen en weer terug. Bijvoorbeeld: begin met geit heen, geit terug, en vaar daarna de oplossing van 7.

## Opdracht 3

**a.** (T2) `_GGB` (de linker groene springt over de andere groene), `G_GB` (de rechter groene stapt) en `GGB_` (de bruine stapt).

**b.** (T2) De kaart heeft 11 toestanden:

```
           _GGB   (hier zit alles vast)
         /    ^
        /     |
GG_B  --->  G_GB  --->  GBG_  --->  GB_G  --->  _BGG  --->  B_GG
        \                             ^                       ^
         \                            |                       |
          ->  GGB_  --->  G_BG  ------+                       |
                             \                                |
                              ->  _GBG  --->  BG_G  ----------+
```

Alle zetten op een rij:

| Vanuit | Kun je naar |
| --- | --- |
| `GG_B` | `_GGB`, `G_GB`, `GGB_` |
| `G_GB` | `_GGB`, `GBG_` |
| `GGB_` | `G_BG` |
| `GBG_` | `GB_G` |
| `G_BG` | `GB_G`, `_GBG` |
| `GB_G` | `_BGG` |
| `_GBG` | `BG_G` |
| `_BGG` | `B_GG` |
| `BG_G` | `B_GG` |
| `_GGB` | nergens |

Havo, de zes in te vullen toestanden: boven `_GGB`; op de middelste rij `GBG_` en `_BGG`; daaronder `G_BG`; op de onderste rij `_GBG` en `BG_G`.

**c.** (T2) Elke oplossing heeft 5 zetten.

**d.** (T2) Er zijn 3 oplossingen:

- `GG_B`, `G_GB`, `GBG_`, `GB_G`, `_BGG`, `B_GG`
- `GG_B`, `GGB_`, `G_BG`, `GB_G`, `_BGG`, `B_GG`
- `GG_B`, `GGB_`, `G_BG`, `_GBG`, `BG_G`, `B_GG`

**e.** (T2) `_GGB`. De groene kikkers kunnen niet verder naar rechts en de bruine kan niet over twee kikkers springen.

Veelgemaakte fouten: een kikker de verkeerde kant op laten gaan (dan komen er lijnen bij die niet bestaan), en de sprong van groen over groen vergeten (dan ontbreekt de pijl van `GG_B` naar `_GGB`).

## Opdracht 4

**a.** (T1) 2 × 2 × 2 × 2 = 16 verdelingen.

**b.** (T2) Zes zijn niet veilig:

`WGK | B`, `GK | BW`, `WG | BK`, `B | WGK`, `BW | GK`, `BK | WG`

Er blijven 10 veilige over, en die staan alle 10 op de kaart.

**c.** (T2) Met een kip erbij zijn er 2⁵ = 32 verdelingen. Elk ding erbij verdubbelt het aantal.

**d.** (I) Bij elke overtocht wisselt de boer van kant. Hij begint links. Na een even aantal overtochten staat hij weer links, na een oneven aantal rechts. Aan het eind staat hij rechts, dus het aantal is oneven.

**e.** (I) De kaart moet volledig zijn: elke veilige toestand die je kunt bereiken staat erop, met elke veilige overtocht als lijn. Dan is elke oplossing een route op de kaart. De kortste route heeft 7 lijnen, dus een kortere oplossing bestaat niet. Een kaart waarop een lijn ontbreekt, bewijst niets.

**f.** (I) Er zijn maar eindig veel toestanden (hier hoogstens 16). De computer behandelt elke toestand één keer, en bij elke toestand zijn er maar een paar overtochten om te proberen (hier hoogstens 4). Na hoogstens 16 × 4 = 64 pogingen komt er dus geen nieuwe toestand meer bij en is hij klaar. Bij een grotere puzzel kan het aantal heel groot worden, maar zolang het eindig is, is de computer ooit klaar. Bij een puzzel met oneindig veel toestanden hoeft dat niet.

## Opdracht 5

**a.** (T2) Er zijn precies twee oplossingen:

- `GG_BB`, `G_GBB`, `GBG_B`, `GBGB_`, `GB_BG`, `_BGBG`, `B_GBG`, `BBG_G`, `BB_GG`
- `GG_BB`, `GGB_B`, `G_BGB`, `_GBGB`, `BG_GB`, `BGBG_`, `BGB_G`, `B_BGG`, `BB_GG`

**b.** (T2) 8 zetten.

**c.** (T2) Korter kan niet: beide oplossingen hebben er 8, en andere oplossingen zijn er niet. De kaart heeft 23 toestanden, waarvan vier waarin alles vastzit (`_GGBB`, `GGBB_`, `B_GGB`, `GBB_G`).

## Controlemomenten in de les

| Slide | Vraag | Antwoord |
| --- | --- | --- |
| 8 | De boer is alleen teruggevaren (vanuit `WK \| BG`) | `BWK \| G` |
| 9 | Welke toestand is niet veilig? | C, `WG \| BK` |
| 11 | Bij `K \| BWG`: welke overtocht terug is niet veilig? | A, de boer alleen (er ontstaat `BK \| WG`) |
| 12 | Hoeveel toestanden heeft jouw kaart? | 10 |
| 13 | Kan het in minder dan 7 overtochten? | Nee |
| 14 | Moet de computer de puzzel snappen om de vier stappen te volgen? | Nee |

## Exit-ticket

1. (T1) `WG | BK`. Doel 1. Deze toestand is niet veilig: de wolf en de geit staan samen zonder de boer. Veelgemaakte fouten: `BK | WG` (links en rechts omgedraaid), of de toestand niet opschrijven maar alleen "niet veilig" zeggen.
2. (T1) Doel 2. De kortste oplossing is de route van begin naar eind met de minste lijnen. Bij deze puzzel zijn dat er 7. Veelgemaakte fouten: de eerste route noemen die je vindt, of "de route met de meeste toestanden".
3. (I) Doel 3. Een computer hoeft de puzzel niet te snappen. Hij probeert volgens vaste stappen bij elke toestand elke overtocht, tekent wat veilig is en gaat door tot er niets nieuws meer bij komt. Daarna leest hij de kortste route af.
