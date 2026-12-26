# Antwoorden Q4.1: Kunst, muziek en games in een digitale wereld

Bronnen: Salganik, Dodds en Watts, Science (2006); AVG art. 25 lid 2; rijksoverheid.nl. Salganik, Dodds en Watts: Science 311(5762), pp. 854–856, https://doi.org/10.1126/science.1121066; AVG: Verordening (EU) 2016/679 art. 25 lid 2 en 99; geraadpleegd 2026-12-07.

## Opdracht 1

**a en b.** (T1) Eigen voorspelling. Vaak 5 of 8 bij a (het gemiddelde is 5) en 10 tot 20 bij b.

**c.** (T1) Het model (python3, vaste reeks, 40 luisteraars, 8 nummers):

| | Wereld 1 | Wereld 2 | Wereld 3 |
| --- | --- | --- | --- |
| Zonder zicht | nummer 7, 7 luisteraars | nummer 1, 7 luisteraars | nummer 6, 8 luisteraars |
| Met zicht | nummer 7, 14 luisteraars | nummer 3, 15 luisteraars | nummer 2, 14 luisteraars |

**d.** (T2) Met zicht krijgt de winnaar bijna twee keer zoveel luisteraars en krijgen sommige nummers er geen. De winnaar verschilt in beide rijen van wereld tot wereld, maar met zicht loopt de toevallige winnaar veel verder uit. Een goed antwoord noemt het verschil én zegt dat de nummers even goed zijn. Gemiddeld over 40.000 werelden (python3) krijgt de winnaar zonder zicht 8,4 luisteraars, met zicht 14,4.

Controle (python3):

```python
import random
def wereld(zicht, rnd):
    tellers = [0] * 8
    for _ in range(40):
        gewichten = [1 + (n if zicht else 0) for n in tellers]
        keuze = rnd.choices(range(8), weights=gewichten)[0]
        tellers[keuze] += 1
    return max(tellers)
rnd = random.Random(3)
for zicht in (False, True):
    uitkomsten = [wereld(zicht, rnd) for _ in range(5000)]
    print(zicht, sum(uitkomsten) / 5000)   # ongeveer 8.4 en 14.5
```

## Opdracht 2

**a.** (T2) **Wat komt erbij?** Iedereen kan in seconden een beeld maken, ook wie niet kan tekenen. Ook goed: elk idee kan meteen een plaatje worden; kleine makers (bijvoorbeeld van een spel) kunnen beelden maken zonder illustrator.

**b.** (T2) **Wat verdwijnt?** Voorbeelden: opdrachten voor wie beelden tekent (een verwachting, geen feit), het idee dat een beeld handwerk is, de tijd en moeite die een beeld kost. Een antwoord dat zegt "niets" is niet goed: elke verandering laat iets achter. Vraag: "Wat deden mensen vroeger zelf?"

**c.** (T2) **Voor wie?**

| Wint | Verliest |
| --- | --- |
| wie niet kan tekenen; kleine makers; wie snel een idee wil laten zien | beroepsillustratoren (minder opdrachten); makers wier werk gebruikt is om de generator te trainen |

Een goed antwoord noemt een groep, geen "iedereen" of "mensen". Het is een afweging: wie wint of verliest hangt af van hoe de generator wordt gebruikt en wat de rechter beslist (Q2.1 gaat over auteursrecht). Bron: Andersen v. Stability AI Ltd. (N.D. Cal., 12 augustus 2024); Getty Images v. Stability AI [2025] EWHC 2863 (Ch) (4 november 2025).

## Opdracht 3: mijlpaal 1, checklist voor het aftekenen

Niveau: **a** en **b** (T1), **c** en **d** (T2).

Teken af als alle vijf kloppen:

1. Een stelling is gekozen (a tot en met f) en er staat voor of tegen.
2. Het aantal invalshoeken klopt: havo drie, vwo vier; elke invalshoek is een van maatschappij, recht, privacy, cultuur.
3. De kernvraag is een vraag die je met het standpunt kunt beantwoorden (niet met ja of nee alleen). Goed: "Maken aanbevelingen onze smaak armer, of vergroten ze juist de keus?" Niet goed: "Wat zijn aanbevelingen?"
4. De bewering heeft een reden (een "want") die een ander kan nakijken.
5. De leerling kan zeggen waarom hij voor of tegen is, in één zin.

Veelgemaakte fouten:

- Een stelling met een te brede kernvraag ("Wat doet techniek met cultuur?"): vraag "wat bedoel je met techniek, en welke cultuur?" tot er één voorbeeld staat.
- Alle invalshoeken zijn hetzelfde in andere woorden: vraag "wat is het verschil tussen deze twee?"
- Een bewering zonder "want", of een "want" die alleen een mening herhaalt ("want het is slecht"): vraag "hoe kan een ander dat nakijken?"
- Een standpunt dat al vaststaat voordat er bewijs is: dat mag, maar het kan veranderen; zeg dat in de les.

