# Werkblad H1.3: Van ER-diagram naar tabellen

Naam: ............................................  Klas: ..............

## Opdracht 1: Smash in de database

De club heeft deze drie tabellen. Van het team weet de club nog niet welk lid erin speelt.

| lid_id | naam |
| --- | --- |
| 1 | Yara |
| 2 | Fenna |
| 4 | Sam |
| 7 | Daan |

| team_id | naam |
| --- | --- |
| 1 | Dames 1 |
| 2 | Jeugd 16 |
| 3 | Heren 1 |

| toernooi_id | naam |
| --- | --- |
| 1 | Voorjaarscup |
| 2 | Beachtoernooi |
| 3 | Herfstcup |

**a.** Sam speelt in Jeugd 16. Yara en Fenna spelen in Dames 1. Daan speelt in Heren 1. Schrijf op wat je bewaart en in welke tabel, zodat je het later terugvindt.

.............................................................................................

**b.** Yara doet mee aan alle drie de toernooien. Sam doet mee aan de Voorjaarscup. Daan doet mee aan de Voorjaarscup en de Herfstcup. Fenna doet aan geen enkel toernooi mee. Schrijf op wat je bewaart en in welke tabel.

.............................................................................................

**c.** De club houdt ook bij of een inschrijving betaald is. Yara heeft voor de Voorjaarscup en het Beachtoernooi betaald, maar nog niet voor de Herfstcup. Schrijf op waar je dat bewaart.

.............................................................................................

> **Zo zet je een model om in tabellen.** Elk kader wordt een tabel, met de naam in het meervoud. Bij een één-op-veel-verband komt de verwijzing in de tabel aan de N-kant. Een veel-op-veel-verband wordt een tussentabel met twee verwijzingen en de gegevens die bij de combinatie horen. Een cel is één vakje van een tabel: daar past één waarde in.

## Opdracht 2: samen oefenen, de bieb van De Leeshoek

Dit is het diagram van de bibliotheek uit de vorige les. Het getal staat bij het kader waar je naartoe kijkt.

```
Afdeling (afdeling_id, naam)  1 --- bevat --- N  Boek (boek_id, titel)
Boek (boek_id, titel)  N --- geleend door --- N  Lid (lid_id, naam)
```

**a.** Zet de eerste lijn om in tabellen. Schrijf de kolommen van beide tabellen op, onderstreep de primaire sleutels en zet een pijl (→) bij de verwijzing.

| tabel | kolommen |
| --- | --- |
| afdelingen | |
| boeken | |

**b.** Zet de tweede lijn om in een nieuwe tabel, `uitleningen`. Het gegeven "geleend op" (een datum) hoort bij een uitlening. Schrijf de kolommen op.

| tabel | kolommen |
| --- | --- |
| uitleningen | |

## Opdracht 3: de sportschool

Een sportschool heeft leden, lessen en instructeurs. Van een lid weet je de naam. Van een les weet je de dag en de tijd. Van een instructeur weet je de naam. Een instructeur geeft meerdere lessen, een les heeft één instructeur. Een lid volgt meerdere lessen, en een les wordt door meerdere leden gevolgd. Bij een aanmelding hoort de datum waarop het lid zich aanmeldde.

```
Instructeur  1 --- geeft --- N  Les
Lid  N --- volgt --- N  Les
```

**a.** Schrijf alle tabellen op met hun kolommen. Zet de tabelnaam in het meervoud. Onderstreep elke primaire sleutel en zet een pijl (→) bij elke verwijzing.

| tabel | kolommen |
| --- | --- |
| | |
| | |
| | |
| | |

**b.** Noor (lid 1) volgt de maandagles (les 1) en de woensdagles (les 2). Daan (lid 2) volgt de maandagles. Alle aanmeldingen zijn van september. Vul de tussentabel in met deze drie rijen. Kies zelf de nummers van de aanmeldingen.

| kolom 1 | kolom 2 | kolom 3 | kolom 4 |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

## Opdracht 4: tabellen terug lezen

**a.** Er zijn twee tabellen: `boeken(boek_id, titel, schrijver_id)` en `schrijvers(schrijver_id, naam)`. Welk verband is dit? Schrijf het op in twee zinnen.

**b.** Teken het diagram bij vraag a. Bij welk kader staat de N?

**c.** Er zijn drie tabellen: `leerlingen(leerling_id, naam)`, `vakken(vak_id, naam)` en `volgt(volgt_id, leerling_id, vak_id)`. Teken de lijn tussen Leerling en Vak, met de getallen.

**d.** Iemand bouwt voor Smash de tabel `teams(team_id, naam, lid_id)`. Waarom gaat dit mis? Gebruik het woord "cel".

## Opdracht 5: sleutels in de tussentabel (vwo)

In `inschrijvingen(inschrijving_id, lid_id, toernooi_id, betaald)` kan Yara twee rijen hebben voor dezelfde Voorjaarscup.

**a.** Leg uit waarom dat een probleem is.

**b.** Wat kun je met `lid_id` en `toernooi_id` samen doen om dat te voorkomen?

**c.** Een school wil bijhouden welke leerling welk vak volgt, zonder verdere gegevens. Heb je dan nog een tussentabel nodig? Leg uit.

**d.** Schrijf alle tabellen van Smash op: lid, team, trainer, toernooi en inschrijving. Gebruik het diagram uit de eerste twee lessen: lid N bij team 1, team N bij trainer 1, lid N bij toernooi N.

## Opdracht 6: je eigen situatie

Neem je ER-diagram van opdracht 6 uit de vorige les. Zet het om in tabellen: schrijf de kolommen op, onderstreep de primaire sleutels, zet een pijl bij elke verwijzing, en schrijf bij elke tabel twee voorbeeldrijen.
