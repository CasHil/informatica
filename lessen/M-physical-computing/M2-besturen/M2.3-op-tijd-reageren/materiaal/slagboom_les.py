# slagboom_les.py: een slagboom met een lus die elke RONDE milliseconden kijkt.
# Op de micro:bit: sleep() is dan echt wachten. Op de computer: de nagebootste micro:bit
# (zet sim_microbit.py en scenarios.py in dezelfde map als dit bestand).
try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    import scenarios
    boom = scenarios.Slagboom((6100, 18100, 30100))   # auto's komen aan op deze tijden (ms)
    sim.zet_wereld(boom)
    sim.stop_na = 40000                               # de simulatie stopt na 40 seconden
    scenarios.rapport_bij_einde(boom)                 # print de samenvatting aan het eind

RONDE = 3000    # de sleep in ms: verander dit getal

while True:
    if pin0.read_digital():
        pin1.write_digital(1)       # auto voor de boom: open
    else:
        pin1.write_digital(0)       # geen auto: dicht
    sleep(RONDE)
