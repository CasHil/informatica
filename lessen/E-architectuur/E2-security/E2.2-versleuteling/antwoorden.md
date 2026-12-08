# Antwoorden E2.2: Versleuteling

## Opdracht 0

**a.** (T1) Eigen woord. Controle: elke letter staat 3 plekken verder (A wordt D, X wordt A, Y wordt B, Z wordt C). Veelgemaakte fout: na Z niet doorlopen naar A.

**b.** (T2) Sleutel 7. Er staat: WE ETEN PIZZA BIJ SAM.

| Versleuteld | DL | LALU | WPGGH | IPQ | ZHT |
| --- | --- | --- | --- | --- | --- |
| Sleutel 7 terug | WE | ETEN | PIZZA | BIJ | SAM |

**c.** (I) Goede aanpakken: alle sleutels een voor een proberen tot er Nederlands staat (maximaal 25 pogingen); of de letter L, die drie keer voorkomt, voor de E aanzien (E is in het Nederlands de meest voorkomende letter) en E naar L tellen: 7 plekken. Beide zijn goed. Dit is de ontdekking: het geheim is de sleutel, en bij 25 sleutels is proberen genoeg.

## Opdracht 1

**a.** (T1) MORGEN. **b.** (T1) JHKHLP. **c.** (T1) KOM NAAR DE KANTINE.

Veelgemaakte fouten: vooruit schuiven bij ontsleutelen; bij Z of A over de rand een plek missen (Z + 3 is C).

## Opdracht 2

**a.** (T1) In het briefje komt de N het vaakst voor (12 keer). In het Nederlands is de E de meest voorkomende letter. Van E naar N zijn het 9 plekken.

**b.** (T1) Sleutel 9. Er staat: WE ZETTEN DE PRESENTATIE EEN DAG EERDER.

**c.** (I) Zonder spaties zie je niet meer waar de woorden eindigen. Korte woordjes als DE en EEN verraden de sleutel dan niet meer. Maar: er blijven 25 sleutels over, dus de computer kraakt het toch (alle sleutels proberen). Het is een klein beetje moeilijker voor een mens, niet voor een computer.

**d.** (T2) Eigen antwoord; het aantal pogingen is hoogstens 25.

## Opdracht 3

**a.** (T1)

| | Wat ziet de meeluisteraar? |
| --- | --- |
| de site gebruikt HTTP | alles in gewone tekst, ook het wachtwoord `zomer` |
| de site gebruikt HTTPS | onleesbare tekens; hij ziet wel dat je met een server praat, maar niet wat erin staat |

**b.** (I) Versleutelen en ontsleutelen gebeurt bij de browser en de server: toepassingslaag. De meeluisteraar zit in de logische laag, waar de pakketjes reizen. Accepteer ook "logische laag" voor het versleutelen als de leerling uitlegt dat het gebeurt voor de pakketjes het netwerk in gaan; de les gebruikt de toepassingslaag voor beide eindpunten.

**c.** (T2) Afluisteren (logische laag). Het beschermt de vertrouwelijkheid.

**d.** (I) De vertrouwelijkheid blijft in stand: de dief ziet alleen onleesbare tekens. De beschikbaarheid is wel geraakt: de eigenaar heeft zijn laptop kwijt (zonder reservekopie ook zijn bestanden, zie E2.3). Dit is bedreiging "diefstal of verlies", fysieke laag.

## Opdracht 4

**a.** (T1) A = 5^8 mod 23 = 390625 mod 23 = 16 (23 x 16983 = 390609, rest 16). B = 5^5 mod 23 = 3125 mod 23 = 20 (23 x 135 = 3105, rest 20). Met de tip: 5^2 = 25, rest 2; 5^4 = 2 · 2 = 4; 5^8 = 4 · 4 = 16. En 5^5 = 5^4 · 5 = 4 · 5 = 20.

