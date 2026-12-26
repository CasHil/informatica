import random

kans = [0.3, 0.5, 0.7]
EPSILON = 0.2
STAP = 0.2


def beste(schatting):
    keuze = 0
    for i in range(3):
        if schatting[i] > schatting[keuze]:
            keuze = i
    return keuze


def speel(seed, rondes=100, epsilon=EPSILON, stap=STAP):
    random.seed(seed)
    schatting = [0, 0, 0]
    aantal = [0, 0, 0]
    totaal = 0
    for ronde in range(rondes):
        if random.random() < epsilon:
            keuze = random.randint(0, 2)
        else:
            keuze = beste(schatting)
        beloning = 0
        if random.random() < kans[keuze]:
            beloning = 1
        oud = schatting[keuze]
        schatting[keuze] = oud + stap * (beloning - oud)
        aantal[keuze] = aantal[keuze] + 1
        totaal = totaal + beloning
    return totaal, aantal, schatting


totaal, aantal, schatting = speel(212)
print("munten:", totaal)
print("keer getrokken:", aantal)
print("schattingen:", [round(s, 2) for s in schatting])
