"""sim_microbit: een nagebootste micro:bit voor lessen zonder hardware (thema M).

Gebruik: zet dit bestand naast je programma en begin je programma zo.

    try:
        from microbit import *          # op de echte micro:bit
    except ImportError:
        from sim_microbit import *      # op de computer (Thonny, IDLE, terminal)

Dezelfde namen als de microbit-module: sleep, running_time, button_a, button_b,
display, Image, temperature, accelerometer, pin0, pin1, pin2, music.
(nakijken: of de namen en de bereiken kloppen met de MicroPython-documentatie
van de micro:bit, microbit-micropython.readthedocs.io, voor jouw type micro:bit)

Wat anders is dan de echte micro:bit
  * De tijd is nagebootst. sleep(100) wacht niet echt, de klok loopt 100 ms door.
    Elke run is daardoor precies hetzelfde. Wil je echt wachten: sim.echte_tijd = True.
  * Een programma met while True: stopt vanzelf na sim.stop_na ms nagebootste tijd
    (standaard 10 000 ms) met de melding "simulatie klaar".
  * Vergeet je sleep() in een lus, dan loopt de klok toch door: elke 200 aanroepen van een
    sensor of het display zonder sleep() tellen als 1 ms. Het programma blijft dus nooit hangen.
  * De wereld (temperatuur, licht, pinnen) stel je in via de module zelf, als `sim`.
  * Het display en de pinnen schrijven een regel naar het scherm, alleen als er iets verandert.

De wereld instellen (alles optioneel; een getal of een functie van de tijd in ms)

    import sim_microbit as sim
    sim.wereld.temperatuur = 21                    # vast
    sim.wereld.licht = lambda t: 200 - t // 50     # wordt langzaam donkerder
    sim.wereld.pin[0] = lambda t: 512              # wat pin0.read_analog() geeft
    sim.wereld.versnelling = (0, 0, -1024)         # x, y, z in milli-g
    button_a.script([(1000, 1400), (3000, 3100)])  # ingedrukt van-tot, in ms
    sim.stop_na = 5000

Een proces koppelen (voor M2): sim.zet_wereld(proces), met een object dat stap(ms),
analoog(pin) en digitaal_schrijf(pin, waarde) heeft.
"""

__all__ = ["sleep", "running_time", "button_a", "button_b", "display", "Image", "temperature",
           "accelerometer", "pin0", "pin1", "pin2", "music"]


class SimKlaar(SystemExit):
    """Wordt opgeroepen als de nagebootste tijd om is. Een SystemExit: het programma stopt netjes."""


nu = 0                  # nagebootste tijd in ms
stop_na = 10_000        # nagebootste tijd waarna het programma stopt
echte_tijd = False      # True: sleep wacht ook echt
stil = False            # True: geen regels naar het scherm
logboek = []            # alles wat er gebeurde, als (tijd, onderdeel, tekst)
_laatste = {}           # laatste tekst per onderdeel, om herhaling te voorkomen
_aanroepen = 0          # aanroepen sinds de laatste sleep(), zie _aanroep()


def _waarde(w, standaard=0):
    """Een instelling is een getal of een functie van de tijd."""
    if w is None:
        return standaard
    return w(nu) if callable(w) else w


class _Wereld:
    """De buitenwereld: wat de sensoren voelen."""

    def __init__(self):
        self.temperatuur = 20           # graden Celsius
        self.licht = 128                # 0 (donker) tot 255 (fel)
        self.versnelling = (0, 0, -1024)  # x, y, z in milli-g
        self.pin = {0: 0, 1: 0, 2: 0}   # analoge waarde (0 tot 1023) per pin
        self.proces = None              # optioneel: een object met stap(ms), zie hieronder


wereld = _Wereld()


def zet_wereld(proces):
    """Koppel een proces (kamer, plantenbak, ...) aan de pinnen. Het proces heeft
    stap(ms), analoog(pin) en digitaal_schrijf(pin, waarde); optioneel
    digitaal_lees(pin), analoog_schrijf(pin, waarde) en het attribuut temperatuur."""
    wereld.proces = proces


