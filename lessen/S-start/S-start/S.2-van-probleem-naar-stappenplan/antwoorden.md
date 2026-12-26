# Antwoorden S.2: Van probleem naar stappenplan

Alle stappenplannen zijn nagerekend met een script dat de robot opdracht voor opdracht verplaatst.

## Opdracht 1

**a.** (T1) Drie stukken: omhoog lopen tot rij 4, draaien, naar rechts lopen tot kolom D.

**b.** (T1) Het kortste stappenplan heeft 7 opdrachten:

```text
vooruit
vooruit
vooruit
draai rechts
vooruit
vooruit
vooruit
```

De robot eindigt op D4 en kijkt naar rechts.

Ook goed, met 8 opdrachten: eerst `draai rechts`, drie keer `vooruit`, `draai links`, drie keer `vooruit`. De robot eindigt dan op D4 en kijkt omhoog. Een trap (om en om vooruit en draaien) kan ook, maar is langer.

**c.** (T1) Eigen antwoord. Let erop dat de leerling die de robot speelt niets zelf invult.

**d.** (T1) 7 opdrachten voor het kortste stappenplan; 8 is ook goed (eerst draaien, dan lopen).

**e.** (I) Het kortste stappenplan heeft 7 opdrachten; wie er 8 had, kan er dus één weglaten. Minder dan 7 kan niet: je moet zes keer `vooruit` en minstens één keer draaien.

Veelgemaakte fouten:

- "3 vooruit" of "vooruit x3" schrijven. Die opdracht kent de robot niet. In opdracht 4 komt er een manier bij om dit korter te schrijven.
- "ga naar rechts" in plaats van `draai rechts` en daarna `vooruit`. Draaien en lopen zijn twee opdrachten.
- `draai links` in plaats van `draai rechts`: de leerling kijkt vanuit zichzelf en niet vanuit de robot.
- Vier keer `vooruit` omdat de vlag op rij 4 staat. Van rij 1 naar rij 4 zijn drie stappen.

## Opdracht 2

**a.** (T1) A3, de robot kijkt omhoog. (C1, C2, draaien, B2, A2, draaien, A3.)

**b.** (T1) B4, de robot kijkt naar links. (A5, B5, C5, draaien naar omlaag, C4, draaien naar links, B4.)

**c.** (T2) Botsing bij regel 2. Na `draai rechts` kijkt de robot naar rechts, en E is de laatste kolom. Hij blijft op E1 staan, kijkt naar rechts en stopt.

Veelgemaakte fout bij b: de robot kijkt omlaag, en "rechts" is dan voor de lezer links. Wie B4 met "kijkt naar rechts" of D4 antwoordt, draait vanuit zichzelf. Laat het werkblad een kwartslag draaien.

## Opdracht 3

**a.** (T1) Op D3. De robot kijkt naar rechts en staat één vakje voor de vlag.

**b.** (T2) Eén keer `vooruit` aan het eind. Van kolom B naar kolom E zijn drie stappen, Noor schreef er twee.

```text
vooruit
vooruit
draai rechts
vooruit
vooruit
vooruit
```

**c.** (T2) Ja, de robot van Daan komt ook op E3.

**d.** (T2) Daan loopt eerst naar rechts en dan omhoog, en kijkt aan het eind omhoog in plaats van naar rechts. Zijn stappenplan heeft 7 opdrachten, dat van Noor 6: Daan moet twee keer draaien. Er is dus meer dan één goed stappenplan, maar niet elk goed stappenplan is even kort.

## Opdracht 4

**a.** (T1)

1. ```text
   herhaal 3 keer:
       vooruit
       draai rechts
       vooruit
       draai links
   ```
2. Op D4, de robot kijkt omhoog.
3. Een trap met drie treden.

**b.** (T1)

1. 4 × 4 = 16 opdrachten.
2. Een vierkant met zijden van 3 vakjes (van E1 naar E4, B4, B1 en terug naar E1).
3. Op E1, de robot kijkt omhoog, precies zoals hij begon.

**c.** (T2) Bijvoorbeeld:

```text
herhaal 2 keer:
    vooruit
    vooruit
    vooruit
    vooruit
    draai rechts
    draai rechts
```

Twee keer `draai links` in plaats van twee keer `draai rechts` is even goed. Veelgemaakte fout: maar één keer draaien. Dan loopt de robot na de draai opzij in plaats van terug.

