# Teams tellen: hoe snel groeit het werk als er een speler bij komt?
import time


def tel_teams(scores, grens):
    """Tel de teams waarvan de scores samen hoogstens grens zijn (het lege team telt mee)."""
    totalen = [0]                          # het lege team heeft totaal 0
    for score in scores:
        nieuw = []
        for totaal in totalen:
            nieuw.append(totaal + score)   # elk bestaand team, met deze speler erbij
        totalen = totalen + nieuw          # de oude teams blijven bestaan
    aantal = 0
    for totaal in totalen:
        if totaal <= grens:
            aantal = aantal + 1
    return aantal


for n in range(12, 22):                    # draai n = 25 NIET: dan loopt het geheugen vol
    scores = [3 + (i * 5) % 7 for i in range(n)]
    begin = time.perf_counter()
    gevonden = tel_teams(scores, 25)
    seconden = time.perf_counter() - begin
    print(n, 2 ** n, gevonden, round(seconden, 3))
