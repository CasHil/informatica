# Werkblad H1.3: Van model naar tabellen

Naam: ............................................  Klas: ..............

Alle clubs, personen en gegevens in dit werkblad zijn verzonnen.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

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

**a.** Sam speelt in Jeugd 16. Yara en Fenna spelen in Dames 1. Daan speelt in Heren 1. Wat schrijf je op, en in welke tabel, zodat je het later terugvindt?

.............................................................................................

**b.** Yara doet mee aan alle drie de toernooien. Sam doet mee aan de Voorjaarscup. Daan doet mee aan de Voorjaarscup en de Herfstcup. Fenna doet aan geen enkel toernooi mee. Wat schrijf je op, en in welke tabel?

.............................................................................................

**c.** De club houdt ook bij of een inschrijving betaald is. Yara heeft voor de Voorjaarscup en het Beachtoernooi betaald, maar nog niet voor de Herfstcup. Waar schrijf je dat op?

.............................................................................................

## Opdracht 2: samen oefenen, de bieb van De Leeshoek

Dit is het diagram uit H1.2. Het getal staat bij het kader waar je naartoe kijkt.

```
Afdeling (afdeling_id, naam)  1 --- bevat --- N  Boek (boek_id, titel)
Boek (boek_id, titel)  N --- geleend door --- N  Lid (lid_id, naam)
```

**a.** Zet de eerste lijn om in tabellen. Waar komt de verwijzing? Schrijf de kolommen van beide tabellen op en onderstreep de primaire sleutels.

| tabel | kolommen |
| --- | --- |
| afdelingen | |
| boeken | |

**b.** Zet de tweede lijn om. Welke nieuwe tabel heb je nodig? Het gegeven "geleend op" (datum) hoort bij een uitlening. Schrijf de kolommen op.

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

## Opdracht 4: tabellen terug lezen (havo in de les, vwo huiswerk)

**a.** Er zijn twee tabellen: `boeken(boek_id, titel, schrijver_id)` en `schrijvers(schrijver_id, naam)`. Welk verband is dit? Zeg het in twee zinnen. Waar staat de N?

**b.** Er zijn drie tabellen: `leerlingen(leerling_id, naam)`, `vakken(vak_id, naam)` en `volgt(volgt_id, leerling_id, vak_id)`. Welk verband zit tussen leerlingen en vakken? Teken de lijn met de getallen.

**c.** Iemand bouwt voor Smash de tabel `teams(team_id, naam, lid_id)`. Waarom gaat dit mis? Gebruik het woord "cel".

## Opdracht 5: sleutels in de tussentabel (vwo in de les)

**a.** In `inschrijvingen(inschrijving_id, lid_id, toernooi_id, betaald)` kan Yara twee rijen hebben voor dezelfde Voorjaarscup. Is dat erg? Wat zou je kunnen doen met `lid_id` en `toernooi_id` samen?

**b.** Een school wil bijhouden welke leerling welk vak volgt, zonder verdere gegevens. Heb je dan nog een tussentabel nodig? Leg uit.

**c.** (Huiswerk.) Schrijf alle tabellen van Smash op: lid, team, trainer, toernooi en inschrijving. Gebruik het diagram van H1.1 en H1.2: lid N bij team 1, team N bij trainer 1, lid N bij toernooi N.

## Opdracht 6: je eigen situatie (huiswerk)

Neem je ER-diagram uit H1.2 opdracht 6. Zet het om in tabellen: schrijf de kolommen op, onderstreep de primaire sleutels, zet een pijl bij elke verwijzing, en schrijf bij elke tabel twee voorbeeldrijen.

## Exit-ticket

Naam: ............................................

1. Een klant plaatst veel bestellingen. Een bestelling hoort bij één klant. Teken de twee tabellen met hun kolommen. Waar staat de verwijzing?

2. Een leerling volgt veel vakken en een vak heeft veel leerlingen. Welke tabellen heb je nodig?

3. Wat snap je nog niet helemaal?
