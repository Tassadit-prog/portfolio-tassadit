-- Cr�ation de la table clients
CREATE TABLE clients (
    ClientID INT IDENTITY(1,1) PRIMARY KEY,
    Nom VARCHAR(150) NOT NULL,
    Courriel NVARCHAR(254),
    Telephone NVARCHAR(25),
);

-- Cr�ation de la table Telephone
CREATE TABLE Telephones (
    TelephoneID INT IDENTITY(1,1) PRIMARY KEY ,
    Marque NVARCHAR(50) NOT NULL,
    Modele NVARCHAR(100) NOT NULL,
    Stock INT NOT NULL,
    PrixCatalogue DECIMAL(10,2) NOT NULL
);

-- Cr�ation de la table Ventes
CREATE TABLE Ventes (
    VenteID INT IDENTITY(1,1) PRIMARY KEY ,
    ClientID INT NOT NULL,
    Reference NVARCHAR (20) NOT NULL,
    Canal NVARCHAR(20) NOT NULL,
    DateVente DATE NOT NULL,
    DateLivraison DATE,
    TotalVente DECIMAL(10,2) NOT NULL,
    Statut NVARCHAR(20) NOT NULL DEFAULT 'En cours',
    FOREIGN KEY (ClientID) REFERENCES Clients(ClientID)
);

-- Cr�ation de la table Paiements 
CREATE TABLE Paiements (
    PaiementID INT IDENTITY(1,1) PRIMARY KEY ,
    VenteID INT NOT NULL,
    ModePaiement NVARCHAR(30) NOT NULL,
    DatePaiement DATE NOT NULL,
    Montant DECIMAL(10,2) NOT NULL,
    Statut NVARCHAR(20) NOT NULL,
    FOREIGN KEY (VenteID) REFERENCES Ventes(VenteID)
);
-- Cr�ation de la table LignesVente
CREATE TABLE LignesVente (
VenteID INT NOT NULL,
TelephoneID INT NOT NULL,
Quantite INT NOT NULL,
PrixUnitaire DECIMAL(10,2) NOT NULL,
PRIMARY KEY (VenteID, TelephoneID),
FOREIGN KEY (VenteID) REFERENCES Ventes(VenteID),
FOREIGN KEY (TelephoneID) REFERENCES Telephones(TelephoneID)
);