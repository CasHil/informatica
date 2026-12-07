import random

# Vul hier de uitkomsten van de test in.
GROEP = 20         # gebruikers per versie
GELUKT_A = 12      # hoeveel er bij versie A slaagden
GELUKT_B = 16      # hoeveel er bij versie B slaagden
RONDES = 1000      # hoe vaak we de pot schudden

pot = [1] * (GELUKT_A + GELUKT_B) + [0] * (2 * GROEP - GELUKT_A - GELUKT_B)
vaker = 0
for ronde in range(RONDES):
    random.shuffle(pot)
    a = sum(pot[:GROEP])
    b = sum(pot[GROEP:])
    if b - a >= GELUKT_B - GELUKT_A:
        vaker = vaker + 1
print("toevalskans:", vaker / RONDES)
