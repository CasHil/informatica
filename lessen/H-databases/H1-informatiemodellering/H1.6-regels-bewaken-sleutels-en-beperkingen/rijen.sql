-- De rijen die je nog niet zelf hebt getypt: leden 4 en 5, alle boeken en alle uitleningen.
-- Maak eerst de tabellen boeken en uitleningen (werkblad opdracht 4). Je hebt klassen en leden 1 tot en met 3 al gevuld.
-- De volgorde staat vast: wat naar niets wijst (boeken) eerst, dan de leden, dan de uitleningen.
INSERT INTO boeken (boek_id, titel, schrijver) VALUES (1, 'De Gouden Kaart', 'Mila Vos');
INSERT INTO boeken (boek_id, titel, schrijver) VALUES (2, 'Nachtvlucht', 'Joris Kok');
INSERT INTO boeken (boek_id, titel, schrijver) VALUES (3, 'De Stille Stad', 'Tim Ouwens');
INSERT INTO boeken (boek_id, titel, schrijver) VALUES (4, 'Zeven Dagen Zee', 'Lena Maas');
INSERT INTO boeken (boek_id, titel, schrijver) VALUES (5, 'De Laatste Trein', 'Pim Aarts');

INSERT INTO leden (lid_id, naam, klas) VALUES (4, 'Yara', '4V');
INSERT INTO leden (lid_id, naam, klas) VALUES (5, 'Ravi', '4H');

INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (1, 1, 1, '2026-09-07');
INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (2, 1, 2, '2026-09-21');
INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (3, 2, 1, '2026-09-08');
INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (4, 2, 3, '2026-10-05');
INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (5, 3, 4, '2026-09-14');
INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (6, 4, 2, '2026-09-15');
INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (7, 4, 1, '2026-10-12');
INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (8, 5, 4, '2026-09-28');
INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (9, 3, 2, '2026-10-19');
INSERT INTO uitleningen (uitleen_id, lid_id, boek_id, datum) VALUES (10, 1, 5, '2026-11-02');
