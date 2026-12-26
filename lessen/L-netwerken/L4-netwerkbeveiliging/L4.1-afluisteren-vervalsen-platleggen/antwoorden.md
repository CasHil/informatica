# Antwoorden L4.1: Aanvallen op een netwerk: afluisteren, vervalsen, platleggen

## Opdracht 1

| | Waar | Wat doet hij | Eigenschap | Passief of actief |
| --- | --- | --- | --- | --- |
| a (T1) | Op de open wifi, aan het begin van de route | Leest mee | Vertrouwelijkheid | Passief: niemand merkt het |
| b (T1) | Op de route, bij een tussenstation | Verandert de betaalopdracht | Integriteit | Actief: het bedrag of rekeningnummer klopt niet |
| c (T2) | Bij de afzender: het Van is vervalst | Vervalst de afzender | Integriteit (het bericht is niet van wie het zegt) | Actief. Dit is een voorbeeld van social engineering (F4.1): het gaat ook om de mens |
| d (T2) | Op de wifi: de aanvaller is de wifi | Is de tussenman: leest en kan veranderen | Vertrouwelijkheid en integriteit | Actief: hij doet zich voor als het café. "Passief" is ook goed als de leerling uitlegt dat hij alleen meeleest |

Controle 5 (slide 16) is opdracht 1d: antwoord C. Een leerling die alleen "vertrouwelijkheid" schrijft, mist dat de tussenman ook kan veranderen.

## Opdracht 2

**a.** (T2) Voorbeeldantwoorden; er zijn meer goede.

| Plek | Wie kan daar zitten? | Wat kan hij doen? |
| --- | --- | --- |
| Wifi-router thuis | Iemand met toegang tot het wifi-netwerk, of een router met een zwakke instelling | Meelezen (passief), of het verkeer veranderen (actief) |
| Provider | Een medewerker of iemand die een systeem van de provider overneemt | Lezen en tegenhouden, vaak alleen de buitenkant (Aan en Van) |
| Tussenrouters | Iemand die een router beheert of overneemt | Lezen, veranderen of tegenhouden |
| Server van de winkel | De beheerder, of iemand die de server overneemt | Alle gegevens zien, veranderen of uitzetten |

**b.** (T2) De wifi-router thuis: wachtwoord en updates heb je zelf in de hand.

**c.** (T2) De tussenrouters: die zijn van anderen.

Wat telt: elke plek een bruikbare aanvaller en een kloppende handeling; de leerling gebruikt lezen, veranderen en tegenhouden.

## Opdracht 3

**a.** (T1) In totaal 5050 verzoeken per seconde. De server doet er 200: 200 : 5050 = 0,0396, dus ongeveer 4%.

**b.** (T1) 1000 × 10 = 10 000 nepverzoeken, samen met de 50 echte 10 050 per seconde. 200 : 10 050 = 0,0199, dus ongeveer 2%.

**c.** (T1) Met alleen de 50 echte verzoeken is er geen overbelasting meer. Alle echte klanten komen erdoor: 100%.

**d.** (T2) Twee redenen (er zijn er meer):

- Het zijn 1000 adressen, dat is veel werk om te blokkeren, en het ene adres is vaak vervangen door een ander.
- Elke afzender stuurt er maar 10 per seconde: dat lijkt op een drukke maar gewone gebruiker, dus je blokkeert ook echte klanten.
- Veel van die afzenders zijn besmette apparaten van gewone mensen, die zelf niet weten dat ze meedoen.
- Blokkeer je een heel netwerk (een /24 uit L2.1) in plaats van losse adressen, dan sluit je ook de onschuldige gebruikers in dat netwerk buiten.

**e.** (I) Aanval 1: 5050 : 200 = 25,25, dus 26 servers. Aanval 2: 10 050 : 200 = 50,25, dus 51 servers.

**f.** (I) De aanvaller kan het aantal nepverzoeken veel goedkoper opschroeven dan de beheerder servers kan betalen. Meer servers helpt tegen kleine aanvallen, niet tegen elke aanval. (De cloud van L3.1 geeft je snel meer servers; je betaalt ze wel.)

## Opdracht 4

**a.** (T2) Integriteit. Actief: de kopie is veranderd.

**b.** (T2) De ontvanger berekent de hash van de kopie en vergelijkt hem met de hash die hij kent (bijvoorbeeld van een tweede peer die foto A ook heeft, of uit een betrouwbare lijst). Klopt de hash niet, dan is de kopie veranderd. Een leerling die "vraag aan een tweede peer en vergelijk" schrijft, heeft het idee goed, ook zonder het woord hash.

**c.** (I) Er is geen enkele computer waarvan alles afhangt, maar de gegevens zijn niet vanzelf betrouwbaar: elke peer kan een kopie veranderen. Geen zwakke schakel voor beschikbaarheid, wel een probleem voor integriteit. Wie L3.2 deed, ziet de koppeling: een meerderheid beslist alleen goed als de knopen eerlijk zijn.

## Opdracht 5

**a.** (T1) `1.0`, `0.04`, `0.02`.

**b.** (T1) Zie a.

**c.** (T2) De uitkomsten worden `1.0`, `0.08` en `0.04`. Met een dubbel zo grote server komt van de nepverzoeken en de echte klanten twee keer zo veel door, maar bij 5000 of 10000 nepverzoeken is dat nog altijd een klein deel.

**d.** (T2) Tot 150 nepverzoeken per seconde: 50 + 150 = 200, precies de capaciteit. Daarboven valt een deel weg. De lus met stappen van 10 laat 160 als eerste met verlies zien, dus 150 is de laatste waarbij niemand iets merkt. Controle met `aandeel(200, 50, 150)`: 1.0, en `aandeel(200, 50, 151)`: iets minder dan 1.

**e.** (I) Bijvoorbeeld: in het echt valt niets precies willekeurig weg; de server kan trager worden voor iedereen; echte klanten proberen het opnieuw (L1.3) en maken de volle rij nog voller (L1.4); en de functie zegt niets over wie de nepverzoeken zijn.

**f.** (I) Nee. Bij elk vast aantal servers bestaat een aantal nepverzoeken dat groter is dan wat ze samen aankunnen. Meer servers maken de aanval duurder, niet onmogelijk.

## Exit-ticket

1. (T1) Doel 1. Lezen (vertrouwelijkheid, passief), veranderen (integriteit, actief) en tegenhouden (beschikbaarheid, actief). Vervalsen (integriteit, actief) mag als vierde. Veelgemaakte fouten: "veranderen" bij vertrouwelijkheid zetten, tegenhouden bij integriteit zetten, of alleen "hacken" schrijven zonder handeling of eigenschap.
2. (R) Doel 2. De afzender vult het Van zelf in en niemand onderweg controleert het. Veelgemaakte fouten: "omdat het versleuteld moet zijn" (dat is een andere maatregel, L4.2) of "omdat de aanvaller het wachtwoord kent".
3. (T2) Doel 3. Echte klanten en nepverzoeken zien er hetzelfde uit: veel pakketjes tegelijk. Het verschil is de bedoeling, niet de vorm. Veelgemaakte fouten: "een aanval is altijd groot" of "een drukke dag komt van één afzender".
4. Eigen antwoord, geen label. Gebruik deze antwoorden voor het begin van L4.2.
