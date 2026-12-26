# Werkblad B3.3: Automaten die invoer goedkeuren of afkeuren

Naam: ............................................  Klas: ..............

> **Ja of nee?** Een **eindtoestand** heeft een dubbele cirkel: de **ring**. Een **woord** is hier een rij letters (symbolen), bijvoorbeeld abba. Sta je na het laatste symbool in een eindtoestand, dan **accepteert** de automaat het woord. Anders **wijst hij het af**. Het lege woord heeft geen symbolen, dus daarbij blijf je in de begintoestand.

## Opdracht 1: waar zet je de ring?

Deze automaat onthoudt alleen of het laatste symbool een b was.

![Eindigt op b](figuren/eindigt-op-b.svg)

**a.** Je wilt de woorden die op **b** eindigen. Om welke toestand zet je de ring? ..................

**b.** Wordt het woord dan geaccepteerd? Schrijf ja of nee.

aab ........ aba ........ het lege woord ........

**c.** Je wilt nu de woorden die **niet** op b eindigen. Om welke toestand zet je de ring? ..................

**d.** Wordt het woord dan geaccepteerd? Schrijf ja of nee.

aab ........ baa ........ het lege woord ........

**e.** Je wilt de woorden die op **a** eindigen, en je zet de ring om de toestand niet b. Welk woord wordt dan ook geaccepteerd, terwijl het niet op a eindigt? ..................

## Opdracht 2: volg de woorden

![Even aantal a's](figuren/even-a.svg)

**a.** Vul de tabel in.

| woord | toestand aan het eind | geaccepteerd of afgewezen? |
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

**a.** Wordt het woord geaccepteerd? Schrijf ja of nee.

abbaab ........ baba ........ bab ........ bba ........

**b.** Welke woorden accepteert deze automaat? Schrijf het op in één zin.

..................................................................................

**c.** Uit de toestand bb kom je nooit meer weg. Leg uit waarom dat klopt.

..................................................................................

## Opdracht 4: kies de ringen

Deze automaat telt de a's. De toestanden heten **nul**, **een** en **meer** (twee of meer a's).

![Tel de a's](figuren/tel-a.svg)

**a.** Welke toestanden krijgen een ring? Vul de tabel in. Soms zijn het er twee.

| je wilt de woorden met … | toestand(en) met een ring |
| --- | --- |
| precies één a | |
| geen a | |
| minstens één a | |
| twee of meer a's | |

**b.** Iemand zet alleen een ring om de toestand een. Welke van deze woorden worden dan geaccepteerd: bab, aab, bbb? ..................

## Opdracht 5: ontwerp een automaat (vwo)

Je wilt de woorden van a en b die met **a beginnen**. Je gebruikt drie toestanden: **start**, **goed** en **fout**.

**a.** Welke toestand is de begintoestand? ..................

**b.** Welke toestand krijgt de ring? ..................

**c.** Vul de overgangstabel in.

| Toestand | a | b |
| --- | --- | --- |
| start | | |
| goed | | |
| fout | | |

**d.** Teken de automaat op de achterkant. Hoeveel overgangen heeft je tekening? ........

**e.** Wordt het woord geaccepteerd? Schrijf ja of nee.

ab ........ ba ........ aab ........ het lege woord ........

**f.** Waarom heb je de toestand fout nodig? Schrijf het op in één zin.

..................................................................................

## Opdracht 6: bedenk er zelf een (extra)

Bedenk een regel voor woorden van a en b, bijvoorbeeld "een even aantal symbolen". Teken op de achterkant een automaat die precies die woorden accepteert. Test hem met vier woorden die erbij horen en vier die er niet bij horen.
