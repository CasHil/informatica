# microbit_kamer.py: de nagebootste kamer van regelaar.py, nu op een echte micro:bit.
# Je hebt alleen de micro:bit zelf nodig, geen sensor en geen verwarming.
# De micro:bit rekent de kamer uit en tekent de temperatuur op de 25 ledjes:
#   het middelste rijtje ledjes (zwak) is het doel van 20 graden,
#   elk rijtje erboven of eronder is een halve graad meer of minder,
#   elke kolom is een meetmoment van 3 minuten; de nieuwste kolom is rechts.
# Knop A: KP kleiner (en opnieuw beginnen). Knop B: KP groter (en opnieuw beginnen).
# In de Mu-editor laat de knop Plotter de temperatuur en het vermogen als lijnen zien.
#
# Op de computer draait dit bestand met de nagebootste micro:bit sim_microbit.py (uit les M1.1,
# zet hem in dezelfde map). Dan lopen de knoppen volgens een script en komen de ledjes als tekst
# in beeld; het programma stopt vanzelf na 30 seconden nagebootste tijd.
#
# nakijken: dit bestand is gemaakt zonder een echte micro:bit. Alles wat hieronder staat
# (display.set_pixel, button_a.was_pressed, print van een tuple voor de plotter)
# is uit de MicroPython-documentatie van de micro:bit, maar niet op een echt bordje
# geprobeerd. Gebruik geen f-strings: oudere MicroPython-versies kennen ze niet.
try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    sim.stil = True                       # alleen het scrollen en de plotterregels op het scherm
    sim.stop_na = 30000                   # na 30 seconden nagebootste tijd stopt het programma
    button_b.script([(8000, 8100)])       # B wordt ingedrukt op 8 s: KP wordt groter
    import atexit
    atexit.register(lambda: print("\n".join("".join(str(c) if c else "." for c in rij) for rij in display.pixels)))

DOEL = 20
BUITEN = 10
KPS = [5, 10, 20, 40, 100, 400]


def regel(meting, kp):
    """Dezelfde proportionele regelaar als in regelaar.py."""
    afwijking = DOEL - meting
    vermogen = kp * afwijking
    if vermogen > 100:
        vermogen = 100
    if vermogen < 0:
        vermogen = 0
    return vermogen


def rij_voor(temperatuur):
    """Rij 0 (boven) is 21 graden of meer, rij 2 is 20 graden, rij 4 is 19 graden of minder."""
    rij = 2 - round((temperatuur - DOEL) / 0.5)
    if rij < 0:
        rij = 0
    if rij > 4:
        rij = 4
    return int(rij)


def teken(punten):
    display.clear()
    for x in range(5):
        display.set_pixel(x, 2, 2)                   # het doel, zwak
    for x in range(len(punten)):
        display.set_pixel(5 - len(punten) + x, rij_voor(punten[x]), 9)


keuze = 3              # KPS[3] is 40
while True:
    kp = KPS[keuze]
    display.scroll("KP " + str(kp))
    temperatuur = 15.0
    echt = 0.0
    punten = []
    opnieuw = False
    for minuut in range(1, 61):
        gevraagd = regel(temperatuur, kp)
        echt = echt + 0.1 * (gevraagd - echt)
        temperatuur = temperatuur + 0.01 * echt - 0.03 * (temperatuur - BUITEN)
        print((temperatuur, gevraagd))               # voor de plotter in Mu
        if minuut % 3 == 0:
            punten.append(temperatuur)
            punten = punten[-5:]
            teken(punten)
        sleep(100)                                   # 1 minuut nagebootst is 0,1 seconde echt
        if button_a.was_pressed():
            keuze = max(0, keuze - 1)
            opnieuw = True
        if button_b.was_pressed():
            keuze = min(len(KPS) - 1, keuze + 1)
            opnieuw = True
        if opnieuw:
            break
    if not opnieuw:
        display.scroll("fout " + str(round(DOEL - temperatuur, 1)))
        sleep(1500)
