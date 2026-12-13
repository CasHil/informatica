# G3.1, opdracht 3e tot en met 3g: alle gevallen van een eis nalopen.
# Eis: als de lift rijdt (r), is de deur dicht (d). Formule: r -> d.
# De eis is onwaar als de lift rijdt en de deur niet dicht is.


def lift_rijdt(deur_dicht, overbelast, knop):
    return knop and not overbelast


for deur_dicht in [False, True]:
    for overbelast in [False, True]:
        for knop in [False, True]:
            rijdt = lift_rijdt(deur_dicht, overbelast, knop)
            if rijdt and not deur_dicht:
                print("Tegenvoorbeeld:", deur_dicht, overbelast, knop)
