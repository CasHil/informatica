"""De oefenmachine van K3.2 met één instructie erbij: SPRING0 (K3.3).

Een machine met een accumulator A, een programmateller en 20 cellen. Opdrachten en
getallen staan samen in het geheugen. Elke instructie is een getal: de opcode is het
aantal honderdtallen, de operand is wat daarna komt (celnummer of getal).

    opcode  instructie   wat er gebeurt
    0       STOP         de machine houdt op (alleen het getal 0)
    1       LAAD n       A wordt de inhoud van cel n
    2       TEL n        A wordt A plus de inhoud van cel n
    3       AFTREK n     A wordt A min de inhoud van cel n
    4       BEWAAR n     cel n krijgt de inhoud van A
    5       SPRING n     de teller wordt n
    6       LAAD #w      A wordt het getal w
    7       TEL #w       A wordt A plus het getal w
    8       AFTREK #w    A wordt A min het getal w
    9       TOON n       de inhoud van cel n komt op het scherm
    10      SPRING0 n    NIEUW: als A nul is wordt de teller n, anders gaat de machine gewoon verder
                         (A verandert niet). Het getal van SPRING0 8 is dus 1008.

Gebruik:

    from machine import draai
    draai('''
        LAAD 10
        TEL 10
        BEWAAR 11
        TOON 11
        STOP
    ''', {10: 4})                     # cel 10 begint met 4

    draai(tekst, {10: 4}, spoor=True)  # met een spoortabel erbij

Een regel mag een commentaar hebben na een puntkomma. Je mag cellen een naam geven:
`prijs = 10` boven in het programma, en daarna `LAAD prijs` schrijven.
Eigen instructies toevoegen: zie `EXTRA` onderaan dit bestand. SPRING0 staat er al in.
Onderaan staan ook `PRODUCT` (4 keer 2 met een lus) en `GEGEVENS`; `python3 machine.py` voert ze uit.
"""

CELLEN = 20          # aantal cellen van het geheugen
GRENS = 9999         # grootste getal dat in A of in een cel past
MAX_STAPPEN = 2000   # daarna stoppen we: de machine zit vermoedelijk in een lus

# naam -> (opcode, soort operand); soort is None, 'cel' of 'getal'
KAART = {
    "STOP": (0, None),
    "LAAD": (1, "cel"), "TEL": (2, "cel"), "AFTREK": (3, "cel"), "BEWAAR": (4, "cel"),
    "SPRING": (5, "cel"), "TOON": (9, "cel"),
}
# met een hekje voor het getal: het getal zelf in plaats van een celnummer
KAART_GETAL = {"LAAD": 6, "TEL": 7, "AFTREK": 8}


class MachineFout(Exception):
    """De machine kan een opdracht niet uitvoeren (onbekende instructie, cel bestaat niet, ...)."""


def vertaal(tekst, namen=None):
    """Tekst met instructies naar een lijst getallen (machinecode)."""
    namen = dict(namen or {})
    code = []
    for nr, regel in enumerate(tekst.splitlines(), 1):
        regel = regel.split(";")[0].strip()
        if not regel:
            continue
        if "=" in regel:
            naam, waarde = [s.strip() for s in regel.split("=", 1)]
            namen[naam] = int(waarde)
            continue
        delen = regel.split()
        naam = delen[0].upper()
        if naam == "STOP" and len(delen) == 1:
            code.append(0)
            continue
        if naam in EXTRA and len(delen) == 1:     # eigen instructie zonder operand
            code.append(EXTRA[naam][0] * 100)
            continue
        if len(delen) != 2:
            raise MachineFout(f"regel {nr}: {naam} heeft precies één getal of celnummer nodig")
        operand = delen[1]
        getal = operand.startswith("#")
        if getal:
            operand = operand[1:]
        waarde = namen[operand] if operand in namen else int(operand)
        if getal:
            if naam not in KAART_GETAL:
                raise MachineFout(f"regel {nr}: {naam} werkt niet met een #getal")
            opcode = KAART_GETAL[naam]
        elif naam in KAART and KAART[naam][1] == "cel":
            opcode = KAART[naam][0]
        elif naam in EXTRA:
            opcode = EXTRA[naam][0]
        else:
            raise MachineFout(f"regel {nr}: onbekende instructie {naam}")
        if not 0 <= waarde <= 99:
            raise MachineFout(f"regel {nr}: de operand {waarde} past niet (0 tot en met 99)")
        code.append(opcode * 100 + waarde)
    return code


def leesbaar(getal):
    """Eén getal uit het geheugen lezen als instructie, bijvoorbeeld 209 wordt 'TEL 9'."""
    if getal == 0:
        return "STOP"
    if not 0 < getal <= GRENS:
        return "geen instructie"
    opcode, operand = divmod(getal, 100)
    for naam, (code, soort) in KAART.items():
        if code == opcode and soort == "cel":
            return f"{naam} {operand}"
    for naam, code in KAART_GETAL.items():
        if code == opcode:
            return f"{naam} #{operand}"
    for naam, (code, _) in EXTRA.items():
        if code == opcode:
            return f"{naam} {operand}"
    return "geen instructie"


