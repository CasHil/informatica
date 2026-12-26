import random

GROEP = 20
GELUKT_A = 12
GELUKT_B = 16
RONDES = 1000

pot = [1] * (GELUKT_A + GELUKT_B) + [0] * (2 * GROEP - GELUKT_A - GELUKT_B)
vaker = 0
for ronde in range(RONDES):
    random.shuffle(pot)
    a = sum(pot[:GROEP])
    b = sum(pot[GROEP:])
    if b - a >= GELUKT_B - GELUKT_A:
        vaker = vaker + 1
print("toevalskans:", vaker / RONDES)