## Opdracht 5

**a.** (T2)

```text
herhaal 2 keer:
    vooruit
    vooruit
    vooruit
    draai rechts
    vooruit
    draai rechts
```

De robot loopt A1, A4, B4, B1, A1 en kijkt aan het eind weer omhoog. `herhaal 4 keer` kan hier niet, want de zijden zijn niet even lang: het stuk dat zich herhaalt is een lange zijde plus een korte zijde.

**b.** (I) De kijkrichting: de robot draait vier keer een kwartslag naar rechts. Dat is samen een hele draai, dus hij kijkt weer zoals aan het begin. De plek: hij loopt n vakjes in elk van de vier richtingen. De n vakjes omhoog en de n vakjes omlaag heffen elkaar op, en de n vakjes naar rechts en naar links ook.

**c.** (I) Ja. Drie keer `draai rechts` komt op hetzelfde neer als één keer `draai links`. De stappenplannen worden langer, maar alles blijft mogelijk. Eén van de twee draaiopdrachten is dus genoeg.

**d.** (I) `vooruit`: zonder die opdracht komt de robot nooit van zijn vakje af. Ook minstens één draaiopdracht is nodig, anders kan hij alleen rechtdoor.

**e.** (I) m + k + 1 opdrachten: m keer `vooruit`, één keer `draai rechts` en k keer `vooruit`. Korter kan niet. Elke `vooruit` verplaatst de robot één vakje, en de vlag ligt m + k vakjes weg, dus er zijn minstens m + k keer `vooruit` nodig. En omdat de robot zowel omhoog als naar rechts moet, moet hij minstens één keer draaien. Controle met opdracht 1: k = 3 en m = 3 geeft 7.

## Opdracht 6

**a.** (T2) Op B2, hij kijkt weer omhoog. Na elke ronde staat hij op C4, E3, D1 en B2.

**b.** (I) Bijvoorbeeld een stuk met alleen `vooruit`: vanaf A1 eindigt hij op A5. Goed is elk stuk waarbij hij verplaatst is en na één ronde dezelfde kant op kijkt.

**c.** (I) Als hij na één ronde een andere kant op kijkt. Bij een kwartslag wijzen de vier rondes vier kanten op en heffen ze elkaar op. Bij een halve slag heft ronde 2 ronde 1 op.

## Controlemomenten in de les

| Slide | Vraag | Antwoord |
| --- | --- | --- |
| 2 | Waarom kon een computer de puzzel van vorige les oplossen? | B, hij volgt vaste stappen |
| 8 | De robot staat op B2 en kijkt omhoog: vooruit, draai rechts, vooruit. Waar eindigt hij? | A, op C3 (hij kijkt naar rechts) |
| 9 | Komt de robot van Sam op de vlag? | Nee, hij eindigt op A3 en kijkt naar links |
| 10 | Welke regel moet Sam verbeteren? | B, regel 3: `draai rechts` in plaats van `draai links` |
| 11 | Hoeveel opdrachten heeft je stappenplan van A1 naar D4? | 7 (8 is ook een goed stappenplan) |
| 12 | Welke figuur loopt de robot? | Een vierkant met zijden van 2 vakjes; hij eindigt op B2 en kijkt omhoog |
| 14 | herhaal 3 keer: vooruit, draai links. Hoeveel opdrachten? | D, 6 |

## Exit-ticket

1. (T1) Doel 1. Op C2, de robot kijkt naar rechts. (A1, A2, draaien, B2, C2.) Veelgemaakte fouten: B2 (één `vooruit` gemist) of C1 (de eerste `vooruit` gemist), of "naar links" (links en rechts vanuit jezelf).
2. (T2) Doel 2. `vooruit, vooruit, draai rechts, vooruit`. Regel 2 en 3 wisselen van plek: de robot moet eerst naar rij 3 en dan pas draaien. De robot eindigt dan op B3. Veelgemaakte fouten: "ga naar rechts" schrijven (die opdracht kent de robot niet), of de draai vergeten.
3. (T2) Doel 3. Goed:

   ```text
   herhaal 2 keer:
       vooruit
       draai links
   ```

   Veelgemaakte fouten: `herhaal 4 keer` (het aantal regels in plaats van het aantal rondes), of de regels er niet onder laten inspringen.