def _log(onderdeel, tekst):
    logboek.append((nu, onderdeel, tekst))
    if _laatste.get(onderdeel) == tekst:
        return
    _laatste[onderdeel] = tekst
    if not stil:
        print(f"[{nu:6d} ms] {onderdeel}: {tekst}")


def _aanroep():
    """Een lus zonder sleep() zou in de simulatie eeuwig duren, want de klok staat stil.
    Daarom telt elke 200 aanroepen zonder sleep() als 1 ms."""
    global _aanroepen
    _aanroepen += 1
    if _aanroepen >= 200:
        _aanroepen = 0
        sleep(1)


def running_time():
    """Aantal ms sinds het begin."""
    return nu


def sleep(ms):
    """Wacht ms milliseconden. In de simulatie loopt alleen de klok door."""
    global nu, _aanroepen
    _aanroepen = 0
    ms = int(ms)
    if ms < 0:
        raise ValueError("sleep() wil geen negatief aantal ms")
    if nu + ms > stop_na:
        nu = stop_na
        print(f"[{nu:6d} ms] simulatie klaar (sim.stop_na = {stop_na} ms)")
        raise SimKlaar(0)
    if echte_tijd:
        import time
        time.sleep(ms / 1000)
    rest = ms
    while rest > 0:
        d = min(10, rest)
        nu += d
        rest -= d
        if wereld.proces is not None:
            wereld.proces.stap(d)


def werk(ms):
    """Het programma is ms ms aan het rekenen. In de simulatie: de tijd loopt door."""
    sleep(ms)


class _Knop:
    def __init__(self, naam):
        self.naam = naam
        self._script = []
        self._gezien = -1
        self._presses = 0

    def script(self, intervallen):
        """Bepaal wanneer de knop ingedrukt is: een lijst van (van, tot) in ms."""
        self._script = list(intervallen)
        self._gezien = -1
        self._presses = 0

    def is_pressed(self):
        _aanroep()
        return any(b <= nu < e for b, e in self._script)

    def was_pressed(self):
        """True als de knop sinds de vorige aanroep is ingedrukt."""
        _aanroep()
        nieuw = any(self._gezien < b <= nu for b, e in self._script)
        self._gezien = nu
        return nieuw

    def get_presses(self):
        _aanroep()
        n = sum(1 for b, e in self._script if self._gezien < b <= nu)
        self._gezien = nu
        return n


button_a = _Knop("A")
button_b = _Knop("B")


