// Gemaakt door een Python-programma dat de SQL echt uitvoert (sqlite3). Niet met de hand aanpassen.
export const ontdek = [
 {
  "tabellen": []
 },
 {
  "sql": "CREATE TABLE klassen (klas TEXT PRIMARY KEY, mentor TEXT);",
  "tabellen": [
   {
    "naam": "klassen",
    "kolommen": [
     {
      "naam": "klas",
      "type": "TEXT",
      "sleutel": true
     },
     {
      "naam": "mentor",
      "type": "TEXT"
     }
    ],
    "rijen": [],
    "nieuw": true
   }
  ],
  "zeg": "Na de eerste opdracht bestaat de tabel, maar er staat nog geen rij in."
 },
 {
  "sql": "INSERT INTO klassen (klas, mentor) VALUES ('4H', 'Jansen');",
  "tabellen": [
   {
    "naam": "klassen",
    "kolommen": [
     {
      "naam": "klas",
      "type": "TEXT",
      "sleutel": true
     },
     {
      "naam": "mentor",
      "type": "TEXT"
     }
    ],
    "rijen": [
     [
      "4H",
      "Jansen"
     ]
    ],
    "vers": [
     0
    ]
   }
  ]
 },
 {
  "sql": "INSERT INTO klassen (klas, mentor) VALUES ('4V', 'De Wit');",
  "tabellen": [
   {
    "naam": "klassen",
    "kolommen": [
     {
      "naam": "klas",
      "type": "TEXT",
      "sleutel": true
     },
     {
      "naam": "mentor",
      "type": "TEXT"
     }
    ],
    "rijen": [
     [
      "4H",
      "Jansen"
     ],
     [
      "4V",
      "De Wit"
     ]
    ],
    "vers": [
     1
    ]
   }
  ]
 }
]
export const fouten = [
 {
  "tabellen": [
   {
    "naam": "klassen",
    "kolommen": [
     {
      "naam": "klas",
      "type": "TEXT",
      "sleutel": true
     },
     {
      "naam": "mentor",
      "type": "TEXT"
     }
    ],
    "rijen": [
     [
      "4H",
      "Jansen"
     ],
     [
      "4V",
      "De Wit"
     ]
    ]
   }
  ]
 },
 {
  "sql": "INSERT INTO leden (lid_id, naam, klas)\nVALUES (1, 'Sam', '4H');",
  "fout": "no such table: leden",
  "tabellen": [
   {
    "naam": "klassen",
    "kolommen": [
     {
      "naam": "klas",
      "type": "TEXT",
      "sleutel": true
     },
     {
      "naam": "mentor",
      "type": "TEXT"
     }
    ],
    "rijen": [
     [
      "4H",
      "Jansen"
     ],
     [
      "4V",
      "De Wit"
     ]
    ]
   }
  ]
 },
 {
  "sql": "CREATE TABLE leden (lid_id INTEGER PRIMARY KEY, naam TEXT, klas TEXT);",
  "tabellen": [
   {
    "naam": "klassen",
    "kolommen": [
     {
      "naam": "klas",
      "type": "TEXT",
      "sleutel": true
     },
     {
      "naam": "mentor",
      "type": "TEXT"
     }
    ],
    "rijen": [
     [
      "4H",
      "Jansen"
     ],
     [
      "4V",
      "De Wit"
     ]
    ]
   },
   {
    "naam": "leden",
    "kolommen": [
     {
      "naam": "lid_id",
      "type": "INTEGER",
      "sleutel": true
     },
     {
      "naam": "naam",
      "type": "TEXT"
     },
     {
      "naam": "klas",
      "type": "TEXT"
     }
    ],
    "rijen": [],
    "nieuw": true
   }
  ]
 },
 {
  "sql": "INSERT INTO leden (lid_id, naam, klas)\nVALUES (1, 'Sam');",
  "fout": "2 values for 3 columns",
  "tabellen": [
   {
    "naam": "klassen",
    "kolommen": [
     {
      "naam": "klas",
      "type": "TEXT",
      "sleutel": true
     },
     {
      "naam": "mentor",
      "type": "TEXT"
     }
    ],
    "rijen": [
     [
      "4H",
      "Jansen"
     ],
     [
      "4V",
      "De Wit"
     ]
    ]
   },
   {
    "naam": "leden",
    "kolommen": [
     {
      "naam": "lid_id",
      "type": "INTEGER",
      "sleutel": true
     },
     {
      "naam": "naam",
      "type": "TEXT"
     },
     {
      "naam": "klas",
      "type": "TEXT"
     }
    ],
    "rijen": []
   }
  ]
 },
 {
  "sql": "INSERT INTO leden (lid_id, naam, klas)\nVALUES (1, 'Sam', '4H');",
  "tabellen": [
   {
    "naam": "klassen",
    "kolommen": [
     {
      "naam": "klas",
      "type": "TEXT",
      "sleutel": true
     },
     {
      "naam": "mentor",
      "type": "TEXT"
     }
    ],
    "rijen": [
     [
      "4H",
      "Jansen"
     ],
     [
      "4V",
      "De Wit"
     ]
    ]
   },
   {
    "naam": "leden",
    "kolommen": [
     {
      "naam": "lid_id",
      "type": "INTEGER",
      "sleutel": true
     },
     {
      "naam": "naam",
      "type": "TEXT"
     },
     {
      "naam": "klas",
      "type": "TEXT"
     }
    ],
    "rijen": [
     [
      1,
      "Sam",
      "4H"
     ]
    ],
    "vers": [
     0
    ]
   }
  ]
 }
]
export const voordoen = [
 {
  "tabellen": []
 },
 {
  "sql": "CREATE TABLE boeken (\n  boek_id INTEGER PRIMARY KEY,\n  titel TEXT,\n  schrijver TEXT\n);",
  "tabellen": [
   {
    "naam": "boeken",
    "kolommen": [
     {
      "naam": "boek_id",
      "type": "INTEGER",
      "sleutel": true
     },
     {
      "naam": "titel",
      "type": "TEXT"
     },
     {
      "naam": "schrijver",
      "type": "TEXT"
     }
    ],
    "rijen": [],
    "nieuw": true
   }
  ]
 },
 {
  "sql": "INSERT INTO boeken (boek_id, titel, schrijver)\nVALUES (1, 'De Gouden Kaart', 'Mila Vos');",
  "tabellen": [
   {
    "naam": "boeken",
    "kolommen": [
     {
      "naam": "boek_id",
      "type": "INTEGER",
      "sleutel": true
     },
     {
      "naam": "titel",
      "type": "TEXT"
     },
     {
      "naam": "schrijver",
      "type": "TEXT"
     }
    ],
    "rijen": [
     [
      1,
      "De Gouden Kaart",
      "Mila Vos"
     ]
    ],
    "vers": [
     0
    ]
   }
  ]
 },
 {
  "sql": "INSERT INTO boeken (boek_id, titel, schrijver)\nVALUES (2, 'Nachtvlucht', 'Joris Kok');",
  "tabellen": [
   {
    "naam": "boeken",
    "kolommen": [
     {
      "naam": "boek_id",
      "type": "INTEGER",
      "sleutel": true
     },
     {
      "naam": "titel",
      "type": "TEXT"
     },
     {
      "naam": "schrijver",
      "type": "TEXT"
     }
    ],
    "rijen": [
     [
      1,
      "De Gouden Kaart",
      "Mila Vos"
     ],
     [
      2,
      "Nachtvlucht",
      "Joris Kok"
     ]
    ],
    "vers": [
     1
    ]
   }
  ]
 },
 {
  "sql": "SELECT * FROM boeken;",
  "uit": {
   "kolommen": [
    "boek_id",
    "titel",
    "schrijver"
   ],
   "rijen": [
    [
     1,
     "De Gouden Kaart",
     "Mila Vos"
    ],
    [
     2,
     "Nachtvlucht",
     "Joris Kok"
    ]
   ]
  },
  "tabellen": [
   {
    "naam": "boeken",
    "kolommen": [
     {
      "naam": "boek_id",
      "type": "INTEGER",
      "sleutel": true
     },
     {
      "naam": "titel",
      "type": "TEXT"
     },
     {
      "naam": "schrijver",
      "type": "TEXT"
     }
    ],
    "rijen": [
     [
      1,
      "De Gouden Kaart",
      "Mila Vos"
     ],
     [
      2,
      "Nachtvlucht",
      "Joris Kok"
     ]
    ]
   }
  ]
 }
]
export const check = [
 {
  "tabellen": []
 },
 {
  "sql": "SELECT uitleningen.uitleen_id, leden.naam, leden.klas, klassen.mentor,\n       boeken.titel, boeken.schrijver, uitleningen.datum\nFROM uitleningen\nJOIN leden ON uitleningen.lid_id = leden.lid_id\nJOIN klassen ON leden.klas = klassen.klas\nJOIN boeken ON uitleningen.boek_id = boeken.boek_id\nORDER BY uitleningen.uitleen_id;",
  "tabellen": []
 },
 {
  "tabellen": [],
  "uit": {
   "kolommen": [
    "uitleen_id",
    "naam",
    "klas",
    "mentor",
    "titel",
    "schrijver",
    "datum"
   ],
   "rijen": [
    [
     1,
     "Sam",
     "4H",
     "Jansen",
     "De Gouden Kaart",
     "Mila Vos",
     "2026-09-07"
    ],
    [
     2,
     "Sam",
     "4H",
     "Jansen",
     "Nachtvlucht",
     "Joris Kok",
     "2026-09-21"
    ],
    [
     3,
     "Noor",
     "4V",
     "De Wit",
     "De Gouden Kaart",
     "Mila Vos",
     "2026-09-08"
    ],
    [
     4,
     "Noor",
     "4V",
     "De Wit",
     "De Stille Stad",
     "Tim Ouwens",
     "2026-10-05"
    ],
    [
     5,
     "Daan",
     "4H",
     "Jansen",
     "Zeven Dagen Zee",
     "Lena Maas",
     "2026-09-14"
    ],
    [
     6,
     "Yara",
     "4V",
     "De Wit",
     "Nachtvlucht",
     "Joris Kok",
     "2026-09-15"
    ],
    [
     7,
     "Yara",
     "4V",
     "De Wit",
     "De Gouden Kaart",
     "Mila Vos",
     "2026-10-12"
    ],
    [
     8,
     "Ravi",
     "4H",
     "Jansen",
     "Zeven Dagen Zee",
     "Lena Maas",
     "2026-09-28"
    ],
    [
     9,
     "Daan",
     "4H",
     "Jansen",
     "Nachtvlucht",
     "Joris Kok",
     "2026-10-19"
    ],
    [
     10,
     "Sam",
     "4H",
     "Jansen",
     "De Laatste Trein",
     "Pim Aarts",
     "2026-11-02"
    ]
   ]
  }
 }
]
