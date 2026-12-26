# Antwoorden O2.4: Twee ontwerpen vergelijken: is B echt beter?

Alle toevalskansen zijn exact uitgerekend (hypergeometrische verdeling) en met de schudtest gecontroleerd. De uitvoer van een leerling wijkt per keer iets af. Een uitvoer binnen 0,03 van het antwoord is goed, als de conclusie hetzelfde is.

## Opdracht 1

**a.** (T1) Eigen uitkomsten.

**b.** (T1) Verwacht: ongeveer een kwart van de tweetallen heeft +2 of meer (exact 23,8%), en ongeveer de helft een verschil van 2 of meer in een van beide richtingen (47,6%). In een kleine klas kan het afwijken.

## Opdracht 2

**a** tot en met **c.** (T1)

| | per versie | A gelukt | B gelukt | B min A | toevalskans exact | uitvoer (verwacht) | conclusie |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a | 30 | 18 | 26 | +8 | 1,95% | 0,01 tot 0,03 | Aangetoond: toeval geeft zo'n verschil in ongeveer 2% van de rondes. B scoort hoger. |
| b | 30 | 18 | 22 | +4 | 20,6% | 0,18 tot 0,24 | Niet aangetoond: toeval geeft zo'n verschil in ongeveer 21% van de rondes. B kan beter zijn, maar de test laat het niet zien. |
| c | 60 | 36 | 44 | +8 | 8,7% | 0,07 tot 0,11 | Niet aangetoond: toeval geeft zo'n verschil in ongeveer 9% van de rondes. |

**d.** (T2) Meer gebruikers testen. 2c is 2b met dubbel zoveel gebruikers en hetzelfde verschil (60% tegenover 73%, ruim 13 procentpunt): de toevalskans daalt van 21% naar 9%, maar nog niet onder de 5%. Het verschil in 2a is veel groter (27 procentpunt) en geeft al bij 30 gebruikers 2%. Goed: "meer gebruikers testen" of "langer testen". Fout: "B live zetten omdat het hoger is" en "A en B zijn gelijk".

Veelgemaakte fouten bij opdracht 2:

- "B is bewezen beter" bij a. Te sterk: aangetoond is niet bewezen.
- "Er is 98% kans dat B beter is" bij a (1,95% gelezen als 100% min 2%). De toevalskans is niet de kans dat B beter is.
- "A en B zijn gelijk" bij b of c. Niet aangetoond is niet gelijk.
- Bij c: "60 gebruikers is veel, dus het is aangetoond". De groepsgrootte alleen beslist niet; het gaat om de toevalskans.
- `pot = random.shuffle(pot)` bij het overtypen: `pot` wordt `None`.

## Opdracht 3

**a.** (T1) Meestal 1 tot 10 van 200, gemiddeld ongeveer 5. Drie keer draaien geeft bijvoorbeeld 5, 2 en 6. Eén keer draaien duurt minder dan een seconde.

**b.** (I) Ongeveer 1 op 40 tests (exact 2,7%) noemt B aangetoond beter, terwijl er niets verschilt. Bij 20 knoppen is de kans op minstens één vals alarm ongeveer 1 − 0,973²⁰ ≈ 42%. Met een eigen uitkomst bij a, bijvoorbeeld 5 van 200, komt er met de tip ongeveer 1 − 0,975²⁰ ≈ 40% uit. Dat is ook goed.

**c.** (I) De zin zegt te veel. Wie 20 keer probeert, heeft een grote kans op een toevalstreffer (ongeveer 4 op 10): dan lijkt de beste van 20 aangetoond, ook als alle 20 gelijk zijn. Goed: "meerdere keren proberen vergroot de kans op een toevalstreffer; test de gekozen knop daarna opnieuw met nieuwe gebruikers".

## Opdracht 4

(I) Voorbeeld van een goed advies: "De test laat niet zien dat B beter is: bij 30 en bij 60 gebruikers per versie geeft toeval zo'n verschil in 21% en in 9% van de rondes. Dit betekent niet dat A en B gelijk zijn, alleen dat de test het niet aantoont. Test B opnieuw met meer gebruikers, en zet het pas live als de toevalskans onder 5% komt of als B ook op andere gronden beter is (bijvoorbeeld sneller)."

Let bij nakijken op drie dingen: staat er "niet aangetoond" met de getallen (21% en 9%), staat er dat dit niet "gelijk" betekent, en is er een volgende stap (meer gebruikers, of een andere bron van bewijs).

## Opdracht 5

**a.** (T1) Exact 2,1% (uitvoer ongeveer 0,01 tot 0,03; één keer draaien duurt ongeveer een seconde).

**b.** (T1) Ja, aangetoond: toeval geeft zo'n verschil in ongeveer 2% van de rondes.

**c.** (I) Twee van deze (andere mogen ook als ze goed beredeneerd zijn): Wat levert 2 procentpunt per maand op (aantal bestellingen, omzet) tegenover de kosten? Geldt dit ook voor andere gebruikers, bijvoorbeeld op een andere dag of in een ander land? Is de test een of meer dagen getest zodat toeval van de dag niet meetelt? Doen andere metingen (tevredenheid, klachten) het slechter? Het punt: aangetoond zegt dat het verschil bestaat, niet dat het de moeite waard is.

## Opdracht 6

**a.** (T1) Vijf uitkomsten tussen ongeveer 0,01 en 0,03, bijvoorbeeld 0,022, 0,023, 0,024, 0,015 en 0,019. Kleinste 0,015, grootste 0,024.

**b.** (I) Verder uit elkaar, bijvoorbeeld 0,03, 0,02, 0,00, 0,01 en 0,04. Met minder rondes telt één ronde zwaarder, dus de schatting is minder precies.

**c.** (I) Nee, nog niet. Met 100 rondes schommelt de uitkomst rond 0,05 makkelijk 0,02 omhoog of omlaag. Goed: `RONDES` veel groter maken, bijvoorbeeld 100000, en dan pas kiezen. Fout: opnieuw draaien tot er een getal onder 0,05 uitkomt.

## Exit-ticket

1. (T2) Ja, dat kan. Bij twee gelijke knoppen komt een verschil van 3 of meer, in welke richting dan ook, in ongeveer 1 op 4 rondes voor (23% bij 10 gebruikers per versie en slagingskans 2/3). Dat is toeval. (Doel 1.) Een goed antwoord noemt toeval en zegt dat de groepen klein zijn. Fout: "dan is B beter" of "dan is de test fout".
2. (T1) In 3,2% van de schudrondes was toeval minstens zo groot als het gevonden verschil. Dat is minder dan 5%: aangetoond. (Doel 2.) Fout: "met 3,2% zekerheid is B beter" of "B is 3,2% beter".
3. (T2) Niet aangetoond: toeval geeft zo'n verschil in 18% van de rondes. Dat is niet hetzelfde als gelijk; meer gebruikers testen. (Doel 3.) Fout: "A en B zijn gelijk" en "B is beter, want 18% is laag".
