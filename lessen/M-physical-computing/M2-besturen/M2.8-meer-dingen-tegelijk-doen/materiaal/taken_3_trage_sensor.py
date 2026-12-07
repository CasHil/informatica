# taken_3_trage_sensor.py: nu heeft de sensor 750 ms nodig om te meten en wacht het programma daarop.
try:
    from microbit import *           # op de micro:bit
except ImportError:
    from sim_microbit import *       # op de computer (sim_microbit.py van les M1.1)
    import sim_microbit as sim
    from taken_wereld import Taken
    sim.zet_wereld(Taken())          # lamp, trage sensor, pomp en knop; na 7 seconden komt het rapport

KNIPPER = 500
METEN = 2000

laatste_knipper = running_time()
laatste_meting = running_time()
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
    if nu - laatste_meting >= METEN:
        sleep(750)                   # de sensor heeft 750 ms nodig
        meting = pin0.read_analog()
        laatste_meting = nu
    if button_a.is_pressed():
        pin1.write_digital(0)        # noodstop: pomp uit
        display.set_pixel(4, 4, 9)   # rechtsonder: het noodstoplampje
    sleep(10)
