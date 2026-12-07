# regelkring.py: een kamer die op 20 graden moet blijven, met een aan/uit-regelaar.
# Draai dit bestand op de micro:bit (temperatuursensor op pin0, verwarming op pin1) of op je computer.
# Het eerste blok (tot de streep) is gegeven: het kiest tussen de echte micro:bit en de nagebootste kamer.
# In de nabootsing is 1 seconde slapen 1 minuut in de kamer, en na 60 minuten stopt het programma
# met een samenvatting.

try:
    from microbit import *
except ImportError:
    import atexit
    from sim_microbit import *
    import sim_microbit as sim
    from kamer_wereld import Kamer
    BUITEN = 10.0                          # probeer later: 4.0 (een koude dag)
    kamer = Kamer(buiten=BUITEN, start=15.0)
    sim.zet_wereld(kamer)
    sim.stop_na = 60 * 1000
    sim.stil = True
    atexit.register(kamer.samenvatting)

# ------------------------------------------------------------------------------------

DOEL = 20                                  # de temperatuur die we willen, in graden


def regel(temperatuur):
    """Krijgt de gemeten temperatuur. Geeft 1 (verwarming aan) of 0 (uit)."""
    if temperatuur < DOEL:
        return 1
    return 0


while True:
    ruw = pin0.read_analog()
    temperatuur = (ruw - 140) * 40 / 128   # de ijking uit les M1.4
    pin1.write_digital(regel(temperatuur))
    sleep(1000)
