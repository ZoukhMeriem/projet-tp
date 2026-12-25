
from vigenere import normaliser, dechiffrer_vigenere

ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


# Garder uniquement les lettres
def extraire_lettres(texte):
    texte = normaliser(texte)
    return "".join(
        lettre for lettre in texte
        if lettre in ALPHABET
    )


# Trouver la lettre la plus fréquente
def lettre_plus_frequente(texte):

    if not texte:
        raise ValueError("Colonne vide.")

    frequences = {}

    for lettre in texte:
        frequences[lettre] = frequences.get(lettre, 0) + 1

    return max(
        ALPHABET,
        key=lambda lettre: frequences.get(lettre, 0)
    )


# Casseur automatique de Vigenère
def casser_vigenere(texte_chiffre, longueur_cle):

    if longueur_cle <= 0:
        raise ValueError("La longueur doit être positive.")

    lettres = extraire_lettres(texte_chiffre)

    if len(lettres) < longueur_cle:
        raise ValueError("Texte trop court.")

    cle = ""

    # Découpage en colonnes
    for i in range(longueur_cle):

        colonne = lettres[i::longueur_cle]

        # La lettre la plus fréquente est supposée
        # correspondre à E dans le texte original
        lettre = lettre_plus_frequente(colonne)

        position = ALPHABET.index(lettre)
        position_e = ALPHABET.index("E")

        decalage = (position - position_e) % 26

        cle += ALPHABET[decalage]

    # Déchiffrement avec la clé trouvée
    texte_clair = dechiffrer_vigenere(
        texte_chiffre, cle
    )

    return cle, texte_clair


# Tests
if __name__ == "__main__":

    texte = input("Texte chiffre : ")
    longueur = int(input("Longueur de la cle : "))

    cle, resultat = casser_vigenere(texte, longueur)

    print("\nCle trouvee :", cle)
    print("\nTexte dechiffre :")
    print(resultat)
