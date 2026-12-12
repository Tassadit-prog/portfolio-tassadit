INSERT INTO Clients (Nom, Courriel, Telephone) VALUES
('Amina Benali', 'amina.benali@example.com', '819-555-0121'),
('Samuel Nguyen', 'samuel.nguyen@example.com', '613-555-0122'),
('Émilie Fortin', 'emilie.fortin@example.com', '819-555-0123'),
('Lucas Bérubé', 'lucas.berube@example.com', '613-555-0124'),
('Nadia Haddad', 'nadia.haddad@example.com', '819-555-0125');

INSERT INTO Telephones (Marque, Modele, Stock, PrixCatalogue) VALUES
('Google', 'Pixel 9a (128 Go)', 12, 699.00),
('Apple', 'iPhone 16 Pro (128 Go)', 6, 1299.00),
('Samsung', 'Galaxy A36 5G (128 Go)', 24, 449.00),
('Motorola', 'Edge 60 Pro (256 Go)', 9, 799.00),
('Samsung', 'Galaxy S25 (128 Go)', 15, 999.00);

INSERT INTO Ventes (ClientID, Reference, Canal, DateVente, DateLivraison, TotalVente, Statut) VALUES
(1, 'V-2026-001', 'En ligne', '2026-09-29', '2026-10-06', 1398.00, 'Livrée'),
(2, 'V-2026-002', 'En ligne', '2026-10-09', '2026-10-13', 1299.00, 'Livrée'),
(3, 'V-2026-003', 'En ligne', '2026-10-15', '2026-10-27', 898.00, 'En cours'),
(1, 'V-2026-004', 'En boutique', '2026-10-16', '2026-10-16', 799.00, 'Livrée'),
(5, 'V-2026-005', 'En ligne', '2026-10-21', '2026-10-28', 1998.00, 'En cours');

INSERT INTO Paiements (VenteID, ModePaiement, DatePaiement, Montant, Statut) VALUES
(1, 'Carte de crédit', '2026-09-29', 1398.00, 'Accepté'),
(2, 'Carte de débit', '2026-10-09', 1299.00, 'Accepté'),
(3, 'Carte de crédit', '2026-10-15', 898.00, 'Refusé'),
(4, 'Comptant', '2026-10-16', 799.00, 'Accepté'),
(5, 'Carte de crédit', '2026-10-21', 900.00, 'Accepté');

INSERT INTO LignesVente (VenteID, TelephoneID, Quantite, PrixUnitaire) VALUES
(1, 1, 2, 699.00),
(2, 2, 1, 1299.00),
(3, 3, 2, 449.00),
(4, 4, 1, 799.00),
(5, 5, 2, 999.00);