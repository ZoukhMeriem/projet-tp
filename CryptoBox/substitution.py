
ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


# Vérifier que la clé contient 26 lettres différentes
def verifier_cle(cle):
    return (
        len(cle) == 26
        and all(lettre in ALPHABET for lettre in cle)
        and len(set(cle)) == 26
    )


# Chiffrement par substitution
def chiffrer_substitution(message, cle):
    if not verifier_cle(cle):
        raise ValueError("La clé doit contenir 26 lettres différentes.")

    resultat = ""

    for lettre in message:
        position = ALPHABET.index(lettre)
        resultat += cle[position]

    return resultat


# Déchiffrement par substitution
def dechiffrer_substitution(message, cle):
    if not verifier_cle(cle):
        raise ValueError("La clé doit contenir 26 lettres différentes.")

    resultat = ""

    for lettre in message:
        position = cle.index(lettre)
        resultat += ALPHABET[position]

    return resultat


# Tests
if __name__ == "__main__":

    cle = "QWERTYUIOPASDFGHJKLZXCVBNM"
    message = "ATTAQUE"

    chiffre = chiffrer_substitution(message, cle)

    print("Message original :", message)
    print("Message chiffré :", chiffre)

    dechiffre = dechiffrer_substitution(chiffre, cle)

    print("Message déchiffré :", dechiffre)
