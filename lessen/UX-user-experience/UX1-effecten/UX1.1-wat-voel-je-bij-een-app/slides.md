---
theme: ../../../../../slidev-brand/theme
addons:
  - ../../../addon
title: "UX1.1 Wat voel je bij een app?"
info: Informatica havo/vwo, keuzethema User experience, subdomein UX1 Effecten.
layout: cover
transition: fade
---

# Wat voel je bij een app?

User experience

<!--
Les UX1.1, eerste les van het keuzethema User experience. Vorige les: geen (keuzethema's komen na de kern). Volgende les: UX1.2 (drie soorten effect).
Klaarleggen: wisbordjes en stiften, werkblad UX1.1 (één per leerling), exit-tickets.
-->

---
clicks: 1
---

# Een app zegt alleen "Fout 409". Wat blijft onbeantwoord?

<Keuze :opties="['Wat kan ik hier doen?', 'Wat als ik iets fout doe?', 'Wat gebeurt er nu?', 'Niets: dat is de fout van de gebruiker']" :goed="1" />

<!--
VOORKENNIS (0:00 tot 0:04), CONTROLE 1. Ophalen uit F1.1: de drie vragen van een gebruiker.
Iedereen schrijft een letter, op mijn teken tegelijk omhoog. Daarna pas klikken.
Goed: B. Wie D kiest, ziet een fout van het ontwerp nog als fout van de gebruiker (F1.1 stap 1): terug naar de deur.
Wie A of C kiest, kent de drie vragen niet meer: pak de kaart van F1.1 erbij.
Brug: "Een app kan alle drie de vragen goed beantwoorden en toch rot voelen. Daar gaat dit thema over."
-->

---

# Welke app voelt prettiger?

<TweeApps :vast="0" />

Schrijf A of B op je wisbordje.

<!--
ONTDEKKEN (0:04 tot 0:06). Beide apps zijn verzonnen. Je reserveert een fiets voor morgen.
Geef 20 seconden om te kijken, dan tegelijk omhoog. Ik tel de verdeling op het bord en zeg niets over het waarom.
Er is geen goed antwoord. Vraag hooguit: "Wie twijfelt?"
-->

---

# Allebei werken even goed. Toch voelt het anders

| | App A | App B |
| --- | --- | --- |
| Schermen tot een fiets | 3 | 3 |
| Tikken | 2 | 2 |
| Foutmelding zegt wat te doen | ja | ja |

<!--
ONTDEKKEN (0:06 tot 0:07). Laat zien dat bruikbaarheid gelijk is (verzonnen testgegevens): beide apps scoren op de drie vragen van F1.1 even goed.
Vraag: "Als ze even goed werken, waarom koos de klas dan toch verschillend?" Laat ze het voelen zonder antwoord.
Volgende slide: samen door de twee apps lopen.
-->

---
clicks: 6
---

# Wat is er anders aan de twee apps?

<TweeApps />

<!--
ONTDEKKEN (0:07 tot 0:14). Eén klik per scherm. Klik 1: foutscherm. Klik 2: klaarscherm.
Stop na klik 2 en geef twee minuten: in tweetallen opschrijven wat er anders is, in eigen woorden (werkblad opdracht 1). Loop rond.
Dan klik 3 tot 6: de vier verschillen lichten op. Per klik vraag ik eerst "Wat voel je hierbij?" en laat twee leerlingen een woord geven (vriendelijk, streng, snel, koud, speels).
Zeg nog niet "ontwerpkeuze" of "effect": dat is de volgende slide.
-->

---
layout: statement
---

# Elke ontwerpkeuze heeft een <Marker>effect</Marker>

Ontwerpkeuze: wat de ontwerper besloot. Effect: wat het met jou doet.

<!--
NAAM GEVEN (0:14 tot 0:15). De leerlingen hebben net vier ontwerpkeuzes gevonden en bij elke een gevoel gezegd.
Nu krijgt het die twee namen. Laat de klas bij elk van de vier verschillen nog eens zeggen: keuze, effect.
-->

---
clicks: 3
---

# Na deze les kun je drie dingen

<Stagger :at="1">

- Uitleggen waarom gelijke apps anders voelen
- Bij een scherm keuze en effect noemen
- Bij een gewenst gevoel een keuze kiezen

</Stagger>

<!--
DOELEN (0:15 tot 0:16). Bewust na het ontdekken: de klas heeft het idee al zelf gevonden.
Waarom dit ertoe doet: alles wat je in een app ziet, is door iemand gekozen. Wie dat ziet, snapt waarom een app jou iets laat voelen, en kan het zelf ontwerpen.
-->

---
layout: default
class: cols-2-slide
clicks: 1
---

# Bruikbaar is niet hetzelfde als prettig

<div class="cols-2">
<div>

**Bruikbaarheid**

Lukt het mij, snel en zonder fouten?

</div>
<div v-click>

**Gebruikerservaring**

Wat doet het met mij?

</div>
</div>

<!--
UITLEG stap 1 (0:16 tot 0:19). Eén nieuw idee: gebruikerservaring is meer dan bruikbaarheid.
Links is F1: de drie vragen. Klik, rechts: de gebruikerservaring, in het Engels user experience, afgekort UX.
Bruikbaarheid zit er in. Maar ook hoe je je voelt, wat je ervan vindt, wat je ernaar wilt doen.
Nog niet erbij: de soorten effect. Dat is de volgende les.
-->

---
clicks: 1
---

# Welke klacht gaat over gebruikerservaring, niet over bruikbaarheid?

<Keuze :opties="['Alles werkt, maar het voelt koud en streng', 'Ik vind de knop niet', 'Het kost me zeven stappen', 'Ik zie niet of het gelukt is']" :goed="0" />

<!--
CONTROLE 2 (0:19 tot 0:20). Doel 1. Wisbordjes, tegelijk omhoog.
Goed: A. B, C en D zijn bruikbaarheidsproblemen: vinden, kosten, feedback (F1).
Wie B, C of D kiest: vraag "Kon je je doel bereiken?" Bij A kon dat wel, en toch is er iets.
Minder dan 80% goed: nog twee klachten op het bord ("Ik word nerveus van de rode melding", "Ik kan Opslaan niet vinden") en laat de klas sorteren.
-->

---
clicks: 1
---

# Begin bij het gevoel dat je wilt

Confetti na een spelletje: feestelijk.

Confetti na het betalen van je boete:

<span v-click><Marker>vreemd, bijna spottend</Marker></span>

<!--
UITLEG stap 2 (0:20 tot 0:23). Eén nieuw idee: een ontwerper begint niet bij de kleur maar bij het gevoel dat bij het doel van de app past, en kiest daar keuzes bij.
Voor de klik: "Wat voel je bij confetti na een boete?" Laat de klas eerst antwoorden.
Dezelfde keuze, andere app, ander effect. De ontwerper vraagt dus eerst: wat wil ik dat de gebruiker voelt, bij wie, en bij welke taak?
-->

---
clicks: 1
---

# Een bank-app wil rust en veiligheid uitstralen. Wat past?

<Keuze :opties="['Felle kleuren en bewegende plaatjes', 'Een grapje in elke melding', 'Een geluid bij elke tik', 'Rustige kleuren en kalme woorden']" :goed="3" />

<!--
CONTROLE 3 (0:23 tot 0:24). Doel 3. Wisbordjes, tegelijk omhoog.
Goed: D. Wie A, B of C kiest, kiest "leuk" terwijl het doel "rustig en veilig" is. Vraag: "Wat voel je als je geld overmaakt en de app maakt een grapje?"
Zeg erbij dat ik dit een verwachting noem: ik weet niet zeker of rust ook echt ontstaat. Dat komt zo bij het voordoen.
Minder dan 80% goed: terug naar de boete: eerst het gevoel, dan de keuze.
-->

---
clicks: 4
---

# Hardop: wat doet de confetti van Pot?

<Keten :rijen="[
  { kop: 'Ontwerpkeuze', tekst: 'Na elke storting komt confetti en staat er: Goed bezig, Daan!' },
  { kop: 'Effect', tekst: 'Je voelt je even beloond. Een kleine stap voelt als een succes.' },
  { kop: 'Bij wie', tekst: 'Werkt bij wie net begint. Wie al jaren spaart, vindt het misschien kinderachtig.' },
  { kop: 'Verwachting', tekst: 'Ik verwacht dat beginners zich beloond voelen. Of het klopt, weet ik pas als ik het vraag.' },
]" />

