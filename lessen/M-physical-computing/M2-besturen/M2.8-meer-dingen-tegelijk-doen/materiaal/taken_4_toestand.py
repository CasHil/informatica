# taken_4_toestand.py: de trage sensor zonder te wachten: het programma onthoudt in welke toestand de meting is.
try:
    from microbit import *           # op de micro:bit
except ImportError:
    from sim_microbit import *       # op de computer (sim_microbit.py van les M1.1)
    import sim_microbit as sim
    from taken_wereld import Taken
    sim.zet_wereld(Taken())          # lamp, trage sensor, pomp en knop; na 7 seconden komt het rapport

KNIPPER = 500
METEN = 2000
SENSORTIJD = 750                     # de sensor heeft 750 ms nodig

laatste_knipper = running_time()
laatste_meting = running_time()
start_meting = 0
meting_bezig = False                 # de toestand van de meting: rust of bezig
lamp_aan = False
pin1.write_digital(1)

while True:
    nu = running_time()
    if nu - laatste_knipper >= KNIPPER:
        lamp_aan = not lamp_aan
        if lamp_aan:
            display.set_pixel(0, 0, 9)
        else:
            display.set_pixel(0, 0, 0)
        laatste_knipper = nu
    if not meting_bezig and nu - laatste_meting >= METEN:
        start_meting = nu            # geef de sensor opdracht om te meten
        meting_bezig = True
    if meting_bezig and nu - start_meting >= SENSORTIJD:
        meting = pin0.read_analog()  # nu is de meting klaar
        meting_bezig = False
        laatste_meting = start_meting    # de volgende meting 2000 ms na de start van deze
    if button_a.is_pressed():
        pin1.write_digital(0)        # noodstop: pomp uit
        display.set_pixel(4, 4, 9)   # rechtsonder: het noodstoplampje
    sleep(10)
