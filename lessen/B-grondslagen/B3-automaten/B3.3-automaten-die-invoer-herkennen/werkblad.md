# Werkblad B3.3: Automaten die invoer herkennen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een automaat **accepteert** een woord als je na het laatste symbool in een **eindtoestand** (dubbele cirkel, ook "de ring") staat. Anders **wijst hij het woord af**. Het lege woord (geen enkel symbool) laat je in de begintoestand.

## Opdracht 1: waar zet je de ring?

Deze automaat onthoudt alleen of het laatste symbool een b was.

![Eindigt op b](figuren/eindigt-op-b.svg)

**a.** Je wilt woorden die op **b** eindigen. Om welke toestand zet je de ring? ..................

Test: aab ........ aba ........ het lege woord ........

**b.** Je wilt woorden die **niet** op b eindigen. Om welke toestand zet je de ring? ..................

Test: aab ........ baa ........ het lege woord ........

**c.** Je wilt woorden die op **a** eindigen. Je zet de ring om niet b. Welk woord wordt dan ook geaccepteerd, hoewel het niet op a eindigt? ..................

## Opdracht 2: woorden volgen (havo)

![Even aantal a's](figuren/even-a.svg)

**a.** Vul in: eindtoestand na het woord, en geaccepteerd of afgewezen.

| woord | toestand aan het eind | geaccepteerd of afgewezen |
| --- | --- | --- |
| het lege woord | | |
| aab | | |
| bab | | |
| abab | | |
| baaba | | |
| bbb | | |

**b.** Welke woorden accepteert deze automaat? Schrijf het op in één zin.

..................................................................................

## Opdracht 3: wat accepteert hij?

![Bevat bb](figuren/bevat-bb.svg)

**a.** Accepteert hij abbaab? ........ baba? ........ bab? ........ bba? ........

**b.** Welke woorden accepteert hij? Schrijf het op in één zin.

..................................................................................

**c.** In de toestand bb gaat elke invoer terug naar bb. Waarom? Schrijf één zin.

..................................................................................

## Opdracht 4: ringen kiezen (havo)

Deze automaat telt de a's: nul, een, of meer (twee of meer).

![Tel de a's](figuren/tel-a.svg)

Zet bij elke regel de ring(en). Schrijf de toestanden op.

| regel | toestand(en) met een ring |
| --- | --- |
| a. precies één a | |
| b. geen a | |
| c. minstens één a | |
| d. twee of meer a's | |

**e.** Een leerling zet alleen een ring om een. Welke van de woorden bab, aab en bbb accepteert zijn automaat? ..................

## Opdracht 5: zelf ontwerpen (vwo)

Ontwerp een automaat voor de woorden die met **a beginnen** (woorden van alleen a en b). Je hebt drie toestanden: **start**, **goed** en **fout**.

**a.** Welke toestand is begintoestand, welke krijgt een ring? ..................

**b.** Maak de overgangstabel.

| Toestand | a | b |
| --- | --- | --- |
| start | | |
| goed | | |
| fout | | |

**c.** Teken de automaat op een los blaadje. Controleer: drie toestanden keer twee symbolen is ........ overgangen.

**d.** Test: ab ........ ba ........ aab ........ het lege woord ........

**e.** Waarom heb je de toestand fout nodig? Schrijf één zin.

..................................................................................

## Opdracht 6: bedenk er zelf een (extra, huiswerk)

Bedenk een regel voor woorden van a en b, bijvoorbeeld "een even aantal tekens". Teken een automaat die precies die woorden accepteert. Test hem met vier woorden die erbij horen en vier die er niet bij horen.
