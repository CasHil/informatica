# Antwoorden E2.2: Versleuteling: berichten geheimhouden

## Opdracht 0

**a.** (T1) Eigen woord. Controle: elke letter staat 3 plekken verder (A wordt D, X wordt A, Y wordt B, Z wordt C). Veelgemaakte fout: na Z niet doorlopen naar A.

**b.** (T2) Sleutel 7. Er staat: WE ETEN PIZZA BIJ SAM.

| Versleuteld | DL | LALU | WPGGH | IPQ | ZHT |
| --- | --- | --- | --- | --- | --- |
| Sleutel 7 terug | WE | ETEN | PIZZA | BIJ | SAM |

**c.** (I) Twee goede aanpakken: alle sleutels proberen tot er Nederlands staat (hoogstens 25 pogingen), of de L (drie keer) voor de E houden en van E naar L tellen: 7 plekken. Dit is de ontdekking: het geheim is de sleutel, en bij 25 sleutels is proberen genoeg.

## Opdracht 1

**a.** (T1) MORGEN. **b.** (T1) JHKHLP. **c.** (T1) KOM NAAR DE KANTINE.

Veelgemaakte fouten: vooruit schuiven bij ontsleutelen; bij Z of A over de rand een plek missen (Z + 3 is C).

## Opdracht 2

**a.** (T1) In het briefje komt de N het vaakst voor (12 keer). In het Nederlands is de E de meest voorkomende letter. Van E naar N zijn het 9 plekken.

**b.** (T1) Sleutel 9. Er staat: WE ZETTEN DE PRESENTATIE EEN DAG EERDER.

**c.** (I) Voor een mens een beetje: korte woordjes als DE en EEN verraden de sleutel niet meer. Voor een computer niet: er blijven 25 sleutels over, en die probeert hij allemaal.

**d.** (T2) Eigen antwoord; het aantal pogingen is hoogstens 25.

## Opdracht 3

**a.** (T1)

| | Wat ziet de meeluisteraar? |
| --- | --- |
| de site gebruikt HTTP | alles in gewone tekst, ook het wachtwoord `zomer` |
| de site gebruikt HTTPS | onleesbare tekens; hij ziet met welke server je praat, niet wat je stuurt |

**b.** (I) Versleutelen en ontsleutelen gebeurt bij de browser en de server: toepassingslaag. De meeluisteraar zit in de logische laag, waar de pakketjes reizen. Keur ook "logische laag" voor het versleutelen goed als de leerling uitlegt dat het gebeurt voordat de pakketjes het netwerk in gaan.

**c.** (T2) Afluisteren (logische laag). Het beschermt de vertrouwelijkheid.

**d.** (I) De vertrouwelijkheid blijft in stand: de dief ziet alleen onleesbare tekens. De beschikbaarheid is wel geraakt: de eigenaar heeft zijn laptop kwijt (zonder reservekopie ook zijn bestanden, zie E2.3). Dit is bedreiging "diefstal of verlies", fysieke laag.

**e.** (I) Het slotje zegt dat niemand onderweg meeleest. Het zegt niet dat de winkel eerlijk is of goed op je gegevens past.

## Opdracht 4

**a.** (T1) A = 5^8 mod 23 = 390625 mod 23 = 16 (23 x 16983 = 390609, rest 16). B = 5^5 mod 23 = 3125 mod 23 = 20 (23 x 135 = 3105, rest 20). Met de tip: 5^2 = 25, rest 2; 5^4 = 2 · 2 = 4; 5^8 = 4 · 4 = 16. En 5^5 = 5^4 · 5 = 4 · 5 = 20.

**b.** (T2) Daan: 20^8 mod 23 = 6. Yara: 16^5 mod 23 = 6. Beide krijgen 6, hun gedeelde sleutel. Reden: 20^8 = (5^5)^8 = 5^40 en 16^5 = (5^8)^5 = 5^40. Stapsgewijs voor Daan: 20^2 = 400, rest 9; 9^2 = 81, rest 12; 12^2 = 144, rest 6.

