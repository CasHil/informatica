# start.py: begin elk programma in thema M met deze regels.
# Op een echte micro:bit gebruikt hij de microbit-module. Op de computer gebruikt hij
# sim_microbit.py (staat in dezelfde map). Beide hebben dezelfde namen.
try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    # Alleen in de simulatie: hier stel je de wereld in.
    button_a.script([(500, 900), (1500, 1900)])   # A is ingedrukt van 500 tot 900 ms en van 1500 tot 1900 ms
    button_b.script([(1500, 2500)])               # B is ingedrukt van 1500 tot 2500 ms
    sim.stop_na = 10000                           # na 10 000 ms nagebootste tijd stopt het programma

# Hieronder begint jouw programma.
