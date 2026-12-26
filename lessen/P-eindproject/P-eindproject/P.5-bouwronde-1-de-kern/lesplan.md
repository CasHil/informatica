# Lesplan P.5: Eindproject 5: de kern bouwen

Negen vakjes en drie rondes. Bouw je eerst alle schermen, of één eis helemaal af? De groepen kiezen en zien wanneer er iets is wat Noor kan proberen. Bij het ene plan al na de eerste ronde, bij het andere pas op het eind. Daarna kiest elke groep zelf één eis en bouwt die van scherm tot gegevens. De les begint met een kort overleg: wat is er af, wat doe je nu en waar zit je vast?

| | |
| --- | --- |
| **Code** | P.5 |
| **Domein** | P Eindproject kern |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: in stappen bouwen volgens het eigen ontwerp), A3 (samenwerken: werk verdelen, vastleggen en samenbrengen), D1 (programmacomponenten ontwikkelen: de kern uit functies bouwen), D2 (de eigen componenten testen en een fout inperken) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; les 5 van het eindproject van 12 lessen |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.4 Eindproject 4: taken, planning en versiebeheer |
| **Volgende les** | P.6 Eindproject 6: verder bouwen en testen |
| **Voorkennis** | het takenbord uit P.4: een taak heeft één eigenaar, een klaar-als en een ronde; vastleggen met een goede boodschap en terugdraaien (P.4); een geraamte met voorlopige versies en proefgegevens (D1.19, D1.23); een functie los testen en het zoekgebied (D1.23); `import` van een bibliotheek en de punt (D1.21); `assert` (D2.3); de vijf stappen van het debuggen (D2.2); uit P.2 en P.3: eisen met acceptatiecriteria en functiekaarten per onderdeel |

**Aanname over de buren.** De groepen hebben een eisenlijst (P.2), functiekaarten (P.3) en een takenbord (P.4). De indeling in scherm, logica en gegevens volgt het ontwerp van P.3; het zijn de onderdelen van het programma, niet de drie lagen van E1.

**Het voorbeeldproduct** is de aanwezigheidslijst voor Noor uit P.4. De dunste lijn is M1, het percentage aanwezig per speler, met twee proefspelers: Mila (8 van 10) en Joep (5 van 10). Het team: Sam, Yara, Daan en Lotte.

**Het project.** Deze les levert mijlpaal 5 op, de kern draait: het geraamte draait, de eerste moet-eis werkt en elke leerling typte een eigen onderdeel. Het afteken-punt hieronder is die mijlpaal.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de dunste lijn van het eigen product **aanwijzen** (toepassen): één moet-eis die door alle onderdelen loopt, met een voorlopige versie voor wat nog niet echt is. Je laat het zien door de eis, de onderdelen en wat nog voorlopig is op het groepsblad te zetten (opdracht 3, exit-ticket vraag 1);
2. **beoordelen** of de kern klaar is (evalueren): als het acceptatiecriterium van die eis slaagt, gecontroleerd door iemand die de code niet schreef. Je laat het zien door bij een criterium dat niet slaagt te zeggen dat de kern niet klaar is, en wat je dan doet (controle 3, exit-ticket vraag 2);
3. een stand-up van twee minuten **opstellen** met drie vragen: vorige les, nu, blokkade (toepassen). Je laat het zien door elke vraag in één zin te beantwoorden (controle 4, exit-ticket vraag 3). Het bord bijwerken doet de planner in de les.

De doelen komen op slide 6, nadat de klas heeft gezien dat het in ronde 1 niet gaat om hoeveel je bouwt, maar om wanneer er iets werkt. Zeg erbij: "In P.7 laat elke groep een demo zien. Met een dunste lijn heb je dan iets wat werkt."

Dit is een bouwles: 15 minuten klassikaal, 31 minuten bouwen en 4 minuten exit-ticket. Het geraamte dat de groep samen op één scherm bouwt, is de begeleide inoefening.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de taakkaart | Schrijft een letter op |
| 0:02 | Ontdekken | 3 tot 5 | Laat drie vakjes kiezen, speelt twee plannen af | Kiest in de groep, voorspelt |
| 0:06 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:07 | Voordoen | 7 | Bouwt het geraamte, maakt één functie echt | Voorspelt wat er verandert |
| 0:11 | Controle 2 en 3 | 8 en 9 | Twee wisbordvragen | Schrijft letters op |
| 0:13 | Uitleg en controle 4 | 10 en 11 | Doet een stand-up voor | Schrijft een letter op |
| 0:15 | Bouwen, deel 1 | 12 | Loopt rond, helpt bij het delen | Opdracht 2 tot en met 5 |
| 0:29 | Samenvoegen | 13 | Zegt wie wat doet | Legt vast, deelt, haalt op |
| 0:32 | Bouwen, deel 2 | 14 | Loopt rond, tekent de kern af | Opdracht 6 en 7, vwo ook 8 |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 4 minuten, en de klas voorspelt bij elke klik.

