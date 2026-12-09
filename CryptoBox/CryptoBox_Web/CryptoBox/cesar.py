
ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


# Chiffrement César
def chiffrer(message, k):

    message = message.strip().upper()
    resultat = ""

    for lettre in message:
        if lettre not in ALPHABET:
            raise ValueError("Message invalide : utilisez uniquement A-Z.")

        position = ALPHABET.index(lettre)
        nouvelle_position = (position + k) % 26
        resultat += ALPHABET[nouvelle_position]

    return resultat


# Déchiffrement César
def dechiffrer(message, k):
    return chiffrer(message, -k)


# Force brute
def force_brute(message):

    for k in range(1, 26):
        resultat = dechiffrer(message, k)
        print("Clé", k, ":", resultat)


# Tests
if __name__ == "__main__":

    print("Chiffrement :", chiffrer("BONJOUR", 3))
    print("Déchiffrement :", dechiffrer("ERQMRXU", 3))

    print("\nForce brute :")
    force_brute("ERQMRXU")
