
from cesar import chiffrer, dechiffrer, force_brute
from substitution import chiffrer_substitution, dechiffrer_substitution
from transposition import chiffrer_transposition, dechiffrer_transposition
from vigenere import chiffrer_vigenere, dechiffrer_vigenere
from casseur_vigenere import casser_vigenere


def menu():

    while True:
        print("\n========== CRYPTOBOX ==========")

        print("\n--- César ---")
        print("1. Chiffrement César")
        print("2. Déchiffrement César")
        print("3. Force brute César")

        print("\n--- Substitution ---")
        print("4. Chiffrement Substitution")
        print("5. Déchiffrement Substitution")

        print("\n--- Transposition ---")
        print("6. Chiffrement Transposition")
        print("7. Déchiffrement Transposition")

        print("\n--- Vigenère ---")
        print("8. Chiffrement Vigenère")
        print("9. Déchiffrement Vigenère")
        print("10. Casseur automatique Vigenère")

        print("\n0. Quitter")

        choix = input("\nVotre choix : ")

        if choix == "1":
            message = input("Message : ")
            k = int(input("Clé César : "))
            print("Résultat :", chiffrer(message, k))

        elif choix == "2":
            message = input("Message : ")
            k = int(input("Clé César : "))
            print("Résultat :", dechiffrer(message, k))

        elif choix == "3":
            message = input("Message : ")
            force_brute(message)

        elif choix == "4":
            message = input("Message : ")
            cle = input("Clé de 26 lettres : ")
            print("Résultat :", chiffrer_substitution(message, cle))

        elif choix == "5":
            message = input("Message : ")
            cle = input("Clé de 26 lettres : ")
            print("Résultat :", dechiffrer_substitution(message, cle))

        elif choix == "6":
            message = input("Message : ")
            cle = input("Mot-clé : ")
            print("Résultat :", chiffrer_transposition(message, cle))

        elif choix == "7":
            message = input("Message : ")
            cle = input("Mot-clé : ")
            print("Résultat :", dechiffrer_transposition(message, cle))

        elif choix == "8":
            message = input("Message : ")
            cle = input("Clé Vigenère : ")
            print("Résultat :", chiffrer_vigenere(message, cle))

        elif choix == "9":
            message = input("Message : ")
            cle = input("Clé Vigenère : ")
            print("Résultat :", dechiffrer_vigenere(message, cle))

        elif choix == "10":
            message = input("Texte chiffré : ")
            longueur = int(input("Longueur de la clé : "))

            cle, resultat = casser_vigenere(message, longueur)

            print("\nClé trouvée :", cle)
            print("\nTexte déchiffré :")
            print(resultat)

        elif choix == "0":
            print("Merci d'avoir utilisé CryptoBox !")
            break

        else:
            print("Choix invalide !")


if __name__ == "__main__":
    menu()