Voorbeeld van een afgetekende mijlpaal 1 (stelling f):

- Stelling f, ik ben voor.
- Invalshoeken (havo): cultuur (wat verandert er aan wat mensen luisteren), maatschappij (wie wint en verliest), recht (wat mag een dienst met afspraken met makers).
- Kernvraag: "Wat weegt zwaarder: dat kleine artiesten meer verdienen, of dat mijn abonnement betaalbaar blijft?"
- Bewering: "Nieuwe makers hebben het moeilijk, want luisteraars kiezen vaker nummers die al veel beluisterd zijn (de lus van de hitlijst)."

## Opdracht 4: feiten zoeken (mijlpaal 2)

(T2) Geen vast antwoord. Controle aan het begin van Q4.2: bij elk feit staat een bron met een naam (niet "internet") en een jaar, en het is iets wat je kunt nakijken. Een feit met een cijfer zonder jaar of zonder bron is nog geen feit voor de eindopdracht. Voorbeelden van goede feiten:

- AVG artikel 25 lid 2: standaardinstellingen moeten zo zijn dat alleen de nodige gegevens worden verwerkt (stelling b; bron: Verordening (EU) 2016/679, art. 25 lid 2 en 99; van toepassing sinds 25 mei 2018, in werking getreden op 24 mei 2016).
- Salganik, Dodds en Watts (Science, 2006): in een experiment met onbekende nummers werd de ongelijkheid groter en de uitkomst onvoorspelbaarder als deelnemers zagen wat anderen kozen (stelling a, f; bron: Salganik, Dodds en Watts, Science 311(5762), 2006).
- De Kansspelautoriteit en de Raad van State hebben zich over loot boxes uitgesproken, en België heeft ze als kansspel aangemerkt (stelling d). Bron: Afdeling bestuursrechtspraak Raad van State, 9 maart 2022, ECLI:NL:RVS:2022:690; Belgische Kansspelcommissie (april 2018); rijksoverheid.nl. Noem ze pas in je werk met bron en jaar.

Wat telt als feit of mening: "Een nummer krijgt per stream weinig" is een bewering die een bron en een jaar nodig heeft; "streaming is oneerlijk" is een mening. Een leerling die een mening in de kolom "feit" zet, krijgt de vraag: "Wie kan dat nakijken, en waar?"

## Opdracht 5

**a.** (I) Voorbeelden: kwaliteit en smaak spelen in het echt mee; mensen kiezen niet alleen op tellers (vrienden, een aanbeveling, een naam); er zijn meer dan acht nummers; mensen zijn niet na elkaar maar tegelijk; een lijst verandert in de tijd.

**b.** (I) Voorbeeld: doel: onderzoeken of tellers de keuze van luisteraars veranderen. Meting: hoeveel luisteraars het populairste nummer krijgt, en welk nummer dat is. Vergelijking: twee groepen luisteraars die willekeurig worden ingedeeld, de ene met zichtbare tellers en de andere zonder, met dezelfde nummers. Controle: vraag of de groepen willekeurig zijn ingedeeld (Q3.2) en wat de uitkomst niet bewijst (het was een groep van een bepaalde leeftijd).

**c.** (I) Elke regel die de lus doorbreekt, met iemand die verliest. Voorbeeld: nieuwe nummers staan een week bovenaan, ook zonder luisteraars. Dan verliezen de populaire nummers hun plek, en de luisteraar die snel wil vinden wat anderen goed vinden, moet verder zoeken. Ook goed: de tellers verbergen; dan zie je niet meer wat anderen kiezen.

## Het exit-ticket

1. (T1) Doel 1. Maken: een nummer in een uur, een beeld uit een tekstregel, een eigen level. Verspreiden: streaming, een app store, een portfolio. Kiezen: een hitlijst, een aanbeveling, "nieuw voor jou". Elke goede indeling is goed. Veelgemaakte fout: een voorbeeld bij de verkeerde plek, vooral "het nummer staat online" (verspreiden) bij maken, of een aanbeveling bij verspreiden.
2. (R) Doel 2. Een nummer dat gezien wordt, wordt gekozen, en wordt dan nog zichtbaarder. Het is een lus: de uitkomst (meer luisteraars) is weer de eerste stap. Het werkt ook andersom: een nummer dat niet gezien wordt, wordt niet gekozen. Veelgemaakte fouten: "omdat het nummer beter is" (kwaliteit wint altijd) en een antwoord zonder lus, zoals "mensen houden van populaire muziek".
3. (T1) Doel 3. Erbij: bijna alle muziek altijd binnen handbereik. Weg: de plaat of cd die je koopt en bezit. Voor wie: luisteraars winnen keus; nieuwe makers moeten opvallen in een lijst. Veelgemaakte fouten: "voor iedereen" (geen groep), en "streaming is slecht" (een oordeel zonder erbij, weg en voor wie).
4. Een stelling uit de lijst, met voor of tegen. Wie nog geen stelling heeft: in de pauze of aan het begin van Q4.2 begeleiden.
