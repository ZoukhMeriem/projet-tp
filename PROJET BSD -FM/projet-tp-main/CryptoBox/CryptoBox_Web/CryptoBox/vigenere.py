
ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


# Supprimer les accents et mettre en majuscules
def normaliser(texte):
    texte = texte.upper()

    accents = {
        "À": "A", "Â": "A", "Ä": "A",
        "É": "E", "È": "E", "Ê": "E", "Ë": "E",
        "Î": "I", "Ï": "I",
        "Ô": "O", "Ö": "O",
        "Ù": "U", "Û": "U", "Ü": "U",
        "Ç": "C", "Ÿ": "Y"
    }

    for accent, lettre in accents.items():
        texte = texte.replace(accent, lettre)

    return texte


# Vérifier et préparer la clé
def preparer_cle(cle):
    cle = normaliser(cle)
    cle = "".join(c for c in cle if c in ALPHABET)

    if not cle:
        raise ValueError("La clé doit contenir des lettres.")

    return cle


# Chiffrement Vigenère
def chiffrer_vigenere(message, cle):

    message = normaliser(message)
    cle = preparer_cle(cle)

    resultat = ""
    j = 0

    for lettre in message:

        if lettre in ALPHABET:

            position = ALPHABET.index(lettre)
            decalage = ALPHABET.index(cle[j % len(cle)])

            nouvelle_position = (position + decalage) % 26

            resultat += ALPHABET[nouvelle_position]
            j += 1

        else:
            resultat += lettre

    return resultat


# Déchiffrement Vigenère
def dechiffrer_vigenere(message, cle):

    message = normaliser(message)
    cle = preparer_cle(cle)

    resultat = ""
    j = 0

    for lettre in message:

        if lettre in ALPHABET:

            position = ALPHABET.index(lettre)
            decalage = ALPHABET.index(cle[j % len(cle)])

            nouvelle_position = (position - decalage) % 26

            resultat += ALPHABET[nouvelle_position]
            j += 1

        else:
            resultat += lettre

    return resultat


# Tests
if __name__ == "__main__":

    print("Test 1 :")
    print(chiffrer_vigenere("ATTAQUE A L'AUBE", "CLE"))

    print("\nTest 2 :")
    print(chiffrer_vigenere("LA CLE, 14H", "TP"))
