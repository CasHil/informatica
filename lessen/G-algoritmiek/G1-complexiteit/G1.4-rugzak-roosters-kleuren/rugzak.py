# Rugzak: alle mogelijkheden proberen (G1.4, opdracht 6).
# Draai dit bestand en kijk hoe de tijd groeit als er voorwerpen bij komen.
import time

gewichten_alles = [4, 3, 2, 3, 2, 1, 1, 2] * 3   # de acht voorwerpen van de les, herhaald
waarden_alles = [9, 7, 5, 8, 6, 4, 5, 3] * 3
MAXIMUM = 10


def controleer(keuze, gewichten, waarden):
    gewicht = 0
    waarde = 0
    for i in range(len(keuze)):
        if keuze[i] == 1:
            gewicht = gewicht + gewichten[i]
            waarde = waarde + waarden[i]
    if gewicht > MAXIMUM:
        return -1
    return waarde


def beste_rugzak(n):
    gewichten = gewichten_alles[:n]
    waarden = waarden_alles[:n]
    beste = 0
    for getal in range(2 ** n):          # elk getal is één mogelijke rugzak
        keuze = []
        for i in range(n):
            keuze.append(getal // 2 ** i % 2)   # 1: mee, 0: niet mee
        waarde = controleer(keuze, gewichten, waarden)
        if waarde > beste:
            beste = waarde
    return beste


for n in [10, 12, 14, 16, 18]:
    begin = time.perf_counter()
    beste = beste_rugzak(n)
    duur = time.perf_counter() - begin
    print(n, "voorwerpen:", 2 ** n, "rugzakken, beste", beste, "punten,", round(duur, 3), "seconden")
