# Antwoorden O2.4: Twee versies vergelijken

Alle toevalskansen zijn exact uitgerekend met de hypergeometrische verdeling (alle verdelingen van de geslaagden over A en B) en met `schudtest.py` gecontroleerd. De uitvoer van een leerling wijkt per run iets af: de schudtest met 1000 rondes heeft een spreiding van ongeveer 0,5 procentpunt rond de exacte waarde bij 2%, en ongeveer 1 procentpunt bij 10 tot 20%. Een uitvoer binnen 0,03 van het antwoord is goed als de conclusie hetzelfde is. Alle uitkomsten hieronder liggen ver van de grens van 5%.

## Opdracht 1

(T1) Eigen uitkomsten. Voor de klas verwacht je: ongeveer de helft van de tweetallen heeft B min A van +2 of meer of −2 of minder (48%), en ongeveer een kwart heeft +2 of meer (24%). Bij een kleine klas kan het afwijken; dat is het punt.

## Opdracht 2

(T1) | | per versie | A gelukt | B gelukt | B min A | toevalskans exact | uitvoer (verwacht) | conclusie |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2a | 30 | 18 | 26 | +8 | 1,95% | 0,01 tot 0,03 | Aangetoond: toeval geeft zo'n verschil in ongeveer 2% van de rondes. B scoort hoger. |
| 2b | 30 | 18 | 22 | +4 | 20,6% | 0,18 tot 0,24 | Niet aangetoond: toeval geeft zo'n verschil in ongeveer 21% van de rondes. B kan beter zijn, maar de test laat het niet zien. |
| 2c | 60 | 36 | 44 | +8 | 8,7% | 0,07 tot 0,11 | Niet aangetoond: toeval geeft zo'n verschil in ongeveer 9% van de rondes. |

**2d.** (T2) Meer gebruikers testen. 2c is 2b met dubbel zoveel gebruikers en hetzelfde verschil (60% tegenover 73%, ruim 13 procentpunt): de toevalskans daalt van 21% naar 9%, maar nog niet onder de 5%. Het verschil in 2a is veel groter (27 procentpunt) en geeft al bij 30 gebruikers 2%. Goed: "meer gebruikers testen" of "langer testen". Fout: "B live zetten omdat het hoger is" en "A en B zijn gelijk".

Veelgemaakte fouten bij opdracht 2:

- "B is bewezen beter" bij 2a. Te sterk: aangetoond is niet bewezen.
- "Er is 98% kans dat B beter is" bij 2a (1,95% gelezen als 100% min 2%). De toevalskans is niet de kans dat B beter is.
- "A en B zijn gelijk" bij 2b of 2c. Niet aangetoond is niet gelijk.
- Bij 2c: "60 gebruikers is veel, dus het is aangetoond". De groepsgrootte alleen beslist niet; het gaat om de toevalskans.
- `pot = random.shuffle(pot)` in een eigen versie: `pot` wordt `None`. Het bestand doet dit goed.

## Opdracht 3

**a.** (T1) Een uitvoer van ongeveer 3 tot 10 van 200 (verwacht 4 tot 7). Drie runs geven bijvoorbeeld 6, 3 en 7.

**b.** (I) Uit a volgt: ongeveer 2 tot 4% van de tests noemt B "aangetoond beter" terwijl er niets verschilt (exact ongeveer 2,7%, dus gemiddeld 5 van 200; de schudtest blijft meestal onder de afgesproken 5%, want hij springt in stapjes). Bij 20 gelijke knoppen is de kans dat minstens één knop zo'n vals alarm geeft ongeveer 1 minus 0,973 tot de macht 20, ongeveer 42%; met een uitvoer van 3 tot 7 van 200 komt een leerling op ongeveer 26% tot 51%. Goed antwoord: "gemiddeld ongeveer een halve knop, en een kans van ruim 4 op 10 dat er minstens één lijkt te winnen". Een leerling hoeft de macht niet uit te rekenen: "bijna 1 op 2" is goed.

**c.** (I) De zin zegt te veel. Wie 20 keer probeert, vindt bijna zeker een toevalsverschil: de beste van 20 lijkt aangetoond, ook als alle 20 gelijk zijn. Goed: "meerdere keren proberen vergroot de kans op een toevalstreffer; test de gekozen knop daarna opnieuw met nieuwe gebruikers".

## Opdracht 4

(I) Voorbeeld van een goed advies: "De test laat niet zien dat B beter is: bij 30 en bij 60 gebruikers per versie geeft toeval zo'n verschil in 21% en in 9% van de rondes. Dit betekent niet dat A en B gelijk zijn, alleen dat de test het niet aantoont. Test B opnieuw met meer gebruikers, en zet het pas live als de toevalskans onder 5% komt of als B ook op andere gronden beter is (bijvoorbeeld sneller)."

Let bij nakijken op drie dingen: staat er "niet aangetoond" met de getallen (21% en 9%), staat er dat dit niet "gelijk" betekent, en is er een volgende stap (meer gebruikers, of een andere bron van bewijs).

## Opdracht 5

**a.** (T1) Toevalskans exact 2,1% (uitvoer ongeveer 0,02 tot 0,03; een run duurt ongeveer 2 seconden).

**b.** (T1) Ja, aangetoond: toeval geeft zo'n verschil in ongeveer 2% van de rondes.

**c.** (I) Twee van deze (andere mogen ook als ze goed beredeneerd zijn): Wat levert 2 procentpunt per maand op (aantal bestellingen, omzet) tegenover de kosten? Geldt dit ook voor andere gebruikers, bijvoorbeeld op een andere dag of in een ander land? Is de test een of meer dagen getest zodat toeval van de dag niet meetelt? Doen andere metingen (tevredenheid, klachten) het slechter? Het punt: aangetoond zegt dat het verschil bestaat, niet dat het de moeite waard is.

## Opdracht 6

**a.** (T1) Voor 2a: vijf uitvoeren tussen ongeveer 0,01 en 0,03, bijvoorbeeld 0,022 0,023 0,024 0,015 0,019. De kleinste en grootste verschillen een paar duizendsten tot een procentpunt.

**b.** (I) Met 100 rondes springt het getal meer (bijvoorbeeld 0,03 0,02 0,03 0,02 0,01, en soms 0,00 of 0,08). Met minder rondes is de schatting minder precies: je telt minder schudrondes, dus een enkele ronde telt zwaarder. Duizend rondes is veel nauwkeuriger dan honderd.

## Exit-ticket

1. (T2) Ja, dat kan. Bij twee gelijke knoppen komt een verschil van 3 of meer, in welke richting dan ook, in ongeveer 1 op 4 rondes voor (23% bij 10 gebruikers per versie en slagingskans 2/3). Dat is toeval. (Doel 1.) Een goed antwoord noemt toeval en zegt dat de groepen klein zijn. Fout: "dan is B beter" of "dan is de test fout".
2. (T1) In 3,2% van de schudrondes was toeval minstens zo groot als het gevonden verschil. Dat is minder dan 5%: aangetoond. (Doel 2.) Fout: "met 3,2% zekerheid is B beter" of "B is 3,2% beter".
3. (T2) Niet aangetoond: toeval geeft zo'n verschil in 18% van de rondes. Dat is niet hetzelfde als gelijk; meer gebruikers testen. (Doel 3.) Fout: "A en B zijn gelijk" en "B is beter, want 18% is laag".
