# Werkblad C4.8: Fouten ontdekken en herstellen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Afspraak: we gebruiken **even pariteit**. Het aantal enen in een rij bits, de pariteitsbit meegeteld, is even. Alle nummers in dit werkblad zijn verzonnen, behalve het ISBN-voorbeeld in opdracht 4c, dat uit de officiële rekenvoorbeelden komt.

## Opdracht 1: pariteitsbit (havo)

**a.** Welk pariteitsbit hoort bij `1011001`? Schrijf de hele rij van acht bits.

**b.** Welk pariteitsbit hoort bij `0110100`?

**c.** Welk pariteitsbit hoort bij `1111110`?

**d.** Er komen drie rijen van acht bits binnen, het laatste bit is de pariteitsbit. Klopt de pariteit? Zet erbij of er een fout is gemaakt.

| ontvangen | aantal enen | klopt het? |
| --- | --- | --- |
| `11001101` | | |
| `01100110` | | |
| `10110111` | | |

**e.** Bij een van de rijen in d is er een bit omgevallen. Kun je zeggen welk? Waarom (niet)?

## Opdracht 2: een fout zoeken en herstellen

In elk rooster is de laatste rij en de laatste kolom pariteit (even). In a en b is één kaart omgedraaid, in c twee kaarten.

**a.** Eén kaart is omgedraaid. Tel de enen per rij en per kolom. In welke rij en welke kolom zit de fout? Welke waarde moet daar staan?

```
rij 1:  1 0 1 1 1
rij 2:  0 1 0 0 0
rij 3:  1 1 0 0 0
rij 4:  0 0 1 1 0
rij P:  0 0 1 0 1
```

**b.** Hetzelfde voor dit rooster.

```
rij 1:  0 1 0 1 0
rij 2:  1 1 1 0 1
rij 3:  0 0 1 1 0
rij 4:  0 0 0 0 1
rij P:  0 0 0 0 0
```

**c.** In dit rooster zijn twee kaarten omgedraaid, allebei in dezelfde rij. Wat zie je als je de rijen en kolommen telt? Kun je de fouten herstellen? Leg uit.

```
rij 1:  1 0 1 1 1
rij 2:  0 1 1 0 0
rij 3:  0 1 0 1 0
rij 4:  0 0 1 1 0
rij P:  0 0 1 0 1
```

## Opdracht 3: controlegetal van een streepjescode

Een EAN-13 heeft dertien cijfers. Van de eerste twaalf cijfers doe je: het eerste maal 1, het tweede maal 3, het derde maal 1, enzovoort. Tel alles op. Het controlegetal is wat je nodig hebt om bij het volgende tiental te komen (is de som al een tiental, dan is het 0). Dat is het dertiende cijfer.

**a.** Bereken het controlegetal. Schrijf de producten op.

1. `200319758264`
2. `200651730482`
3. `200906417352`

**b.** Klopt dit nummer? Reken het controlegetal uit van de eerste twaalf cijfers en vergelijk.

1. `2004136829571`
2. `2004136892571`
3. `2007352801949`

**c.** Een kassamedewerker wil `2003197582647` typen, maar typt `2003197582847`. Laat met een berekening zien dat de kassa dit merkt.

## Opdracht 4: wat vangt het controlegetal? (vwo)

**a.** Je verandert één cijfer van de eerste twaalf, bijvoorbeeld van een 6 naar een 8. Hoeveel verandert de som, als het cijfer gewicht 1 heeft? En bij gewicht 3? Waarom is dat nooit een veelvoud van 10?

**b.** Twee naastliggende cijfers a en b worden verwisseld. Hoeveel verandert de som, uitgedrukt in a en b? Wanneer merkt het controlegetal de verwisseling niet? Maak een voorbeeld met het nummer `200472015836` (controlegetal 0) waarbij de verwisseling niet wordt gemerkt.

**c.** (huiswerk) Het ISBN-13 van een boek gebruikt dezelfde berekening. Reken het controlegetal uit van `978030640615`. Welk laatste cijfer verwacht je?

## Opdracht 5: wat kost het? (vwo, huiswerk)

Een rooster van n bij n databits, met pariteit per rij en per kolom en één hoekbit, heeft 2n + 1 extra bits.

**a.** Hoeveel extra bits zijn het bij n = 4? Welk deel van alle bits is dat (extra gedeeld door alles)? Hetzelfde voor n = 8 en n = 16.

**b.** Eén pariteitsbit bij elke 8 databits kost welk deel? Wat kan die wel en niet?

**c.** Waarom zou je niet gewoon een enorm rooster nemen met bijna geen extra bits?

## Opdracht 6: Python (extra, huiswerk)

```python
def pariteit(bits):
    return "0" if bits.count("1") % 2 == 0 else "1"

def controlegetal(getal):
    som = 0
    for i, cijfer in enumerate(getal):
        gewicht = 1 if i % 2 == 0 else 3
        som += int(cijfer) * gewicht
    return (10 - som % 10) % 10
```

**a.** (traceren) Voorspel en controleer: `pariteit("1000101")` en `controlegetal("200472015836")`.

**b.** (schrijven) Schrijf `klopt(nummer)`, die True teruggeeft als een nummer van dertien cijfers klopt. Test met `2003197582647` en `2009064173521`.
