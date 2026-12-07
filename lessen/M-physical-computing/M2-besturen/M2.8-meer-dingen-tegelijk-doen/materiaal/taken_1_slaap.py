# taken_1_slaap.py: een lamp die knippert en een knop die een noodstop geeft, met sleep().
# Draai dit bestand in Thonny of met: python3 taken_1_slaap.py
# Na 7 seconden stopt de simulatie en komt er een rapport.
try:
    from microbit import *           # op de micro:bit
except ImportError:
    from sim_microbit import *       # op de computer (sim_microbit.py van les M1.1)
    import sim_microbit as sim
    from taken_wereld import Taken
    sim.zet_wereld(Taken())          # lamp, trage sensor, pomp en knop; na 7 seconden komt het rapport

pin1.write_digital(1)                # pomp aan

while True:
    display.set_pixel(0, 0, 9)       # lamp aan
    sleep(500)
    display.set_pixel(0, 0, 0)       # lamp uit
    sleep(500)
    if button_a.is_pressed():        # is de knop nu ingedrukt?
        pin1.write_digital(0)        # noodstop: pomp uit
        display.set_pixel(4, 4, 9)   # rechtsonder: het noodstoplampje
