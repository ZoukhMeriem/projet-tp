
import math

# Chiffrement par transposition
def chiffrer_transposition(message, cle):

    nombre_colonnes = len(cle)

    # Compléter le message avec des X
    while len(message) % nombre_colonnes != 0:
        message += "X"

    nombre_lignes = len(message) // nombre_colonnes

    # Construire le tableau
    tableau = []

    for i in range(nombre_lignes):
        ligne = message[i * nombre_colonnes:(i + 1) * nombre_colonnes]
        tableau.append(ligne)

    # Classer les colonnes par ordre alphabétique
    ordre = sorted(range(nombre_colonnes), key=lambda i: (cle[i], i))

    resultat = ""

    # Lire les colonnes
    for colonne in ordre:
        for ligne in tableau:
            resultat += ligne[colonne]

    return resultat


# Déchiffrement par transposition
def dechiffrer_transposition(message, cle):

    nombre_colonnes = len(cle)
    nombre_lignes = len(message) // nombre_colonnes

    # Préparer le tableau vide
    tableau = [
        [""] * nombre_colonnes
        for _ in range(nombre_lignes)
    ]

    # Retrouver l'ordre des colonnes
    ordre = sorted(range(nombre_colonnes), key=lambda i: (cle[i], i))

    position = 0

    # Remplir les colonnes
    for colonne in ordre:
        for ligne in range(nombre_lignes):
            tableau[ligne][colonne] = message[position]
            position += 1

    # Lire le tableau ligne par ligne
    resultat = ""

    for ligne in tableau:
        resultat += "".join(ligne)

    # Retirer les X ajoutés à la fin
    return resultat.rstrip("X")


# Tests
if __name__ == "__main__":

    message = "RENDEZVOUSAMIDI"
    cle = "PORTE"

    chiffre = chiffrer_transposition(message, cle)

    print("Message original :", message)
    print("Mot-clé :", cle)
    print("Message chiffré :", chiffre)

    dechiffre = dechiffrer_transposition(chiffre, cle)

    print("Message déchiffré :", dechiffre)