**c.** (T2) De machten van 5 mod 23: 5, 2, 10, 4, 20, 8, 17, 16. A = 16 staat op de achtste plek: Daans geheim is 8. Acht pogingen. De sleutel is dan 20^8 mod 23 = 6, en de meeluisteraar heeft de sleutel.

**d.** (I) Bij p van meer dan 600 cijfers zijn er te veel mogelijkheden om allemaal te proberen: het duurt veel langer dan het heelal bestaat. Daarom is p groot: het geheim blijft het gekozen getal, en door het grote aantal mogelijkheden kun je dat niet vinden door te proberen. Bij de Caesar-code kan dat wel, want er zijn maar 25 sleutels.

## Opdracht 5

**a.** (T1) JHKHLP.

**b.** (T2) In de nieuwe functie staat `ALFABET[(plek - sleutel) % 26]`: een min in plaats van een plus. `ontsleutel("JHKHLP", 3)` geeft GEHEIM. Veelgemaakte fout: de min vergeten, dan schuift de functie nog steeds vooruit.

**c.** (T2) Bijvoorbeeld:

```python
bericht = "FN INCCNW MN YANBNWCJCRN NNW MJP NNAMNA"
for sleutel in range(1, 26):
    print(sleutel, ontsleutel(bericht, sleutel))
```

Bij sleutel 9 staat WE ZETTEN DE PRESENTATIE EEN DAG EERDER. De leerling ziet 25 regels in een fractie van een seconde. Veelgemaakte fout: `versleutel(bericht, sleutel)` in plaats van `ontsleutel` (dan loopt hij de verkeerde kant op: sleutel 17 geeft de goede tekst).

## Opdracht 6

**a.** (T1)

| sleutellengte | aantal sleutels | tijd |
| --- | --- | --- |
| 8 bit | 256 | minder dan een nanoseconde |
| 32 bit | ongeveer 4,3 miljard | ongeveer 4 milliseconde (0,0043 seconde) |
| 56 bit | ongeveer 7,2 x 10^16 | ongeveer 72 000 seconden, dus 20 uur |
| 128 bit | ongeveer 3,4 x 10^38 | ongeveer 1,1 x 10^19 jaar |

**b.** (T2) Twee keer zoveel: één bit erbij verdubbelt het aantal sleutels. De 10^12 per seconde is een rekenvoorbeeld; echte snelheden verschillen per computer.

**c.** (I) Nee. Elke reeks verschuivingen levert een andere tekst op, ook elk ander woord of elke andere zin van dezelfde lengte. Je kunt niet zien welke de echte is. Het lastige: de reeks is net zo lang als het bericht, je mag hem maar één keer gebruiken en je moet hem eerst veilig bij de ander krijgen. Dat is het sleutelprobleem weer. In het Engels heet dit de one-time pad.

## Exit-ticket

1. (R, doel 1) Een computer probeert alle 25 sleutels in een fractie van een seconde. Veelgemaakte antwoorden: "de methode is bekend" (de methode mag bekend zijn, het gaat om het aantal sleutels) en "je kunt de letters tellen" (dat is een andere manier om te kraken, geen reden dat 25 te weinig is).
2. (T1, doel 2) De publieke sleutel (het open slot) stuurt Sam wel, de private sleutel nooit. Veelgemaakt: de twee verwisseld, of "de sleutel" zonder te zeggen welke.
3. (T2, doel 3) Onleesbare tekens, en met welke server je praat, niet wat je stuurt. Hij zit in de logische laag (waar de pakketjes reizen); beschermd is de vertrouwelijkheid. Veelgemaakt: "je wachtwoord" of "de pagina" (dat is HTTP, niet HTTPS), of "toepassingslaag" omdat het versleutelen daar gebeurt.
4. Eigen antwoord, zonder label. Gebruik de antwoorden voor het begin van E2.3.

## Controle van de moment-antwoorden in de dia's

| Moment | Slide | Goed |
| --- | --- | --- |
| 1 | 2 | C, vertrouwelijkheid |
| 2 | 8 | A, FEP |
| 3 | 11 | C, jij en een webshop |
| 4 | 14 | B, het open slot |
| 5 | 16 | D, met welke server je praat, niet wat je stuurt |
| 6 | 17 | KOM NAAR (DE KANTINE) |