class Machine:
    def __init__(self, code, geheugen=None):
        self.cellen = [0] * CELLEN
        if len(code) > CELLEN:
            raise MachineFout(f"het programma heeft {len(code)} instructies; het geheugen heeft {CELLEN} cellen")
        for i, getal in enumerate(code):
            self.cellen[i] = getal
        for cel, waarde in (geheugen or {}).items():
            if cel < len(code):
                raise MachineFout(f"cel {cel} is al van het programma (cel 0 tot en met {len(code) - 1})")
            self.zet(cel, waarde)
        self.teller = 0
        self.a = 0
        self.uitvoer = []
        self.gestopt = False
        self.stappen = 0

    def zet(self, cel, waarde):
        if not 0 <= cel < CELLEN:
            raise MachineFout(f"cel {cel} bestaat niet (0 tot en met {CELLEN - 1})")
        if abs(waarde) > GRENS:
            raise MachineFout(f"het getal {waarde} is te groot (hoogstens {GRENS})")
        self.cellen[cel] = waarde

    def lees(self, cel):
        if not 0 <= cel < CELLEN:
            raise MachineFout(f"cel {cel} bestaat niet (0 tot en met {CELLEN - 1})")
        return self.cellen[cel]

    def _a(self, waarde):
        if abs(waarde) > GRENS:
            raise MachineFout(f"A wordt {waarde}: te groot (hoogstens {GRENS})")
        self.a = waarde

    def stap(self):
        """Haal één instructie op en voer hem uit. Geeft de leesbare instructie terug."""
        if self.gestopt:
            return "STOP"
        if not 0 <= self.teller < CELLEN:
            raise MachineFout(f"de teller staat op {self.teller}: dat is geen cel")
        getal = self.cellen[self.teller]
        tekst = leesbaar(getal)
        if tekst == "geen instructie":
            raise MachineFout(f"cel {self.teller} bevat {getal}: dat is geen instructie")
        self.teller += 1
        self.stappen += 1
        opcode, n = divmod(getal, 100)
        if getal == 0:
            self.gestopt = True
        elif opcode == 1:
            self._a(self.lees(n))
        elif opcode == 2:
            self._a(self.a + self.lees(n))
        elif opcode == 3:
            self._a(self.a - self.lees(n))
        elif opcode == 4:
            self.zet(n, self.a)
        elif opcode == 5:
            self.teller = n
        elif opcode == 6:
            self._a(n)
        elif opcode == 7:
            self._a(self.a + n)
        elif opcode == 8:
            self._a(self.a - n)
        elif opcode == 9:
            self.uitvoer.append(self.lees(n))
        else:
            for naam, (code, functie) in EXTRA.items():
                if code == opcode:
                    functie(self, n)
        return tekst

    def draai(self, spoor=False):
        if spoor:
            print(f"{'stap':>4} {'cel':>3}  {'instructie':<12} {'A':>5}  geheugen")
        while not self.gestopt:
            if self.stappen >= MAX_STAPPEN:
                raise MachineFout(f"na {MAX_STAPPEN} stappen nog niet gestopt: zit er een lus in?")
            voor = list(self.cellen)
            cel = self.teller
            tekst = self.stap()
            if spoor:
                veranderd = [f"cel {i} = {w}" for i, (v, w) in enumerate(zip(voor, self.cellen)) if v != w]
                print(f"{self.stappen:>4} {cel:>3}  {tekst:<12} {self.a:>5}  {', '.join(veranderd)}")
        return self


def draai(programma, geheugen=None, spoor=False):
    """Vertaal en draai een programma. Drukt de uitvoer af en geeft de machine terug."""
    machine = Machine(vertaal(programma), geheugen)
    machine.draai(spoor)
    if machine.uitvoer:
        print("scherm:", *machine.uitvoer)
    return machine


# Eigen instructies: naam -> (opcode vanaf 10, functie(machine, n)).
# SPRING0 is de eerste: opcode 10, dus SPRING0 8 is het getal 1008.
# Een eigen instructie erbij? Neem opcode 11 of hoger, bijvoorbeeld:
#   "MAAL": (11, lambda m, n: m._a(m.a * m.lees(n)))     A wordt A keer cel n; schrijf: MAAL 23
def _spring0(m, n):
    if m.a == 0:
        m.teller = n


EXTRA = {
    "SPRING0": (10, _spring0),
}

# 4 keer 2 met een lus. Cel 12 is de uitkomst, 13 het aantal keer, 14 de een, 15 het getal.
PRODUCT = """
    LAAD 13       ; 0  test: A wordt het aantal
    SPRING0 8     ; 1  test: aantal 0? Dan klaar
    AFTREK 14     ; 2  aftellen: aantal min 1
    BEWAAR 13     ; 3  aftellen: nieuw aantal opslaan
    LAAD 12       ; 4  werk: A wordt de uitkomst
    TEL 15        ; 5  werk: plus het getal
    BEWAAR 12     ; 6  werk: nieuwe uitkomst opslaan
    SPRING 0      ; 7  terug naar het begin
    STOP          ; 8
"""
GEGEVENS = {12: 0, 13: 2, 14: 1, 15: 4}

if __name__ == "__main__":
    m = draai(PRODUCT, GEGEVENS, spoor=True)
    print("uitkomst in cel 12:", m.cellen[12], "na", m.stappen, "stappen")
