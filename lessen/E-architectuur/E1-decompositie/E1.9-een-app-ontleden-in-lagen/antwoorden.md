# Antwoorden E1.9: Een app ontleden in lagen

## Kaartjes (ontdekken)

De goede volgorde is F, C, H, A, J, D, B, I, E, G: touchscreen, besturingssysteem, rooster-app (verzoek), besturingssysteem (pakketjes), wifi-chip, internet, server (ontvangen), server-programma en database, antwoord terug, rooster op het scherm.

Veelgemaakte fout: de database eerder zetten dan de pakketjes, of het antwoord vergeten. Laat ze de animatie van slide 4 gebruiken om hun volgorde te corrigeren.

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

**d.** (T1) Goede volgorde: Noor tikt (1), chatvenster maakt het verzoek (2), besturingssysteem maakt pakketjes (3), wifi-chip stuurt weg (4), server ontvangt (5), server-programma bewaart (6). Per regel van de lijst op het werkblad: regel 1 = 5, regel 2 = 1, regel 3 = 6, regel 4 = 2, regel 5 = 4, regel 6 = 3.

## Opdracht 2

**a.** (T1) 1. besturingssysteem. 2. wifi-chip. 3. database. 4. router.

**b.** (T2) Nee. Het chatvenster is een app in de toepassingslaag; het kent geen chips. Het vraagt het besturingssysteem (logische laag), en dat bedient de wifi-chip. Een laag praat alleen met zijn buren.

## Opdracht 3

**a.** (T1) Fysieke laag (het touchscreen): je kunt het aanraken en het is stuk. Alleen de vinger werkt niet, de rest van de telefoon wel.

**b.** (T1) Toepassingslaag (de berichten-app): andere apps werken, dus het besturingssysteem en de telefoon zijn in orde.

**c.** (T2) Logische laag (besturingssysteem of stuurprogramma): in geen enkele app werkt de camera, en het gebeurde na een update van het besturingssysteem.

**d.** (I) Nee. De telefoon is in orde; het probleem zit in het netwerk (de router). Een telefoon met wifi aan en een uitgevallen router geeft deze melding. Tip voor de nabespreking: dit laat zien dat een storing ook buiten de drie lagen van één apparaat kan zitten.

**e.** (T2) Toepassingslaag van de server (het server-programma): 5xx betekent dat de fout bij de server ligt (E1.8).

## Opdracht 4 (havo)

**a.** (T2) De fysieke laag van de server verandert (een andere processor of schijf). Het server-programma en de database kunnen hetzelfde blijven; de telefoons merken alleen dat het sneller gaat.

**b.** (T2) De toepassingslaag van de telefoon verandert (het chatvenster). Besturingssysteem en wifi-chip blijven hetzelfde; waarschijnlijk verandert ook de server als het bericht echt verwijderd moet worden.

**c.** (I) De app-maker moet de app opnieuw bouwen (vertalen) voor het andere besturingssysteem en soms voor een andere processor. De machinecode van de ene soort telefoon begrijpt de andere niet (E1.5). Het chatvenster verandert dus in de toepassingslaag; de server blijft hetzelfde.

## Opdracht 5 (vwo)

**a.** (T2) Voorbeeld voor een navigatie-app. Telefoon: toepassingslaag: kaartvenster; logische laag: besturingssysteem met locatiedienst; fysieke laag: gps-chip, scherm, wifi- of mobiele chip. Server: toepassingslaag: route-programma, kaartendatabase; logische laag: besturingssysteem; fysieke laag: netwerkkaart, schijven. Controleer dat elk onderdeel in de goede laag staat en dat er aan beide kanten onderdelen staan.

**b.** (I) Voor de toepassingslaag: de database is software van de dienst zelf, en de app-maker kiest en beheert hem. Voor de logische laag: een database beheert gegevens, net zoals het besturingssysteem onderdelen beheert, en andere programma's gebruiken hem. Beide antwoorden zijn goed als de reden klopt. In deze les staat hij in de toepassingslaag.

**c.** (I) Met drie lagen kun je grof zeggen waar iets zit en wat er verandert. Een netwerk heeft vier lagen (E1.6): in de drie lagen van E1.1 horen transport en internet allebei bij de logische laag, dus drie lagen zijn voor het netwerk te grof. De lagenbril laat zien dat je een groot systeem kunt begrijpen door het in stukken met één taak te hakken, en dat een storing of verandering in één laag de rest vaak ongemoeid laat. Dat werkt ook voor een school, een bedrijf of een auto. (Geen vast antwoord; beoordeel op redenering.)

## Opdracht 6

(I) Geen vast antwoord. Controleer: drie lagen, twee computers, minstens zes onderdelen in de juiste laag, en pijlen die omlaag, over het netwerk en omhoog lopen.

## Exit-ticket

1. (T1) Bijvoorbeeld: chatvenster (toepassingslaag), besturingssysteem (logische laag), wifi-chip (fysieke laag). (doel 1) Veelgemaakte antwoorden: de database of het toetsenbord in de verkeerde laag zetten, en twee onderdelen in dezelfde laag noemen.
2. (T1) Omlaag op de telefoon (toepassing, logisch, fysiek), over het netwerk, omhoog en weer omlaag op de server, en door naar de telefoon van de ander. (doel 2) Veelgemaakte antwoorden: een laag overslaan (de app praat met de wifi-chip) en de server vergeten.
3. (T1) De toepassingslaag: de app zelf, want de rest werkt. (doel 3) Veelgemaakte antwoorden: de fysieke of logische laag (maar die werken, want de andere apps doen het).
4. Vrije keuze met reden, geen label.
