# Antwoorden C5.1: Databases: tabellen en hun verbanden

Alles is nagerekend met Python 3 (`sqlite3` en `schooldata.py`) op `schooldb.sql`.

## Opdracht 1

**a.** (T1) Vier regels: nummer 1, 2, 3 en 19. Wie 3 zegt, mist regel 19 (Sam heeft ook een cijfer in november).

**b.** (T1) Tien regels: nummer 1, 4, 7, 10, 12, 15, 19, 20, 21 en 22 (alle regels met Wiskunde). Met a erbij zijn het 14 aanpassingen.

**c.** (I) Sam woont dan op drie regels in Bunnik en op één in Zeist: de lijst spreekt zichzelf tegen en je weet niet meer wat klopt. Dat komt doordat hetzelfde feit op meer dan één plek staat. In de losse tabellen pas je Sam op 1 plek aan en de docent ook: 2 aanpassingen.

## Opdracht 2

(T1) Elke rij zoek je op met dezelfde drie stappen.

| cijfer_id | leerling_id | wie? | vak_id | welk vak? | cijfer |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | Sam | 1 | Wiskunde | 6.5 |
| 11 | 4 | Yara | 3 | Informatica | 9.5 |
| 24 | 7 | Ravi | 3 | Informatica | 5.0 |

Veelgemaakte fout bij cijfer 24: het cijfer_id (24) zoeken in leerlingen. Er is geen leerling 24: je moet het leerling_id uit de rij van cijfer 24 pakken (7).

## Opdracht 3

**a.** (T1)

| cijfer_id | wie? | welk vak? | cijfer |
| --- | --- | --- | --- |
| 3 | Sam | Informatica | 8.0 |
| 9 | Daan | Informatica | 7.0 |
| 20 | Daan | Wiskunde | 6.0 |

**b.** (T1) 4, 5, 6 en 23 (vier cijfers: 8.5 Wiskunde, 9.0 Engels, 7.5 Informatica, 8.5 Informatica). Je moet de hele kolom leerling_id van cijfers aflopen: de verwijzing werkt makkelijk van cijfers naar leerlingen, maar terug moet je zoeken.

**c.** (T2) Het leerling_id 8 komt in de kolom leerling_id van cijfers niet voor. Fenna staat wel in leerlingen. Een rij kan dus bestaan zonder dat er een verwijzing naartoe is.

## Opdracht 4

**a, b en c.** (T2) Een voorbeeld van een goed ontwerp. Namen mogen anders; het gaat om de opbouw.

| tabel | kolommen | primaire sleutel | verwijzing |
| --- | --- | --- | --- |
| boeken | boek_id, titel, schrijver | boek_id | geen |
| leden | lid_id, naam, woonplaats | lid_id | geen |
| uitleningen | uitlening_id, lid_id, boek_id, datum | uitlening_id | lid_id wijst naar leden.lid_id; boek_id wijst naar boeken.boek_id |

**d.** (T2) (havo) Voorbeeld: boeken (1, Zomerwind, Noor Smit) en (2, Nachtvuur, Daan Bos); leden (1, Sam, Zeist) en (2, Yara, Bunnik); uitleningen (1, lid 1, boek 2, 2026-10-01) en (2, lid 2, boek 2, 2026-10-08). Controleer dat elk lid_id en boek_id in uitleningen echt in de andere tabel staat.

Veelgemaakte fouten: de titel of naam als primaire sleutel kiezen (kan dubbel voorkomen); in uitleningen de naam van het lid opnieuw opschrijven in plaats van het lid_id (dan staat het feit weer twee keer); alleen één tabel maken.

## Opdracht 5 (vwo)

**a.** (I) In dit ontwerp 1 rij (het lid in leden). In één grote lijst moet je de woonplaats bij elke uitlening van dat lid aanpassen: 6 rijen, evenveel als dat lid uitleningen heeft.

**b.** (I) De verwijzing wijst naar een rij die niet meer bestaat. Bij die uitlening kun je niet meer zien wie het boek heeft geleend. (Een database die dat voorkomt, bewaakt de "referentiële integriteit"; dat komt in H1.6 en wordt hier niet getoetst.)

**c.** (I) In leden moet de sleutel elk lid precies één keer aanwijzen. In uitleningen is lid_id geen sleutel maar een verwijzing: één lid mag meerdere boeken lenen, dus dezelfde waarde komt vaker voor. De primaire sleutel van uitleningen is uitlening_id.

**d.** (I) In uitleningen staat alleen een boek_id. Je weet niet welk van de drie exemplaren is uitgeleend. Oplossing: een tabel `exemplaren` met exemplaar_id en boek_id. Een uitlening wijst dan naar een exemplaar_id in plaats van een boek_id.

## Opdracht 6 (extra)

**a.** (T1) Uitvoer:

```text
24
{'cijfer_id': 1, 'leerling_id': 1, 'vak_id': 1, 'cijfer': 6.5, 'datum': '2026-09-18'}
```

**b.** (T1)

```python
for cijfer in cijfers:
    if cijfer["leerling_id"] == 3:
        print(cijfer)
```

Uitvoer: vier dictionaries, cijfer_id 7, 8, 9 en 20 (4.5, 6.0, 7.0, 6.0).

**c.** (T2) (vwo)

```python
for cijfer in cijfers[:5]:
    naam = None
    vak = None
    for leerling in leerlingen:
        if leerling["leerling_id"] == cijfer["leerling_id"]:
            naam = leerling["voornaam"]
    for v in vakken:
        if v["vak_id"] == cijfer["vak_id"]:
            vak = v["naam"]
    print(naam, "haalde een", cijfer["cijfer"], "voor", vak)
```

Uitvoer:

```text
Sam haalde een 6.5 voor Wiskunde
Sam haalde een 7.0 voor Engels
Sam haalde een 8.0 voor Informatica
Noor haalde een 8.5 voor Wiskunde
Noor haalde een 9.0 voor Engels
```

Dit is wat een database later in één keer voor je doet (JOIN, in een andere les).

**d.** (I) `leerling_id`, `vak_id` en `datum` samen: elke combinatie komt in deze tabel één keer voor. `leerling_id` en `vak_id` samen is niet genoeg, want Sam heeft twee cijfers voor Wiskunde. Het gaat mis als een leerling op één dag twee cijfers voor hetzelfde vak krijgt, bijvoorbeeld een toets en een herkansing.

## Exit-ticket

1. (R) `vak_id` (doel 1). Ook goed: noem het "de kolom die elke rij anders maakt". `naam` of `docent` zijn nu toevallig uniek maar niet geschikt. Veelgemaakte fouten: `cijfer_id` of `leerling_id` (kolommen uit een andere tabel).
2. (T1) De tabel `leerlingen`, één rij (doel 2). In de lijst met alles op één regel waren het er 4. Veelgemaakte fouten: `cijfers` (daar staat geen woonplaats), of "4 rijen" (dat is de grote lijst van opdracht 1).
3. (T1) Yara en Informatica (doel 3): leerling_id 4 is Yara, vak_id 3 is Informatica. Veelgemaakte fouten: Daan en Informatica (leerling 3 in plaats van 4), of Yara en Engels (de verkeerde rij in vakken).
