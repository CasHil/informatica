import random

GROEP = 20         # gebruikers per versie
KANS = 0.7         # bij beide versies slaagt 70% van de gebruikers
TESTS = 200        # aantal tests met twee gelijke versies
RONDES = 300       # schudrondes per test


def toevalskans(gelukt_a, gelukt_b):
    pot = [1] * (gelukt_a + gelukt_b) + [0] * (2 * GROEP - gelukt_a - gelukt_b)
    vaker = 0
    for ronde in range(RONDES):
        random.shuffle(pot)
        if sum(pot[GROEP:]) - sum(pot[:GROEP]) >= gelukt_b - gelukt_a:
            vaker = vaker + 1
    return vaker / RONDES


alarm = 0
for test in range(TESTS):
    a = 0
    b = 0
    for gebruiker in range(GROEP):
        if random.random() < KANS:
            a = a + 1
        if random.random() < KANS:
            b = b + 1
    if toevalskans(a, b) <= 0.05:
        alarm = alarm + 1
print("tests die B beter noemden:", alarm, "van", TESTS)
