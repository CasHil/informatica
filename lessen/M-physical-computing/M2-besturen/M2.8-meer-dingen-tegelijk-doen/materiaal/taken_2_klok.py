# taken_2_klok.py: dezelfde taken, nu met een eigen klok per taak (zonder lange sleep).
# Taken: de lamp knippert elke 500 ms, elke 2000 ms een meting, de knop wordt steeds bekeken.
try:
    from microbit import *           # op de micro:bit
except ImportError:
    from sim_microbit import *       # op de computer (sim_microbit.py van les M1.1)
    import sim_microbit as sim
    from taken_wereld import Taken
    sim.zet_wereld(Taken())          # lamp, trage sensor, pomp en knop; na 7 seconden komt het rapport

KNIPPER = 500                        # ms tussen twee keer omwisselen
METEN = 2000                         # ms tussen twee metingen

laatste_knipper = running_time()
laatste_meting = running_time()
lamp_aan = False
pin1.write_digital(1)                # pomp aan

while True:
    nu = running_time()
    if nu - laatste_knipper >= KNIPPER:
        lamp_aan = not lamp_aan
        if lamp_aan:
            display.set_pixel(0, 0, 9)
        else:
            display.set_pixel(0, 0, 0)
        laatste_knipper = nu
    if nu - laatste_meting >= METEN:
        meting = pin0.read_analog()
        laatste_meting = nu
    if button_a.is_pressed():
        pin1.write_digital(0)        # noodstop: pomp uit
        display.set_pixel(4, 4, 9)   # rechtsonder: het noodstoplampje
    sleep(10)                        # een korte pauze, de ronde duurt ongeveer 10 ms
