// Gemaakt door een Python-programma dat de SQL echt uitvoert (sqlite3, PRAGMA foreign_keys = ON). Niet met de hand aanpassen.
export const ontdek = [
 {
  "tabellen": []
 },
 {
  "sql": "INSERT INTO leden (lid_id, naam, klas) VALUES (3, 'Mila', '4H');",
  "fout": "UNIQUE constraint failed: leden.lid_id",
  "tabellen": []
 },
 {
  "sql": "INSERT INTO leden (lid_id, naam, klas) VALUES (6, NULL, '4V');",
  "tabellen": []
 },
 {
  "sql": "INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum)\nVALUES (11, 9, 1, '2026-11-09');",
  "tabellen": []
 },
 {
  "sql": "INSERT INTO leden (lid_id, naam, klas) VALUES (7, 'Fenna', '5X');",
  "tabellen": []
 },
 {
  "sql": "INSERT INTO boeken (boek_id, titel, schrijver)\nVALUES (6, 'Het Vierde Raam', 'Anna Smid');",
  "tabellen": []
 }
]
export const nietleeg = [
 {
  "tabellen": []
 },
 {
  "sql": "CREATE TABLE leden (\n  lid_id INTEGER PRIMARY KEY,\n  naam TEXT NOT NULL,\n  klas TEXT\n);",
  "tabellen": [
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
  "sql": "INSERT INTO leden (lid_id, naam, klas)\nVALUES (1, NULL, '4H');",
  "fout": "NOT NULL constraint failed: leden.naam",
  "tabellen": [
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
export const verwijzing = [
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
  "sql": "CREATE TABLE leden (\n  lid_id INTEGER PRIMARY KEY,\n  naam TEXT NOT NULL,\n  klas TEXT REFERENCES klassen(klas)\n);",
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
  "sql": "INSERT INTO leden (lid_id, naam, klas)\nVALUES (1, 'Sam', '5X');",
  "fout": "FOREIGN KEY constraint failed",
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
export const volgorde = [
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
    "rijen": []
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
  "fout": "FOREIGN KEY constraint failed",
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
    "rijen": []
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
  "sql": "INSERT INTO klassen (klas, mentor)\nVALUES ('4H', 'Jansen');",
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
 },
 {
  "sql": "DELETE FROM klassen WHERE klas = '4H';",
  "fout": "FOREIGN KEY constraint failed",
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
    ]
   }
  ]
 }
]
export const voordoen = [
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
  "sql": "CREATE TABLE leden (\n  lid_id INTEGER PRIMARY KEY,\n  naam TEXT NOT NULL,\n  klas TEXT NOT NULL REFERENCES klassen(klas)\n);",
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
 },
 {
  "sql": "INSERT INTO leden (lid_id, naam, klas)\nVALUES (2, NULL, '4V');",
  "fout": "NOT NULL constraint failed: leden.naam",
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
    ]
   }
  ]
 },
 {
  "sql": "INSERT INTO leden (lid_id, naam, klas)\nVALUES (2, 'Noor', '5X');",
  "fout": "FOREIGN KEY constraint failed",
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
    ]
   }
  ]
 }
]
