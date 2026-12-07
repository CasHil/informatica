"""Een kleine SPARQL-machine voor in de les. Alleen standaardbibliotheek, geen internet nodig.

Gebruik:  python3 sparql.py vraag.rq school.ttl club.ttl gemeente.ttl
Of:       python3 sparql.py -e "SELECT ?x WHERE { ?x ex:woontIn ex:utrecht . }" school.ttl

Wat het kan: PREFIX, SELECT (met DISTINCT en *), WHERE met triple-patronen,
FILTER met een vergelijking (>, <, >=, <=, =, !=), ORDER BY (ASC of DESC) en LIMIT.
Turtle: @prefix, puntkomma, komma, "tekst", gehele getallen.
Wat het niet kan: OPTIONAL, UNION, GROUP BY, talen bij teksten, haakjes in FILTER.
"""
import re
import sys

TOKEN = re.compile(r'''\s*(?:(#[^\n]*)|("(?:[^"\\]|\\.)*")|(<[^>]*>)|(\?[A-Za-z_]\w*)|(-?\d+(?:\.\d+)?)|(>=|<=|!=|[{}().;,=<>*])|([A-Za-z_][\w-]*:[\w.-]*|@?[A-Za-z_][\w-]*:?))''')


def tokens(tekst):
    pos = 0
    uit = []
    tekst = tekst.rstrip()
    while pos < len(tekst):
        m = TOKEN.match(tekst, pos)
        if not m or m.end() == pos:
            raise ValueError("onverwacht teken bij: " + tekst[pos:pos + 20])
        pos = m.end()
        if m.group(1):
            continue
        uit.append(m.group(0).strip())
    return uit


def waarde(t, prefixen):
    """Zet een token om in een term: ('adres', url), ('tekst', s) of ('getal', n)."""
    if t.startswith('"'):
        return ("tekst", t[1:-1])
    if t.startswith("<"):
        return ("adres", t[1:-1])
    if re.fullmatch(r"-?\d+(\.\d+)?", t):
        return ("getal", float(t) if "." in t else int(t))
    if t == "a":
        return ("adres", "http://www.w3.org/1999/02/22-rdf-syntax-ns#type")
    if ":" in t:
        voor, na = t.split(":", 1)
        if voor not in prefixen:
            raise ValueError("onbekende prefix " + voor + ": (staat er een PREFIX-regel?)")
        return ("adres", prefixen[voor] + na)
    raise ValueError("kan dit niet lezen: " + t)


def lees_turtle(tekst, graaf=None):
    """Lees Turtle en geef een lijst van triples (onderwerp, predicaat, object)."""
    graaf = [] if graaf is None else graaf
    t = tokens(tekst)
    prefixen = {}
    i = 0
    while i < len(t):
        if t[i].lower() in ("@prefix", "prefix"):
            naam = t[i + 1].rstrip(":")
            prefixen[naam] = t[i + 2][1:-1]
            i += 3
            if i < len(t) and t[i] == ".":
                i += 1
            continue
        onderwerp = waarde(t[i], prefixen)
        i += 1
        while True:
            predicaat = waarde(t[i], prefixen)
            i += 1
            while True:
                graaf.append((onderwerp, predicaat, waarde(t[i], prefixen)))
                i += 1
                if i < len(t) and t[i] == ",":
                    i += 1
                    continue
                break
            if i < len(t) and t[i] == ";":
                i += 1
                if t[i] == ".":
                    break
                continue
            break
        if i >= len(t) or t[i] != ".":
            raise ValueError("er mist een punt na een triple")
        i += 1
    return graaf


