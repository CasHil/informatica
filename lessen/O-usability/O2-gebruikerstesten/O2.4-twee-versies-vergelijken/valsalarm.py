import random

GROEP = 20
KANS = 0.7
TESTS = 200
RONDES = 1000

def toevalskans(gelukt_a, gelukt_b):
    pot = [1] * (gelukt_a + gelukt_b) + [0] * (2 * GROEP - gelukt_a - gelukt_b)
    vaker = 0
    for ronde in range(RONDES):
        random.shuffle(pot)
        a = sum(pot[:GROEP])
        b = sum(pot[GROEP:])
        if b - a >= gelukt_b - gelukt_a:
            vaker = vaker + 1
    return vaker / RONDES

alarm = 0
for test in range(TESTS):
    gelukt_a = 0
    gelukt_b = 0
    for gebruiker in range(GROEP):
        if random.random() < KANS:
            gelukt_a = gelukt_a + 1
        if random.random() < KANS:
            gelukt_b = gelukt_b + 1
    if gelukt_b > gelukt_a and toevalskans(gelukt_a, gelukt_b) <= 0.05:
        alarm = alarm + 1
print("vals alarm:", alarm, "van", TESTS)
