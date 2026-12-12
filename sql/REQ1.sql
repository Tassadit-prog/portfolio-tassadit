------1.	Clients joignables par t�l�phone et par courriel 
--SELECT Nom, Courriel, Telephone FROM Clients WHERE Telephone LIKE '819%' AND Courriel LIKE '%@example.com' ORDER BY Nom ASC;
----2.  Ventes de 900 $ ou plus 
--SELECT Reference, TotalVente, DateLivraison, Statut FROM Ventes WHERE TotalVente >= 900 AND Statut IN ('En cours', 'Livr�e') ORDER BY DateLivraison ASC, TotalVente DESC;
----3. Paiements accept�s en octobre
--SELECT PaiementID, VenteID, DatePaiement, Montant FROM Paiements WHERE Statut = 'Accept�' AND DatePaiement BETWEEN '2026-10-01' AND '2026-10-31' ORDER BY DatePaiement DESC;
------4. T�l�phones en stock selon la marque et le prix
--SELECT Marque, Modele, Stock, PrixCatalogue FROM Telephones WHERE Marque IN ('Apple', 'Google', 'Samsung') AND Stock > 0 AND PrixCatalogue BETWEEN 650 AND 1000 ORDER BY PrixCatalogue DESC, Modele ASC;
----5. Lignes de vente de plusieurs t�l�phones
SELECT VenteID, TelephoneID, Quantite, PrixUnitaire FROM LignesVente WHERE Quantite >= 2 AND PrixUnitaire > 0 AND PrixUnitaire < 1000 ORDER BY PrixUnitaire DESC;
