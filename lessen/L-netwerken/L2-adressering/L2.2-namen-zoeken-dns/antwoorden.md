# Antwoorden L2.2: DNS: van een naam naar een IP-adres

Alle antwoorden zijn met de hand uitgewerkt en de Python-antwoorden zijn uitgevoerd.

## Opdracht 1

**a.** (T1) `shop.bakkerij.example`: loket **P**, dan **R** (de naam eindigt op .example), dan **U** (bakkerij). Adres **198.51.100.21**.

**b.** (T1) `mail.fietsclub.example`: loket **P**, **R**, **T**. Adres **203.0.113.51**.

**c.** (T2) `www.bakkerij.test`: loket P zegt voor .test: ga naar loket S. Loket S heeft alleen een regel voor `klas` en niets voor `bakkerij`. Er is geen adres. De browser meldt dat de server niet gevonden is (zoals in E1.7). Veelgemaakt: zelf een adres bedenken, of bij loket S blijven zoeken terwijl er geen regel is.

**d.** (T1) P, R, **U**. Adres **198.51.100.20**.

## Opdracht 2

Elke vraag aan een server geeft twee berichten (vraag en antwoord), plus twee berichten tussen jou en de resolver.

**a.** (T1) Drie servers (wortel, .example-server, domeinserver van bakkerij.example): 3 maal 2 plus 2 is **8** berichten.

**b.** (T1) De resolver heeft het antwoord onthouden: alleen jij en de resolver, **2** berichten.

**c.** (T2) De resolver onthield dat loket U bij bakkerij.example hoort. Hij slaat de wortelserver en de .example-server over en vraagt alleen de domeinserver van bakkerij.example: 1 maal 2 plus 2 is **4** berichten.

**d.** (T2) De resolver kent loket R (voor .example) al. Hij slaat de wortelserver over, vraagt R (verwijzing naar T) en dan T (adres): 2 maal 2 plus 2 is **6** berichten.

Veelgemaakte fouten: de berichten tussen jou en de resolver vergeten (dan staat er 6, 0, 2, 4); bij d alle drie de servers tellen (8).

## Opdracht 3

**a.** (T1) De resolver onthoudt het adres tot 14:10.

| wie | vraagt om | krijgt |
| --- | --- | --- |
| Noor | 14:05 | oud adres, 203.0.113.50 |
| Daan | 14:09 | oud adres, 203.0.113.50 |
| Sam | 14:12 | nieuw adres, 203.0.113.60 |

**b.** (T1) Vanaf **14:10** vraagt de resolver opnieuw en krijgt hij het nieuwe adres. Vanaf dat moment is het bij deze resolver bijgewerkt. Andere resolvers hebben hun eigen tijd: een resolver die het oude adres om 14:02 leerde, houdt het tot 14:12. Uiterlijk om 14:13 (10 minuten na de wijziging) is het oude adres overal verlopen.

**c.** (I) Adressen kunnen veranderen. Als de resolver ze voor altijd onthield, zou hij niet merken dat een site verhuist, en leerlingen zouden naar een oud adres blijven gaan. Ook zou het geheugen onbeperkt groeien. De TTL is het compromis: lang genoeg om verkeer te sparen, kort genoeg om wijzigingen door te laten komen.

**d.** (I) De fietsclub zet de TTL vooraf laag, bijvoorbeeld op 60 seconden, een dag of twee voor de verhuizing (zodat alle oude antwoorden van een uur of dag zijn verlopen). Na de verhuizing kan hij de TTL weer verhogen.

**e.** (I) Het nadeel van een lage TTL: resolvers moeten vaker rondvragen en de domeinserver krijgt veel meer vragen. Die extra belasting past bij L1.4.

## Opdracht 4