> **Loopt de les uit?** Doe de stand-up van slide 10 in één zin en sla controle 4 over: de eerste stand-up in deel 1 is dan de controle. Doe slide 4 in drie klikken. Kort het bouwen niet in; wat niet af is, komt in het begin van P.6. Sla controle 2 en 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** "Wat hoort op elke taakkaart?" Bordjes tegelijk omhoog.

- Goed: A, één eigenaar, een klaar-als en een ronde.
- B: een lijstje, geen bord. C: schatten van uren doen we niet. D: een kaart krijgt geen cijfer.

Vraag daarna mondeling, met een naamstokje: "Wat gebeurt er als de test `assert percentage(speler) == 80` niet waar is?" Goed: een `AssertionError`. Wie "niets" zegt, denkt dat `assert` alleen kijkt; herhaal een voorbeeld uit D2.3.

Brug: "Jullie bord ligt klaar. Vandaag begint het bouwen. Waar begin je?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Wat telt in ronde 1 is wanneer er iets werkt: de dunste lijn | De termen MVP of walking skeleton |
| 1 | 7 | De dunste lijn bouw je met een geraamte, daarna één functie echt | Nieuwe Python |
| 2 | 7 en 9 | De kern is klaar als het criterium slaagt, gezien door een ander | "Bijna klaar" |
| 3 | 10 | Een stand-up: twee minuten, staand, één zin per vraag | Scrum |
| 4 | werkblad | Een eigen bestand importeer je net als `random` | `from … import`, pakketten |

Conflicten samenvoegen en vertakkingen horen niet bij deze les. Krijgt een groep toch een conflict, dan help je ter plekke.

**Slides 3 tot 5, 4 minuten.** Zeg tot slide 5 niets over geraamte of voorlopige versies.

1. Slide 3: "In dit spel hebben jullie negen vakjes, drie eisen en drie onderdelen, en drie rondes. In ronde 1 passen er drie." Elke groep kiest er in een halve minuut drie (opdracht 1). Vraag een groep met een rij en een groep met een kolom: "Waarom die drie?"
2. Slide 4: "Kan Noor na ronde 1 iets proberen bij plan A? En bij plan B?" Ja of nee op het bordje (moment 1). Klik dan door. Bij plan A werkt er pas in ronde 3 iets, bij plan B al in ronde 1.
3. Vraag voor klik 4: "Wanneer wil je horen dat je het verkeerd begrepen hebt, na ronde 1 of na ronde 3?" Een leerling legt het verschil uit.
4. Slide 5: "Bouw eerst één eis door alle onderdelen." Dat heet de dunste lijn.

**Verbinding:** het geraamte is "eerst het geraamte" uit D1.19 (een programma opdelen in functies), nu met een groep, en de kern-test is het acceptatiecriterium uit P.2 (slide 7).

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Eén klik per stand. Zeg bij elke klik de waarden hardop: "`deel` is 8 gedeeld door 10, dat is 0,8. Keer honderd is 80."

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Elk onderdeel krijgt eerst een voorlopige versie: `percentage` geeft altijd 0. Ik voer uit: Mila 0%, Joep 0%. Het draait van begin tot eind. De twee tests zijn nog rood." |
| 1 | "Nu maak ik één functie echt: `percentage`. Los getest: 80 en 50, allebei groen. Gaat het nu mis, dan zit het in deze regel." |
| 2 | "Dan het scherm: naam en procentteken. De hele lijn draait: Mila 80%, Joep 50%." |
| 3 | "Is dit de kern? Het criterium van M1: Mila met 8 van 10 toont 80%. Dat klopt, maar ik schreef het zelf. Daan voert het uit en leest het criterium. Nu is de kern klaar." |

Slotzin: "Eerst een lijn die werkt, hoe dun ook. Daarna pas breed." Vraag bij klik 3 een leerling waarom de kern pas hier klaar is. Haakt iemand af, ga dan een klik terug en laat de waarde van `deel` noemen.

**Slide 10, 1 minuut.** Doe een stand-up voor: "Vorige les: `percentage()` af en getest. Nu: `toon_percentages()`. Vast: ik wacht op de lijst van Yara." De planner houdt de tijd en zet blokkades op het bord.

**Wij doen, slide 11.** Na moment 4 schrijft de klas samen de stand-up van Yara op het bord: zij maakte vorige les de proefspelers en bouwt nu de lijst voor `gegevens.py`. Help met een vraag: "Wat weet je al van Yara's werk?" Daarna schrijft elke leerling zijn eigen stand-up (opdracht 2).