class Image:
    """Een plaatje van 5 bij 5 lampjes (helderheid 0 tot 9). Image('90009:09090:...')."""

    def __init__(self, tekst="00000:00000:00000:00000:00000", naam=None):
        rijen = tekst.split(":")
        self.rijen = [[int(c) for c in rij] for rij in rijen]
        self.naam = naam or tekst

    def __str__(self):
        return "\n".join("".join(".:+*#"[min(4, (c + 1) // 2)] if c else "." for c in r) for r in self.rijen)


Image.HEART = Image("09090:99999:99999:09990:00900", "HEART")
Image.HAPPY = Image("00000:09090:00000:90009:09990", "HAPPY")
Image.SAD = Image("00000:09090:00000:09990:90009", "SAD")
Image.YES = Image("00000:00009:00090:90900:09000", "YES")
Image.NO = Image("90009:09090:00900:09090:90009", "NO")
Image.ARROW_N = Image("00900:09990:90909:00900:00900", "ARROW_N")


class _Display:
    def __init__(self):
        self.pixels = [[0] * 5 for _ in range(5)]

    def _toon(self, wat):
        _aanroep()
        for naam in [n for n in _laatste if n.startswith("pixel(")]:
            del _laatste[naam]
        _log("display", wat)

    def show(self, wat, delay=400, wait=True, loop=False, clear=False):
        if isinstance(wat, Image):
            self.pixels = [r[:] for r in wat.rijen]
            self._toon(f"{wat.naam}")
        else:
            self._toon(f"toont {wat!r}")

    def scroll(self, tekst, delay=150, wait=True, loop=False, monospace=False):
        self._toon(f"scrolt {str(tekst)!r}")

    def clear(self):
        self.pixels = [[0] * 5 for _ in range(5)]
        self._toon("leeg")

    def set_pixel(self, x, y, waarde):
        if not (0 <= x <= 4 and 0 <= y <= 4):
            raise ValueError("index out of bounds")
        if not (0 <= waarde <= 9):
            raise ValueError("brightness out of bounds")
        self.pixels[y][x] = waarde
        _laatste.pop("display", None)
        _log(f"pixel({x},{y})", str(waarde))

    def get_pixel(self, x, y):
        return self.pixels[y][x]

    def read_light_level(self):
        """Lichtniveau 0 (donker) tot 255 (fel)."""
        _aanroep()
        return max(0, min(255, int(_waarde(wereld.licht))))


display = _Display()


def temperature():
    """Temperatuur in graden Celsius (een heel getal, net als op de echte micro:bit)."""
    _aanroep()
    p = wereld.proces
    if p is not None and hasattr(p, "temperatuur"):
        return int(round(p.temperatuur))
    return int(round(_waarde(wereld.temperatuur)))


class _Versnelling:
    def _as(self, i):
        _aanroep()
        return int(_waarde(wereld.versnelling)[i])

    def get_x(self):
        return self._as(0)

    def get_y(self):
        return self._as(1)

    def get_z(self):
        return self._as(2)


accelerometer = _Versnelling()


class _Pin:
    def __init__(self, nummer):
        self.nummer = nummer
        self.periode_us = 20_000

    def read_analog(self):
        _aanroep()
        p = wereld.proces
        if p is not None and hasattr(p, "analoog"):
            return max(0, min(1023, int(p.analoog(self.nummer))))
        return max(0, min(1023, int(_waarde(wereld.pin.get(self.nummer, 0)))))

    def read_digital(self):
        p = wereld.proces
        if p is not None and hasattr(p, "digitaal_lees"):
            return int(p.digitaal_lees(self.nummer))
        return 1 if self.read_analog() >= 512 else 0

    def write_digital(self, waarde):
        if waarde not in (0, 1):
            raise ValueError("value must be 0 or 1")
        _log(f"pin{self.nummer}", f"digitaal {waarde}")
        p = wereld.proces
        if p is not None and hasattr(p, "digitaal_schrijf"):
            p.digitaal_schrijf(self.nummer, waarde)

    def write_analog(self, waarde):
        if not (0 <= waarde <= 1023):
            raise ValueError("value out of range")
        _log(f"pin{self.nummer}", f"analoog {int(waarde)} van 1023 ({round(int(waarde) * 100 / 1023)}%)")
        p = wereld.proces
        if p is not None and hasattr(p, "analoog_schrijf"):
            p.analoog_schrijf(self.nummer, waarde)
        elif p is not None and hasattr(p, "digitaal_schrijf"):
            p.digitaal_schrijf(self.nummer, 1 if waarde >= 512 else 0)

    PULL_UP, PULL_DOWN, NO_PULL = 0, 1, 2

    def set_pull(self, waarde):
        self.pull = waarde

    def is_touched(self):
        return False

    def set_analog_period(self, ms):
        self.periode_us = int(ms * 1000)

    def set_analog_period_microseconds(self, us):
        self.periode_us = int(us)


pin0, pin1, pin2 = _Pin(0), _Pin(1), _Pin(2)


class _Muziek:
    def pitch(self, frequency, duration=-1, pin=None, wait=True):
        _log("zoemer", f"toon {int(frequency)} Hz")
        if duration and duration > 0 and wait:
            sleep(duration)
            _log("zoemer", "stil")


music = _Muziek()
