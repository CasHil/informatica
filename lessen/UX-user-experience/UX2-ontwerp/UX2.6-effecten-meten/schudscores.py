import random

# Vul hier de cijfers in (elke groep even groot).
a = [2, 3, 3, 2, 4, 3, 2, 3, 3, 4]
b = [4, 4, 3, 5, 4, 3, 4, 4, 3, 4]
RONDES = 1000

echt = sum(b) - sum(a)
pot = a + b
vaker = 0
for ronde in range(RONDES):
    random.shuffle(pot)
    nep_a = pot[:len(a)]
    nep_b = pot[len(a):]
    if sum(nep_b) - sum(nep_a) >= echt:
        vaker = vaker + 1
print("gemiddelde A:", sum(a) / len(a))
print("gemiddelde B:", sum(b) / len(b))
print("toevalskans:", vaker / RONDES)