**Een eigen bestand importeren** staat op het werkblad bij opdracht 5. Zeg het alleen tegen groepen die erom vragen: "Je kent `import random`. Een eigen bestand werkt net zo: `import logica`, zonder `.py`, en het staat in dezelfde map."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga bij moment 2, 3 en 4 pas verder als ongeveer 80% het goed heeft; moment 1 is een voorspelling. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | Kan Noor na ronde 1 iets proberen bij plan A? En bij B? | A nee, B ja | voorspelling | Klik 1 laat het zien |
| 2 | 8 | Wat bouw je eerst in ronde 1? | B | 1 | Terug naar slide 4, klik 1 |
| 2b | 8 | Alle schermen van het product bouwen: is dat de dunste lijn? (ja of nee) | Nee | 1 | Vraag: "Draait er dan al iets van begin tot eind?" |
| 2c | 8 | `logica.py` is een leeg bestand. Is dat een voorlopige versie? (ja of nee) | Nee | 1 | Zeg: een voorlopige versie geeft iets terug, zoals altijd 0 |
| 3 | 9 | Wanneer is de kern klaar? | C | 2 | Terug naar slide 7, klik 3 |
| 3b | 9 | Alle functies zijn getypt, maar niemand voerde het criterium uit. Is de kern klaar? (ja of nee) | Nee | 2 | Terug naar slide 7, klik 3: Daan voert het uit |
| 4 | 11 | Welk antwoord hoort in een stand-up? | D | 3 | Schrijf samen een stand-up voor één leerling |

Wat een fout antwoord betekent:

- Moment 1, plan A "ja": de leerling ziet gegevens als iets wat Noor kan proberen.
- Moment 2, A of C: hij bouwt een heel onderdeel. D: hij bouwt het bewaren (S1) voordat de kern werkt.
- Moment 2b, ja: de leerling ziet breed bouwen als een lijn. Moment 2c, ja: hij ziet een leeg bestand als een voorlopige versie.
- Moment 3, A: hij telt regels, geen resultaat. B: hij verwart af met mooi. D: het criterium beslist, niet de docent.
- Moment 3b, ja: de leerling ziet getypt als klaar, en dat de bouwer zelf mag controleren.
- Moment 4, A of B: geen informatie voor een ander. C: eerlijk, maar zonder wat af is en wat hem tegenhoudt.

**Afteken-punt: de kern werkt (groep, rond 0:46 of begin P.6).**

1. Iemand die de functie niet bouwde, haalt op, voert de dunste lijn uit en loopt het criterium na.
2. Elke leerling heeft minstens één commit met een goede boodschap.
3. De taken van ronde 1 staan in Klaar, of in Bezig met een reden.
4. Wijs een regel aan in een functie die een ander typte: "Wat doet deze regel, en wat zegt de functiekaart?" Noteer de naam; wissel per les van leerling.

Slaagt de kern niet, dan zoekt de groep het zoekgebied met de stappen van D2.2. Dat is geen mislukking.

## Zelfstandig werken

**Slides 12 tot 14, 31 minuten.** Begin pas als moment 2 en 3 goed gingen; laat anders slide 7 (klik 0 en 1) nog eens zien. De eerste twee minuten van elk deel werkt iedereen zonder hulp; in deel 1 is dat de stand-up.

| Opdracht | Inhoud | Tijd | Deel |
| --- | --- | --- | --- |
| 2 | Stand-up in de groep | 2 minuten | 1 |
| 3 | De dunste lijn kiezen | 1 minuut | 1 |
| 4 | Het delen opzetten | 3 minuten | 1 |
| 5 | Het voorbeeld onderzoeken (a en b, 2 minuten), het eigen geraamte samen bouwen, vastleggen, delen | 8 minuten | 1 |
| | Samenvoegen: iedereen deelt, één persoon haalt op en voert uit (slide 13) | 3 minuten | |
| 6 | De eigen functie echt maken en testen | 10 minuten | 2 |
| 7 | Een ander loopt het criterium na, afteken-punt | 4 minuten | 2 |
| 8 | Welk bestand importeert welk bestand? (vwo) | 3 minuten, als opdracht 6 af is | 2 |

Deel 1 lukt alleen als het delen vooraf klaarstaat (zie Materiaal); anders kost het 10 minuten in plaats van 3. Een groep met een grote dunste lijn maakt de kern af in het begin van P.6.

Wie bij moment 2 of 3 fout zat, begint met jou aan opdracht 3. Geef geen code; wijs naar de functiekaart of het klaar-als.

Tijdbewaking:

- 0:21: help eerst wie het delen nog niet werkend heeft.
- 0:26: help eerst wie geen draaiend geraamte heeft. Meestal ontbreekt een `import`.
- 0:42: opdracht 7.
- 0:44: "Leg vast en deel. Planner, werk het bord bij."

Wat je vaak ziet, en wat je dan vraagt:

| Wat je ziet | Wat je vraagt |
| --- | --- |
| Iemand maakt meteen zijn onderdeel echt | "Draait het hele geraamte al?" |
| Drie eisen tegelijk | "Welke is de dunste lijn? De rest is voor P.6." |
| Boodschap `update` | "Wat werkt er nu?" |
| "Mijn deel werkt, de rest niet" | "Heb je alles opgehaald voordat je het uitvoerde?" |
| Delen wordt geweigerd | "Heb je eerst opgehaald?" |

**Huiswerk** (10 tot 15 minuten): de eigen taak afmaken, het bord bijwerken, de stand-up voor P.6 opschrijven en het logboek invullen. Vwo ook opdracht 8 als die niet af is. Zonder computer: de functie op papier.

## Afsluiting (exit-ticket)

**Slides 15 en 16, 4 minuten.** Eerst vastleggen en delen. Dan vier vragen op een briefje, alleen, met naam:

1. Wat is de dunste lijn van jullie product? (doel 1)
2. Het criterium van M1 slaagt niet. Is de kern klaar, en wat doe je? (doel 2)
3. Schrijf je stand-up voor P.6 in drie zinnen. (doel 3)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Heeft minder dan 80% vraag 1 goed, vraag dan in de stand-up van P.6 aan die groepen: "Wat kan jullie gebruiker nu proberen?" Heeft minder dan 80% vraag 3 goed, laat dan in P.6 eerst één goede en één zwakke stand-up horen.

Slide 16: "P.6 begint met een stand-up, en dan krijgt elke eis een test."

## Differentiatie havo/vwo

- **Havo:** de dunste lijn met het voorbeeld op het werkblad als model, en een test voor de eigen functie.
- **Vwo:** daarnaast opdracht 8: scherm roept logica aan, logica leest gegevens, nooit andersom.
- **Sneller klaar:** de volgende taak van het bord, of de extra opdracht: groen maar toch kapot.
- **Meer steun nodig:** kopieer eerst het geraamte van het werkblad en pas de namen aan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Dunste lijn | dunste lijn | Eén eis die door alle onderdelen loopt, ook als alles nog voorlopig is | M1: scherm, logica en gegevens | Alle schermen bouwen |
| Kern | kern | De dunste lijn, als het criterium slaagt en een ander het zag | Mila toont 80%, gezien door Daan | Alle functies getypt |
| Voorlopige versie | voorlopige versie | Een onderdeel dat iets van de goede soort teruggeeft, maar nog niet echt rekent | `percentage` geeft altijd 0 | Een leeg bestand |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Delen is hetzelfde als vastleggen | De ander mist het bestand na ophalen | Slide 13 | Vastleggen is voor jezelf, delen voor de groep | [Bucher e.a. (2026)](https://doi.org/10.1145/3772318.3791254), inleiding |
| Zelf controleren is genoeg (de bouwer is optimistisch over zijn eigen code) | De bouwer controleert zelf | Slide 7, klik 3 | Wie het bouwde, ziet wat hij verwacht | [Bijlsma e.a. (2021)](https://doi.org/10.1109/ICSE-SEET52601.2021.00029), par. VIII-A, punt 3 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling). Het geraamte staat erop in vier bestanden.
- Het takenbord en de planning van elke groep uit P.4.
- Een map `voorbeeld` met de vier bestanden van opdracht 5.
- **Zet het delen vooraf klaar**, op een van twee manieren:
  1. Een repository per groep, met één eerste commit erin: een README en een bestand `.gitignore` met de regel `__pycache__/`. Doe dit vóór de eerste leerling deelt: staat de map `__pycache__` al in de repository, dan helpt `.gitignore` niet meer. Bij een lege repository geeft de eerste `git pull` een foutmelding. Kies een dienst die de school toestaat (school-GitLab, GitHub, een gedeelde map met git). Zet de adressen op het groepsblad. Vraag na welke dienst de school toestaat voor accounts van leerlingen.
  2. Noodoplossing zonder dienst: één computer per groep met de repository, de typer wisselt elke 6 minuten, de anderen sturen hun bestanden via de gedeelde map van de school.
- Zet op elke computer `git config --global pull.rebase false`, anders stopt `git pull` bij uiteenlopende versies met "Need to specify how to reconcile divergent branches".
- De knopnamen voor ophalen en delen: in [GitHub Desktop](https://docs.github.com/en/desktop/working-with-your-remote-repository-on-github-or-github-enterprise/syncing-your-branch-in-github-desktop) Fetch origin, Pull origin en Push origin, in [VS Code](https://code.visualstudio.com/docs/sourcecontrol/repos-remotes) Sync Changes. Vul ze samen met de klas in bij opdracht 4.
- Python 3 op elke computer. De regel met pijltjes `^^^^` onder een `AssertionError` staat er pas vanaf Python 3.11; de laatste regel is in elke versie gelijk.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
