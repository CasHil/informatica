# Antwoorden E2.1: Wat kan er misgaan?

## Opdracht 0

**a.** (I) De bedoelde groepen:

| Groep | Gevallen | Vakterm |
| --- | --- | --- |
| iemand ziet het die het niet mag | 1 (usb-stick), 2 (open wifi) | vertrouwelijkheid |
| er is iets veranderd | 3 (4 wordt 8), 4 (trui van 1 euro) | integriteit |
| je komt er niet bij | 5 (lekkage), 6 (ticketsite) | beschikbaarheid |

Eigen groepsnamen als "meelezen", "vervalst" en "stuk" zijn goed. Groepen op een andere grond (bijvoorbeeld "met een persoon erbij" tegenover "zonder") zijn ook verdedigbaar; laat de leerling uitleggen en vraag dan: "Wat is er beschadigd?" Zo kom je bij de drie eigenschappen.

**b.** (I) In de eerste groep leest of ziet iemand iets wat hij niet mag. In de tweede is iets veranderd zonder dat het de bedoeling was. In de derde kun je er niet meer bij.

## Opdracht 1

(T1) Per geval:

| Geval | Eigenschap | Laag |
| --- | --- | --- |
| Stroomstoring, schoolnetwerk plat | beschikbaarheid | fysieke laag (de stroom is een fysiek ding) |
| Hacker verandert openingstijden | integriteit | toepassingslaag (de site zelf) |
| Programma versleutelt alle bestanden | beschikbaarheid | logische laag (het programma draait op het besturingssysteem en pakt de bestanden af) |

Bij het derde geval is toepassingslaag ook te verdedigen: het is zelf een programma. De les kiest voor logische laag omdat het schadelijke programma het besturingssysteem en de bestanden aanpakt, niet de app waar de gebruiker mee werkt. Accepteer toepassingslaag als de leerling het goed beargumenteert.

## Opdracht 2

(T1) Per geval:

| | Eigenschap | Laag | Toelichting |
| --- | --- | --- | --- |
| G | vertrouwelijkheid (belangrijkste) en beschikbaarheid (de eigenaar kan er niet meer bij) | fysieke laag | de dief pakt hardware; de gegevens zijn dan voor hem leesbaar |
| H | beschikbaarheid | logische laag | het schadelijke programma draait op het besturingssysteem; de foto's zijn er nog maar Yara komt er niet bij |
| I | beschikbaarheid | logische laag | het netwerk is verstopt, niet kapot; geen aanvaller nodig |
| J | integriteit | toepassingslaag | een getal in de app is veranderd door een fout in de app |
| K | vertrouwelijkheid | logische laag | pakketjes lopen via het nepwifi-punt en zijn daar leesbaar; het signaal zelf is niet de zwakke plek |
| L | beschikbaarheid | fysieke laag | koeling is hardware |

Veelgemaakte fouten:

- G alleen "beschikbaarheid" noemen: de dief heeft ook toegang tot de gegevens. Laat de leerling beide opschrijven en kiezen.
- I als toepassingslaag zien omdat de apps niet werken. De apps zijn in orde; de verbinding is verstopt.
- H als integriteit zien omdat bestanden "veranderd" zijn. De inhoud is niet aangepast; je komt er niet meer bij.
- J als vertrouwelijkheid omdat een leerling "in andermans account" zit. Hier verandert alleen zijn eigen saldo: integriteit.

## Opdracht 3

**a.** (T2) Open antwoord. Controleer of het geval een duidelijke eigenschap heeft, of de laag klopt en of er geen echte namen of gegevens in staan.

**b.** (T1) De ander schrijft eigenschap, laag en één zin waarom; vergelijk met de bedoeling van de maker.

**c.** (I) Een verschil komt meestal doordat het geval meer dan één eigenschap raakt. Dat is geen fout; laat beide opschrijven.

## Opdracht 4

**a.** (T2) Voorbeelden (elk ander goed antwoord is ook goed als eigenschap, laag en naam kloppen):

| Laag | Bedreiging | Eigenschap | Naam uit de les |
| --- | --- | --- | --- |
| toepassingslaag | een fout in de site laat iemand het kaartje van een ander afdrukken | vertrouwelijkheid of integriteit | misbruik van een fout |
| logische laag | bij de start van de verkoop komen zoveel bezoekers dat de site vastloopt | beschikbaarheid | overbelasting |
| fysieke laag | de laptop van de penningmeester met de gegevens wordt gestolen | vertrouwelijkheid | diefstal of verlies |

**b.** (I) Open antwoord. Een goede onderbouwing noemt wat het schoolfeest nodig heeft (bijvoorbeeld "bij de start van de verkoop moet de site het doen, dus beschikbaarheid") of wat de schade is als het misgaat. Let op: "de ergste" hangt af van de context.

**c.** (I) Voorbeeld: elke bezoeker elke keer laten inloggen met een code per sms maakt de site veiliger, maar bezoekers zonder bereik komen er niet meer in en bij veel verkeer duurt het langer: minder beschikbaar. Afweging: kies de zwaarte van het slot naar wat er te verliezen valt.

## Opdracht 5

(I) Open antwoord. Mogelijke ideeën, die in E2.2 en E2.3 terugkomen met een vakwoord: usb-stick met een wachtwoord of versleuteling (E2.2); meekijken: geen open wifi gebruiken of versleutelen (E2.2); cijfer veranderen: alleen de docent mag cijfers aanpassen, en een extra bewijs van wie je bent (E2.3); webshop valt om: meer servers, nepverkeer filteren (E2.3, firewall); virus: updates en een reservekopie (E2.3); water of brand: een reservekopie op een andere plek (E2.3).

## Opdracht 6

**a.** (R) Onloochenbaarheid: de klant kan niet ontkennen dat hij de bestelling deed. De winkel kan de bestelling met een digitale handtekening of een inlogregistratie met tijdstip bewaren.

**b.** (T1) Phishing. De vertrouwelijkheid kan geraakt worden (je bankgegevens komen bij een vreemde). Niet op de link klikken, de afzender controleren en de webshop of bank zelf openen.

## Exit-ticket

1. (T1, doel 1) Vertrouwelijkheid. (Wie het niet mag, ziet de adressen. Er is niets veranderd en de beheerder kan er nog bij.)
2. (T2, doel 2 en 3) Fysieke laag, beschikbaarheid. In één zin: "De server is hardware en is weg, dus fysieke laag; niemand komt er meer bij, dus beschikbaarheid."
3. Open, geen label; gebruik de antwoorden voor het begin van E2.2.

Veelgemaakte fouten: bij 1 "integriteit" omdat de lezer "bij iets komt waar hij niet bij hoort": er is niets veranderd. Bij 2 "logische laag" omdat het om een server gaat: een server is hardware met software erop, en het water raakt de hardware.

## Controle van de moment-antwoorden in het deck

| Moment | Slide | Goed |
| --- | --- | --- |
| 1 | 2 | A, de fysieke laag |
| 2 | 8 | B, vertrouwelijkheid |
| 3 | 10 | C, fysieke laag en beschikbaarheid |
| 4 | 12 | D, alle drie |
| 4b | 13 | B, phishing |
| 5 | 14 | beschikbaarheid, logische laag |