def lees_vraag(tekst):
    t = tokens(tekst)
    prefixen = {}
    i = 0
    while i < len(t) and t[i].upper() == "PREFIX":
        prefixen[t[i + 1].rstrip(":")] = t[i + 2][1:-1]
        i += 3
    if i >= len(t) or t[i].upper() != "SELECT":
        raise ValueError("een vraag begint met SELECT (na de PREFIX-regels)")
    i += 1
    uniek = False
    if t[i].upper() == "DISTINCT":
        uniek = True
        i += 1
    kolommen = []
    while t[i].startswith("?") or t[i] == "*":
        kolommen.append(t[i])
        i += 1
    if not kolommen:
        raise ValueError("na SELECT staat geen variabele")
    if t[i].upper() != "WHERE":
        raise ValueError("na de variabelen moet WHERE komen")
    i += 1
    if t[i] != "{":
        raise ValueError("na WHERE moet een { komen")
    i += 1
    patronen, filters = [], []
    while t[i] != "}":
        if t[i].upper() == "FILTER":
            if t[i + 1] != "(" or t[i + 5] != ")":
                raise ValueError("FILTER schrijf je zo: FILTER (?x > 5)")
            filters.append((t[i + 2], t[i + 3], waarde(t[i + 4], prefixen) if not t[i + 4].startswith("?") else t[i + 4]))
            i += 6
            if t[i] == ".":
                i += 1
            continue
        stuk = []
        for _ in range(3):
            tok = t[i]
            stuk.append(tok if tok.startswith("?") else waarde(tok, prefixen))
            i += 1
        patronen.append(tuple(stuk))
        if t[i] == ".":
            i += 1
        elif t[i] != "}":
            raise ValueError("er mist een punt na een patroon")
    i += 1
    orden, limiet = None, None
    while i < len(t):
        if t[i].upper() == "ORDER":
            i += 2
            richting = "ASC"
            if t[i].upper() in ("ASC", "DESC"):
                richting = t[i].upper()
                i += 1
                if t[i] == "(":
                    var = t[i + 1]
                    i += 3
                else:
                    var = t[i]
                    i += 1
            else:
                var = t[i]
                i += 1
            orden = (var, richting)
        elif t[i].upper() == "LIMIT":
            limiet = int(t[i + 1])
            i += 2
        else:
            raise ValueError("onverwacht: " + t[i])
    return kolommen, uniek, patronen, filters, orden, limiet, prefixen


def past(patroon, triple, binding):
    nieuw = dict(binding)
    for p, d in zip(patroon, triple):
        if isinstance(p, str):
            if p in nieuw and nieuw[p] != d:
                return None
            nieuw[p] = d
        elif p != d:
            return None
    return nieuw


def vergelijk(a, op, b):
    if a[0] != b[0] and not (a[0] == "getal" and b[0] == "getal"):
        return False
    x, y = a[1], b[1]
    return {">": x > y, "<": x < y, ">=": x >= y, "<=": x <= y, "=": x == y, "!=": x != y}[op]


def rijen_na(patronen, graaf):
    """Geef na elk patroon de lijst bindingen (voor het uitleggen, stap voor stap)."""
    stappen = [[{}]]
    for patroon in patronen:
        nieuw = []
        for b in stappen[-1]:
            for triple in graaf:
                n = past(patroon, triple, b)
                if n is not None:
                    nieuw.append(n)
        stappen.append(nieuw)
    return stappen


def voer_uit(vraag, graaf):
    kolommen, uniek, patronen, filters, orden, limiet, _ = lees_vraag(vraag)
    bindingen = rijen_na(patronen, graaf)[-1]
    for links, op, rechts in filters:
        bindingen = [b for b in bindingen
                     if links in b and vergelijk(b[links], op, b[rechts] if isinstance(rechts, str) else rechts)]
    if kolommen == ["*"]:
        kolommen = sorted({v for p in patronen for v in p if isinstance(v, str)})
    rijen = [[b.get(k) for k in kolommen] for b in bindingen]
    if uniek:
        gezien, uit = set(), []
        for r in rijen:
            if tuple(r) not in gezien:
                gezien.add(tuple(r))
                uit.append(r)
        rijen = uit
    if orden:
        idx = kolommen.index(orden[0])
        rijen.sort(key=lambda r: (r[idx][0], r[idx][1]), reverse=orden[1] == "DESC")
    if limiet is not None:
        rijen = rijen[:limiet]
    return kolommen, rijen


def toon(term, korte_namen=True):
    soort, w = term
    if soort == "tekst":
        return '"' + w + '"'
    if soort == "getal":
        return str(w)
    return w.rsplit("/", 1)[-1] if korte_namen else w


def main(argv):
    if len(argv) < 3:
        print(__doc__)
        return 1
    if argv[1] == "-e":
        vraag, bestanden = argv[2], argv[3:]
    else:
        vraag, bestanden = open(argv[1], encoding="utf-8").read(), argv[2:]
    graaf = []
    for naam in bestanden:
        lees_turtle(open(naam, encoding="utf-8").read(), graaf)
    try:
        kolommen, rijen = voer_uit(vraag, graaf)
    except (ValueError, IndexError) as fout:
        print("Fout in de vraag:", fout)
        return 1
    breedte = [max([len(k)] + [len(toon(r[j])) if r[j] else 0 for r in rijen]) for j, k in enumerate(kolommen)]
    print("  ".join(k.ljust(b) for k, b in zip(kolommen, breedte)))
    print("  ".join("-" * b for b in breedte))
    for r in rijen:
        print("  ".join((toon(x) if x else "").ljust(b) for x, b in zip(r, breedte)))
    print(f"({len(rijen)} rijen uit {len(graaf)} triples)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
