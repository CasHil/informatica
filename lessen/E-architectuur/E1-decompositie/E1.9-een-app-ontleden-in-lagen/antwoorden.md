# Antwoorden E1.9: Een app ontleden: alle lagen samen

## Kaartjes (ontdekken)

De goede volgorde is F, C, H, A, J, D, B, I, E, G: touchscreen, besturingssysteem, rooster-app (verzoek), besturingssysteem (pakketjes), wifi-chip, internet, server (ontvangen), server-programma en database, antwoord terug, rooster op het scherm.

Veelgemaakte fout: de database vóór de pakketjes, of het antwoord vergeten. Laat de klas de eigen volgorde verbeteren met slide 4.

## Opdracht 1

**a, b en c.** (T1)

| Laag | Telefoon van Noor | Server |
| --- | --- | --- |
| toepassingslaag | chatvenster | berichtenserver-programma, database met berichten |
| logische laag | besturingssysteem | besturingssysteem |
| fysieke laag | touchscreen, wifi-chip, processor, werkgeheugen | netwerkkaart, schijf, processor, werkgeheugen |

Processor en werkgeheugen horen in beide kolommen: elk apparaat heeft ze, ook al noemt de les ze niet bij elke app. De database staat hier in de toepassingslaag: het is software van de dienst zelf. De schijf waarop de gegevens staan, is fysiek.

Veelgemaakte fouten:
- De database in de fysieke laag zetten. De database is software, de schijf is het onderdeel dat je kunt aanraken.
- Het toetsenbord of touchscreen in de toepassingslaag zetten. Je kunt het aanraken: fysiek.
- Het besturingssysteem alleen in de telefoonkolom zetten. De server heeft er ook een.

**d.** (T1) Goede volgorde: Noor tikt (1), chatvenster maakt het verzoek (2), besturingssysteem maakt pakketjes (3), wifi-chip stuurt weg (4), server ontvangt (5), server-programma bewaart (6). Op het werkblad, van boven naar beneden: ( 5 ), ( 1 ), ( 6 ), ( 2 ), ( 4 ), ( 3 ).

## Opdracht 2

**a.** (T1) 1. besturingssysteem. 2. wifi-chip. 3. database. 4. router.

**b.** (T2) Nee. Het chatvenster is een app in de toepassingslaag; het kent geen chips. Het vraagt het besturingssysteem (logische laag), en dat bedient de wifi-chip. Een laag praat alleen met zijn buren.

## Opdracht 3

**a.** (T1) Fysieke laag (het touchscreen): je kunt het aanraken en het is stuk. Alleen het aanraken werkt niet, de rest van de telefoon wel.

**b.** (T1) Toepassingslaag (de berichten-app): andere apps werken, dus het besturingssysteem en de telefoon zijn in orde.

**c.** (T2) Logische laag (besturingssysteem of stuurprogramma): in geen enkele app werkt de camera, en het gebeurde na een update van het besturingssysteem.

**d.** (I) Nee. De telefoon is in orde; het probleem zit in het netwerk (de router). Een storing kan dus ook buiten de lagen van één apparaat zitten.

**e.** (T2) Toepassingslaag van de server (het server-programma): 5xx betekent dat de fout bij de server ligt (E1.8).

## Opdracht 4 (havo)

**a.** (T2) De fysieke laag van de server verandert (een andere processor of schijf). Het server-programma en de database kunnen hetzelfde blijven; de telefoons merken alleen dat het sneller gaat.

**b.** (T2) De toepassingslaag van de telefoon verandert (het chatvenster). Besturingssysteem en wifi-chip blijven hetzelfde; waarschijnlijk verandert ook de server als het bericht echt verwijderd moet worden.

**c.** (I) De oude versie is gemaakt voor het oude besturingssysteem. De logische laag is nu anders. De app-maker moet de app daarvoor aanpassen en opnieuw bouwen (vertalen), soms ook voor een andere processor. De app vraagt alles aan het besturingssysteem, en elk besturingssysteem doet dat op zijn eigen manier. De toepassingslaag van de telefoon verandert dus mee; de server blijft hetzelfde.

## Opdracht 5 (vwo)

**a.** (T2) Voorbeeld voor een navigatie-app. Telefoon: toepassingslaag: kaartvenster; logische laag: besturingssysteem met locatiedienst; fysieke laag: gps-chip, scherm, wifi- of mobiele chip. Server: toepassingslaag: route-programma, kaartendatabase; logische laag: besturingssysteem; fysieke laag: netwerkkaart, schijven. Controleer dat elk onderdeel in de goede laag staat en dat er aan beide kanten onderdelen staan.

**b.** (I) Voor de toepassingslaag: de database is software van de dienst zelf, en de app-maker kiest en beheert hem. Voor de logische laag: een database beheert gegevens, net zoals het besturingssysteem onderdelen beheert, en andere programma's gebruiken hem. Elke keuze is goed als de reden klopt. In deze les staat hij in de toepassingslaag.

**c.** (I) Met drie lagen kun je grof zeggen waar iets zit en wat er verandert. Voor het netwerk zijn ze te grof: transport en internet horen allebei bij de logische laag, dus je kunt ze niet uit elkaar houden.

**d.** (I) Bijvoorbeeld een school, een bedrijf of een auto. Je begrijpt een groot systeem door het in stukken met één taak te verdelen, en een storing of verandering in één laag laat de rest vaak met rust. Geen vast antwoord; beoordeel de redenering.

## Opdracht 6

**a.** (I) Geen vast antwoord. Controleer: drie lagen, twee computers, minstens zes onderdelen in de juiste laag, en pijlen die omlaag, over het netwerk en omhoog lopen.

**b.** (I) Bijvoorbeeld: een opgeslagen kaart bekijken of een bericht typen. Het netwerk en de hele server doen dan niet mee. Later kan het misgaan: je bericht gaat pas dan weg, of de server heeft intussen nieuwere gegevens dan je telefoon. Twee mensen kunnen ook hetzelfde hebben veranderd; dan moet de app kiezen wat blijft. Zegt de leerling dat niets werkt zonder internet, vraag dan of de app nog opent en wat je dan ziet.

## Exit-ticket

1. (T1) Bijvoorbeeld: chatvenster (toepassingslaag), besturingssysteem (logische laag), wifi-chip (fysieke laag). (doel 1) Veelgemaakte antwoorden: de database of het toetsenbord in de verkeerde laag zetten, en twee onderdelen in dezelfde laag noemen.
2. (T1) Omlaag op de telefoon (toepassing, logisch, fysiek), over het netwerk, omhoog en weer omlaag op de server, en door naar de telefoon van de ander. (doel 2) Veelgemaakte antwoorden: een laag overslaan (de app praat met de wifi-chip) en de server vergeten.
3. (T1) De toepassingslaag: de app zelf, want de rest werkt. (doel 3) Veelgemaakte antwoorden: de fysieke of logische laag (maar die werken, want de andere apps doen het).
4. Eigen antwoord, zonder label.