<!--
VOORDOEN, hardop denken (0:24 tot 0:28). Pot is een verzonnen spaarapp. Eén klik per denkstap.
Klik 1: "Eerst wat de ontwerper koos. Ik schrijf het op als een feit, zonder oordeel: confetti na elke storting."
Klik 2: "Nu het effect: wat doet dit met mij? Ik voel me even beloond. Ik schrijf een gevoel op, geen oordeel als 'leuk' of 'stom'."
Klik 3: "Bij wie? Bij Daan die net begint wel. Bij iemand die al jaren elke week spaart misschien niet. Het effect hangt dus af van de persoon."
Klik 4: "Ik schrijf het als verwachting op, niet als feit: ik verwacht dat. Want ik heb het niet getoetst." (F2.2: toetsbaar.)
-->

---
clicks: 3
---

# Wij nu: wat doet de melding van Plantje?

<Keten :vooraf="1" :rijen="[
  { kop: 'Ontwerpkeuze', tekst: 'De melding zegt: Je ficus heeft dorst en rekent op jou.' },
  { kop: 'Effect', tekst: 'Je voelt je verantwoordelijk, misschien een beetje schuldig.' },
  { kop: 'Bij wie', tekst: 'Past bij wie graag zorgt. Wie het kinderachtig vindt, zet meldingen uit.' },
  { kop: 'Verwachting', tekst: 'Ik verwacht dat zorgzame gebruikers vaker water geven. Toetsen kan met een vergelijking.' },
]" />