**b.** (T2) Daan: 20^8 mod 23 = 6. Yara: 16^5 mod 23 = 6. Beide krijgen 6, hun gedeelde sleutel. Reden: 20^8 = (5^5)^8 = 5^40 en 16^5 = (5^8)^5 = 5^40. Stapsgewijs voor Daan: 20^2 = 400, rest 9; 9^2 = 81, rest 12; 12^2 = 144, rest 6.

**c.** (T2) De machten van 5 mod 23: 5, 2, 10, 4, 20, 8, 17, 16. A = 16 staat op de achtste plek: Daans geheim is 8. Acht pogingen. De sleutel is dan 20^8 mod 23 = 6, en de meeluisteraar heeft de sleutel.

**d.** (I) Bij p van meer dan 600 cijfers zijn er te veel mogelijkheden om allemaal te proberen: het duurt veel langer dan het heelal bestaat. Daarom is p groot: net als bij de Caesar-code is het aantal mogelijkheden het geheim.

## Opdracht 5

**a.** (T1) JHKHLP. **b.** (T1) `versleutel("JHKHLP", 23)` geeft GEHEIM (26 min 3 is 23).

**c.** (T2) Bijvoorbeeld:

```python
bericht = "FN INCCNW MN YANBNWCJCRN NNW MJP NNAMNA"
for sleutel in range(1, 26):
    print(sleutel, versleutel(bericht, 26 - sleutel))
```

Bij sleutel 9 staat WE ZETTEN DE PRESENTATIE EEN DAG EERDER. De leerling ziet 25 regels in een fractie van een seconde. Veelgemaakte fout: `versleutel(bericht, sleutel)` zonder 26 min (dan loopt hij de verkeerde kant op: sleutel 17 geeft de goede tekst).

**d.** (T1) Geen controle; check dat er geen echt wachtwoord in het programma staat.

## Opdracht 6

(T1) Vul de tabel in.

| Sleutellengte | Aantal sleutels | Tijd |
| --- | --- | --- |
| 8 bit | 256 | minder dan een nanoseconde |
| 32 bit | ongeveer 4,3 miljard | ongeveer 4 milliseconde (0,0043 seconde) |
| 56 bit | ongeveer 7,2 x 10^16 | ongeveer 72 000 seconden, dus 20 uur |
| 128 bit | ongeveer 3,4 x 10^38 | ongeveer 1,1 x 10^19 jaar |

(T2) Eén bit erbij: twee keer zoveel sleutels, dus twee keer zoveel tijd. De aanname van 10^12 per seconde is rekenhulp; echte snelheden verschillen per computer.

## Exit-ticket

1. (R, doel 1) Een computer probeert alle 25 sleutels in een fractie van een seconde. Veelgemaakte antwoorden: "de methode is bekend" (de methode mag bekend zijn, het gaat om het aantal sleutels) en "je kunt de letters tellen" (dat is een andere manier om te kraken, geen reden dat 25 te weinig is).
2. (T1, doel 2) De publieke sleutel (het open slot) stuurt Sam wel, de private sleutel nooit. Veelgemaakt: de twee verwisseld, of "de sleutel" zonder te zeggen welke.
3. (T2, doel 3) Onleesbare tekens en dat je met een server praat; de eigenschap is vertrouwelijkheid, de laag is de logische laag (waar de pakketjes reizen). Veelgemaakt: "je wachtwoord" of "de pagina" (dat is HTTP, niet HTTPS), of "toepassingslaag" omdat het versleutelen daar gebeurt.
4. Open, geen label; gebruik de antwoorden voor het begin van E2.3.

## Controle van de moment-antwoorden in het deck

| Moment | Slide | Goed |
| --- | --- | --- |
| 1 | 2 | C, vertrouwelijkheid |
| 2 | 8 | A, FEP |
| 3 | 11 | C, jij en een webshop |
| 4 | 14 | B, het open slot |
| 5 | 16 | D, dat je met een server praat |
| 6 | 17 | KOM NAAR (DE KANTINE) |
