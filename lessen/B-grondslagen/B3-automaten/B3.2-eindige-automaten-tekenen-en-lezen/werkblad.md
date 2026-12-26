# Werkblad B3.2: Een automaat tekenen en lezen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je tekent hoe een machine werkt, zo dat iemand anders het meteen snapt.

> **Zo teken je een automaat.** Een tekening van een machine met toestanden heet een **automaat**. Hij heeft een **cirkel** per toestand, een **pijl** per overgang met een **label** (de invoer, bijvoorbeeld kort of lang) en een **pijl van nergens** naar de begintoestand, de toestand waarin je begint. Een pijl die in dezelfde cirkel terugkomt, heet een **lus**. Een **symbool** is één soort invoer, zoals kort. De tekening is **compleet** als uit elke cirkel per symbool precies één pijl gaat.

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

**c.** Tel alle symbolen bij je pijlen. Een pijl met "kort, lang" telt voor twee. Komt dat uit op je antwoord bij b? ja / nee

**d.** Begin in uit en volg met je vinger: kort, kort, lang, kort. In welke toestand eindig je? ..................

## Opdracht 2: lees de spelfiguur (havo, vwo thuis)

Een spelfiguur is gezond, gewond of dood. De invoer is **raak** of **genees**.

![De spelfiguur](figuren/spelfiguur.svg)

**a.** Maak de overgangstabel.

| Toestand | raak | genees |
| --- | --- | --- |
| gezond | | |
| gewond | | |
| dood | | |

Begin bij b, c en d steeds in gezond.

**b.** Volg raak, genees, raak, raak. In welke toestand eindig je? ..................

**c.** Volg raak, genees, genees, raak. In welke toestand eindig je? ..................

**d.** Schrijf de kortste rij invoer op die van gezond naar dood gaat. ..................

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

**d.** Hoeveel overgangen moet een complete tekening met drie toestanden en twee symbolen hebben? ........ Hoeveel zie je in A? ........ En in B? ........

## Opdracht 4: ontwerp de koffieautomaat (vwo)

Een koffieautomaat neemt munten van 10 of 20 cent. Bij 30 cent of meer is hij **klaar**, en dan blijft hij klaar, wat je er ook in gooit. Je hebt vier toestanden: **0** (begin), **10**, **20** en **klaar**. De invoer is **10** of **20**.

Let op: 10 is hier de naam van een toestand (er zit 10 cent in) en ook een invoer (je gooit 10 cent in). Na 10 en nog eens 10 zit er 20 in.

**a.** Hoeveel overgangen moet je tekening hebben? ........

**b.** Vul de tabel in.

| Toestand | 10 | 20 |
| --- | --- | --- |
| 0 | | |
| 10 | | |
| 20 | | |
| klaar | | |

**c.** Teken de automaat op een los blaadje of achterop. Gaan er twee pijlen van en naar dezelfde cirkels? Teken dan één pijl met "10, 20".

**d.** Begin in 0 en gooi 20, 10, 10. In welke toestand eindig je? ..................

**e.** Schrijf alle rijen van twee munten op waarna de automaat klaar is. ..................

**f.** Klaar? Bij 40 cent geeft de automaat 10 cent terug. Welke toestand komt erbij, en welke pijl verandert?

..................................................................................

## Opdracht 5: tel de overgangen

**a.** Een automaat heeft vijf toestanden en de symbolen a, b en c. Hoeveel overgangen moet hij hebben? ..................

**b.** Een pijl heeft het label "a, c". Voor hoeveel overgangen staat die ene pijl? ..................

**c.** Een bouwer wil uit elke cirkel per symbool precies één pijl. Leg in één zin uit waarom dat handig is.

..................................................................................

## Opdracht 6: bedenk er zelf een (extra)

Kies een apparaat met drie toestanden en twee soorten invoer, zoals een deurslot, een verwarming of een spelletje.

**a.** Maak de overgangstabel.

**b.** Teken de automaat.

**c.** Kies vier invoeren. Volg ze in je tabel en laat je buur ze volgen in je tekening. Eindigen jullie in dezelfde toestand? ja / nee

**d.** Bestaat er een apparaat met drie toestanden waarbij elke rij van vier invoeren ergens anders eindigt? Leg uit.

..................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Hoeveel rijen heeft de tabel? Zoveel cirkels teken je.
- **Opdracht 1, hint 2.** Rij uit: een pijl van uit naar zacht met kort. Bij lang blijf je in uit.
- **Opdracht 2, hint 1.** Kijk alleen naar de pijlen die uit je eigen cirkel vertrekken.
- **Opdracht 2, hint 2.** In gezond ga je bij raak naar gewond. Vul dat als eerste in.
- **Opdracht 3, hint 1.** Leg je vinger op één cirkel. Welke woorden staan bij de pijlen die daar vertrekken?
- **Opdracht 3, hint 2.** Bij gezond vertrekken in A twee pijlen: raak en genees. Doe nu gewond.
- **Opdracht 4, hint 1.** Wat moet de automaat na elke munt nog weten? Wat wordt 10 plus 10?
- **Opdracht 4, hint 2.** Rij 0: bij 10 ga je naar 10, bij 20 naar 20.
- **Opdracht 5, hint 1.** Hoeveel pijlen vertrekken er uit één cirkel?
- **Opdracht 6, hint 1.** Schrijf eerst je drie toestanden op, dan de twee soorten invoer.
- **Opdracht 6, hint 2.** Bij d: hoeveel verschillende rijen van vier invoeren zijn er?