<!--
BEGELEIDE INOEFENING en CONTROLE 4 (0:28 tot 0:32). Wij doen. Plantje is een verzonnen app voor kamerplanten.
Voor klik 1: iedereen schrijft het effect in één zin op het wisbordje en steekt op. Ik loop langs en kies twee verschillende antwoorden (schuldig, zorgzaam, geïrriteerd) om te laten zien dat het effect per persoon verschilt.
Klik 1: het voorbeeldantwoord. Dan zelfde werkwijze voor "bij wie" (klik 2), alleen mondeling. Klik 3: de verwachting.
Wie een oordeel opschrijft ("irritant", "leuk") in plaats van een gevoel: vraag "Wat voel je dan precies?"
Minder dan 80% heeft een effect dat past bij de keuze: nog een melding op het bord ("Je plant is vandaag blij").
-->

---
clicks: 1
---

# Welke zin zegt ontwerpkeuze én effect?

<Keuze :opties="['De app is stom', 'De knop is groot en groen', 'Een grote groene knop met Klaar geeft een gevoel van succes', 'Ik voel me blij']" :goed="2" />

<!--
CONTROLE 5 (0:32 tot 0:33). Doel 2. Wisbordjes, tegelijk omhoog.
Goed: C. A is een oordeel zonder keuze of effect. B is alleen een keuze. D is alleen een effect.
Minder dan 80% goed: werkblad opdracht 2 samen beginnen voor ik ze loslaat.
Alleen doorgaan naar zelfstandig werken als controle 3, 4 en 5 goed gingen.
-->

---

# Nu jij: werk alleen verder op het werkblad

- Havo: opdracht 2 en 3
- Vwo: opdracht 3 en 4
- Klaar? Opdracht 5 is huiswerk

<Timer :minuten="12" />

<!--
ZELFSTANDIG WERKEN (0:33 tot 0:45). Alleen starten als controle 3, 4 en 5 goed gingen.
Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Havo: opdracht 2 (3 minuten) en 3 (5 minuten). Vwo: opdracht 3 (5 minuten) en 4 (5 minuten).
Opdracht 5 is huiswerk voor iedereen, ongeveer 10 minuten.
-->

---

# Laat zien wat je meeneemt

1. Twee apps zijn even bruikbaar maar voelen anders. Hoe kan dat?
2. Noem een keuze uit een app van jou, plus het effect
3. Een mediteer-app wil rust. Noem één keuze
4. Wat snap je nog niet?

<!--
EXIT-TICKET (0:45 tot 0:49). Op een briefje, naam erop, inleveren bij de deur. Vraag 1 toetst doel 1, vraag 2 doel 2, vraag 3 doel 3.
Antwoorden in antwoorden.md. Na de les sorteer ik op vraag 2: een antwoord als "de app is leuk" is een oordeel, geen keuze met effect. Dat bepaalt de start van UX1.2.
-->

---
layout: end
---

# Je voelt iets. En wat doe je dan?

Volgende les: denken, doen en voelen

<!--
AFSLUITING (0:49 tot 0:50). Vooruitblik op UX1.2: een ontwerpkeuze doet meer dan alleen een gevoel geven.
Wat je voelt, beïnvloedt wat je denkt en wat je doet. In UX1.2 ordenen we die effecten in drie soorten.
-->
