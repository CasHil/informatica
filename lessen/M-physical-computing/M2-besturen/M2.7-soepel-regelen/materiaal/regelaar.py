# regelaar.py: een kamer met een verwarming, geregeld door jouw functie regel().
# Draai dit bestand in Thonny of met: python3 regelaar.py
# Alleen het eerste deel (tot de streep) is voor jou. Het tweede deel is de nagebootste kamer.
#
# Zelfde regelaar als in les M2.2, met twee verschillen: regel() geeft nu een vermogen van 0 tot 100
# terug in plaats van 1 of 0, en de kamer rekent in minuten (een stap is een minuut) zonder micro:bit.
# Op een micro:bit (of met sim_microbit.py uit M1.1) zou de lus zo gaan:
#     pin1.write_analog(round(regel(temperatuur) * 1023 / 100))     # 0 tot 100 procent wordt 0 tot 1023
#     sleep(1000)                                                    # 1 seconde is 1 minuut in de kamer van M2.2
# Hier meet de regelaar de temperatuur direct (op meer decimalen dan de sensor van M1.4 geeft),
# zodat de getallen in de les altijd hetzelfde zijn. Dezelfde kamer als in M2.2 (kamer_wereld.py).

DOEL = 20          # de temperatuur die we willen, in graden Celsius
KP = 40            # procent vermogen per graad afwijking


def regel(meting):
    """Krijgt de gemeten temperatuur, geeft het vermogen van de verwarming (0 tot 100)."""
    afwijking = DOEL - meting
    vermogen = KP * afwijking
    if vermogen > 100:
        vermogen = 100
    if vermogen < 0:
        vermogen = 0
    return vermogen


# ------------------------------------------------------------------------------------
# De nagebootste kamer. Hier hoef je niets te veranderen.
#   De verwarming warmt langzaam op (traagheid): het echte vermogen volgt het gevraagde.
#   De kamer verliest warmte aan buiten (10 graden), meer naarmate het binnen warmer is.
# Elke stap is een minuut.

BUITEN = 10
START = 15.0


def simuleer(regelaar, minuten=60, start=START):
    temperatuur = start
    echt = 0.0         # het vermogen dat de verwarming nu echt levert
    reeks = []
    for minuut in range(1, minuten + 1):
        gevraagd = regelaar(temperatuur)
        echt = echt + 0.1 * (gevraagd - echt)
        temperatuur = temperatuur + 0.01 * echt - 0.03 * (temperatuur - BUITEN)
        reeks.append((minuut, temperatuur, gevraagd))
    return reeks


def aan_uit(meting):
    """De aan/uit-regeling van les M2.2: vol vermogen onder het doel, anders uit."""
    if meting < DOEL:
        return 100
    return 0


def teken(reeks, elke=3):
    """Tekent temperatuur (*) en doel (|) per minuut, met het gevraagde vermogen erachter."""
    for minuut, temperatuur, gevraagd in reeks:
        if minuut % elke != 0:
            continue
        kolom = round((temperatuur - 14) * 5)          # 14 graden links, 24 graden rechts
        kolom = max(0, min(50, kolom))
        regel_tekst = [" "] * 51
        regel_tekst[(DOEL - 14) * 5] = "|"
        regel_tekst[kolom] = "*"
        print(f"{minuut:3d} min {temperatuur:5.1f} gr {''.join(regel_tekst)} {gevraagd:5.1f}%")


def samenvatting(reeks):
    temperaturen = [t for _, t, _ in reeks]
    eind = temperaturen[-1]
    omschakelingen = 0
    for i in range(1, len(reeks)):
        if (reeks[i][2] == 0) != (reeks[i - 1][2] == 0):
            omschakelingen += 1
    print(f"hoogste temperatuur: {max(temperaturen):.1f}")
    print(f"laagste na minuut 20: {min(temperaturen[20:]):.1f}")
    print(f"na 60 minuten: {eind:.1f} (afwijking {DOEL - eind:.1f})")
    print(f"verwarming aan of uit gezet: {omschakelingen} keer")


if __name__ == "__main__":
    print("--- aan/uit ---")
    uitkomst = simuleer(aan_uit)
    teken(uitkomst)
    samenvatting(uitkomst)
    print()
    print(f"--- proportioneel, KP = {KP} ---")
    uitkomst = simuleer(regel)
    teken(uitkomst)
    samenvatting(uitkomst)