**a.** (I) Voorbeelden van goede antwoorden: (1) één computer krijgt de vragen van de hele wereld en wordt overbelast, de rij raakt vol, antwoorden komen traag of gaan verloren; (2) als die ene computer uitvalt, werkt geen enkele naam meer; (3) niemand zou kunnen bepalen wie welke namen mag toevoegen; (4) het boek is enorm groot. Twee daarvan zijn genoeg.

**b.** (I) Het geheugen van de resolver lost de drukte op: de wortelservers en de topniveau-servers krijgen niet bij elke opzoeking een vraag, maar alleen als de resolver het antwoord niet (meer) heeft.

## Opdracht 5

**a.** (R)

| soort | letter | betekenis |
| --- | --- | --- |
| A | c | een IPv4-adres bij de naam |
| AAAA | e | een IPv6-adres bij de naam |
| NS | b | welke server over het domein gaat (een verwijzing) |
| MX | a | de mailserver van het domein |
| CNAME | d | een andere naam voor dezelfde computer |

**b.** (T2) `fietsclub` in loket R is een verwijzing: soort **NS**. `www` in loket T is een IPv4-adres: soort **A**.

**c.** (I) De resolver moet nu eerst het adres van `webhost.fietsclub.example` opzoeken (een nieuwe opzoeking, maar de domeinserver is dezelfde, dus dat gaat snel). Pas daarmee kan hij jou een adres geven. Het antwoord CNAME is dus geen adres maar een nieuwe vraag.

## Opdracht 6

**a.** (T1) Uitvoer:

```
wortel wijst naar server_example
server_example wijst naar server_bakkerij
server_bakkerij wijst naar 198.51.100.21
198.51.100.21
wortel wijst naar server_test
server_test wijst naar None
None
```

De naam `www.bakkerij.test` komt uit bij loket `server_test` dat alleen `klas.test` kent: geen adres, het antwoord is `None`.

**b.** (T1) De uitvoer staat bij a.

**c.** (T2) Zie de beschrijving in de opdracht. Controleer dat `geheugen = {}` buiten de functie staat; anders begint elke aanroep met een leeg geheugen.

**d.** (T2) De tweede aanroep drukt niets af (geen `print` van servers) en geeft meteen `198.51.100.21` terug: het antwoord staat in het geheugen. Wil je het verschil laten tellen: met een teller `aantal_vragen` die na elke vraag aan een server met 1 omhoog gaat, geeft het programma voor de volgorde `www.fietsclub.example`, dezelfde naam nog eens, `mail.fietsclub.example` de tellerstanden 3, 3 en 6 (de derde naam zit niet in het geheugen en kost dus weer drie vragen).

**e.** (I) De resolver onthoudt ook de verwijzingen: bij elke verwijzing naar een volgende server bewaart hij in een tweede dictionary welk deel van de naam bij die server hoort (bijvoorbeeld `fietsclub.example` hoort bij `server_fietsclub`). Bij een nieuwe naam begint hij niet bij de wortel, maar bij de langste verwijzing waarmee de naam eindigt. Voor `mail.fietsclub.example` is dat `server_fietsclub`: één vraag. De uitwerking is uitgevoerd: de tellerstanden worden 3, 3, 4 en na `shop.bakkerij.example` 6 (twee vragen, want `server_example` was al bekend).

## Exit-ticket

1. (T1, doel 1) **wortelserver, .example-server, domeinserver** (van rechts naar links). Veelgemaakte fouten: domeinserver eerst (de naam van links naar rechts gelezen) of de .example-server voor de wortelserver.
2. (T1, doel 2) De resolver onthoudt het antwoord (het staat in zijn geheugen) en hoeft geen servers meer te vragen. Veelgemaakte fouten: "de verbinding is sneller" of "de server is dichterbij".
3. (T1, doel 3) Het **oude** adres. De TTL is 60 minuten en er zijn pas 40 minuten verstreken, dus de resolver heeft het oude adres nog. Veelgemaakte fouten: het nieuwe adres (de resolver ziet de wijziging niet) of geen adres.
