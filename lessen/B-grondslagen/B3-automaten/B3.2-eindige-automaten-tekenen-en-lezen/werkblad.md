# Werkblad B3.2: Eindige automaten tekenen en lezen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een tekening van een automaat heeft een **cirkel** per toestand, een **pijl** per overgang met een **label** (de invoer), en een **pijl van nergens** naar de begintoestand.

## Opdracht 1: de lamp tekenen

De lamp begint uit.

| Toestand | kort | lang |
| --- | --- | --- |
| uit | zacht | uit |
| zacht | fel | uit |
| fel | uit | uit |

**a.** Teken de automaat in het vak hieronder. Begin met de cirkels en de beginpijl. Ik doe de rij uit voor, wij doen zacht samen, en jij doet fel zelf.

&nbsp;

&nbsp;

&nbsp;

&nbsp;

**b.** Controle: hoeveel toestanden en symbolen? ........ keer ........ is ........ overgangen. Tel nu de labels bij alle pijlen in je tekening: ........

**c.** Volg met je vinger: kort, kort, lang, kort. Waar eindig je? ..................

## Opdracht 2: de spelfiguur lezen (havo)

Een spelfiguur is gezond, gewond of dood. De invoer is **raak** of **genees**.

![De spelfiguur](figuren/spelfiguur.svg)

**a.** Maak de overgangstabel.

| Toestand | raak | genees |
| --- | --- | --- |
| gezond | | |
| gewond | | |
| dood | | |

**b.** De spelfiguur begint gezond. Invoer: raak, genees, raak, raak. Waar eindig je? ..................

**c.** Invoer: raak, genees, genees, raak. Waar eindig je? ..................

**d.** Wat is de kortste rij invoer waarmee de spelfiguur dood is? ..................

## Opdracht 3: zoek de fout

Bij beide tekeningen hoort een spelfiguur met de symbolen raak en genees, en drie toestanden. Er klopt iets niet.

![Tekening A](figuren/fout1.svg)

**a.** Tekening A. Tel per cirkel de symbolen op de pijlen die eruit gaan.

| Cirkel | symbolen op de pijlen die eruit gaan |
| --- | --- |
| gezond | |
| gewond | |
| dood | |

Wat ontbreekt? ..................................................

![Tekening B](figuren/fout2.svg)

**b.** Tekening B. Tel opnieuw per cirkel. Wat is er mis? ..................................................

**c.** Hoeveel overgangen moet een compleet diagram met drie toestanden en twee symbolen hebben? ........ Hoeveel zie je in A? ........ En in B? ........

## Opdracht 4: de koffieautomaat ontwerpen (vwo)

Een koffieautomaat neemt munten van 10 of 20 cent. Bij 30 cent of meer is hij **klaar**, en dan blijft hij klaar, wat je er ook in gooit. Je hebt vier toestanden: **0** (begin), **10**, **20** en **klaar**. De invoer is **10** of **20**.

**a.** Hoeveel overgangen moet je tekening hebben? ........

**b.** Maak eerst de tabel.

| Toestand | 10 | 20 |
| --- | --- | --- |
| 0 | | |
| 10 | | |
| 20 | | |
| klaar | | |

**c.** Teken de automaat op een los blaadje of achterop. Voeg waar het kan pijlen samen met één label met een komma.

**d.** Jij gooit 20, 10, 10. Waar eindig je? ..................

**e.** Welke rijen van twee munten brengen je in klaar? ..................

## Opdracht 5: tellen

**a.** Een automaat heeft vijf toestanden en de symbolen a, b en c. Hoeveel overgangen moet hij hebben? ..................

**b.** Een pijl heeft het label "a, c". Hoeveel overgangen dekt die ene pijl? ..................

**c.** Waarom is "elke toestand heeft per symbool precies één pijl" handig voor iemand die zo'n apparaat bouwt? Schrijf één zin.

..................................................................................

## Opdracht 6: bedenk er zelf een (extra, huiswerk)

Kies een apparaat (een deurslot, een verwarming, een spelletje) met drie toestanden en twee soorten invoer. Maak de tabel en teken de automaat. Laat iemand thuis een rij van vier invoeren volgen en kijk of jullie in dezelfde toestand eindigen.
