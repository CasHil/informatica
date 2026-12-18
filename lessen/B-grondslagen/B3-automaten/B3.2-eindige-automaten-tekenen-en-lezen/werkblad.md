# Werkblad B3.2: Eindige automaten tekenen en lezen

Naam: ............................................  Klas: ..............

> **Zo teken je een automaat.** Een tekening van een machine met toestanden heet een **automaat**. Hij heeft een **cirkel** per toestand, een **pijl** per overgang met een **label** (de invoer, bijvoorbeeld kort of lang) en een **pijl van nergens** naar de begintoestand, de toestand waarin je begint.

## Opdracht 1: teken de lamp

De lamp begint uit.

| Toestand | kort | lang |
| --- | --- | --- |
| uit | zacht | uit |
| zacht | fel | uit |
| fel | uit | uit |

**a.** Teken de automaat in het vak hieronder. Begin met de cirkels en de pijl van nergens. De rijen uit en zacht doen we samen; de rij fel teken je zelf.

&nbsp;

&nbsp;

&nbsp;

&nbsp;

**b.** Hoeveel overgangen moet je tekening hebben? ........ toestanden keer ........ symbolen (soorten invoer) is ........ overgangen.

**c.** Tel de labels bij alle pijlen in je tekening. Klopt dat met b? ........

**d.** Volg met je vinger: kort, kort, lang, kort. Waar eindig je? ..................

## Opdracht 2: lees de spelfiguur (havo)

Een spelfiguur is gezond, gewond of dood. De invoer is **raak** of **genees**.

![De spelfiguur](figuren/spelfiguur.svg)

**a.** Maak de overgangstabel.

| Toestand | raak | genees |
| --- | --- | --- |
| gezond | | |
| gewond | | |
| dood | | |

**b.** De spelfiguur begint gezond. De invoer is raak, genees, raak, raak. Waar eindig je? ..................

**c.** De invoer is raak, genees, genees, raak. Waar eindig je? ..................

**d.** Schrijf de kortste rij invoer op waarna de spelfiguur dood is. ..................

## Opdracht 3: zoek de fout

Bij beide tekeningen hoort een spelfiguur met de symbolen raak en genees, en drie toestanden. Er klopt iets niet.

![Tekening A](figuren/fout1.svg)

**a.** Tel bij tekening A per cirkel de symbolen op de pijlen die eruit gaan.

| Cirkel | symbolen op de pijlen die eruit gaan |
| --- | --- |
| gezond | |
| gewond | |
| dood | |

**b.** Wat ontbreekt er in tekening A? ..................................................

![Tekening B](figuren/fout2.svg)

**c.** Tel bij tekening B opnieuw per cirkel. Wat is er mis? ..................................................

**d.** Hoeveel overgangen moet een compleet diagram met drie toestanden en twee symbolen hebben? ........ Hoeveel zie je in A? ........ En in B? ........

## Opdracht 4: ontwerp de koffieautomaat (vwo)

Een koffieautomaat neemt munten van 10 of 20 cent. Bij 30 cent of meer is hij **klaar**, en dan blijft hij klaar, wat je er ook in gooit. Je hebt vier toestanden: **0** (begin), **10**, **20** en **klaar**. De invoer is **10** of **20**.

**a.** Hoeveel overgangen moet je tekening hebben? ........

**b.** Vul de tabel in.

| Toestand | 10 | 20 |
| --- | --- | --- |
| 0 | | |
| 10 | | |
| 20 | | |
| klaar | | |

**c.** Teken de automaat op een los blaadje of achterop. Voeg waar het kan pijlen samen met één label met een komma.

**d.** Je gooit 20, 10, 10. Waar eindig je? ..................

**e.** Welke rijen van twee munten brengen je in klaar? ..................

## Opdracht 5: tel de overgangen

**a.** Een automaat heeft vijf toestanden en de symbolen a, b en c. Hoeveel overgangen moet hij hebben? ..................

**b.** Een pijl heeft het label "a, c". Hoeveel overgangen dekt die ene pijl? ..................

**c.** Waarom is "elke toestand heeft per symbool precies één pijl" handig voor iemand die zo'n apparaat bouwt? Schrijf één zin.

..................................................................................

## Opdracht 6: bedenk er zelf een (extra)

Kies een apparaat met drie toestanden en twee soorten invoer, zoals een deurslot, een verwarming of een spelletje.

**a.** Maak de overgangstabel.

**b.** Teken de automaat.

**c.** Laat iemand thuis met je tekening een rij van vier invoeren volgen. Eindigen jullie in dezelfde toestand?
