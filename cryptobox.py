#!/usr/bin/env python3
"""CryptoBox - brique 1 : César, substitution, transposition par colonnes.

Conventions : lettres majuscules A-Z uniquement, sans espaces ni accents.
Aucune bibliothèque de cryptographie n'est utilisée.
"""
import sys

ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def nettoyer(texte):
    """Met en majuscules et ne garde que A-Z."""
    return "".join(c for c in texte.upper() if "A" <= c <= "Z")


# ---------- César ----------
def cesar_chiffrer(m, k):
    return "".join(chr((ord(c) - 65 + k) % 26 + 65) for c in nettoyer(m))


def cesar_dechiffrer(c, k):
    return cesar_chiffrer(c, -k)


def cesar_force_brute(c):
    """Retourne la liste des 25 candidats (k, texte)."""
    return [(k, cesar_dechiffrer(c, k)) for k in range(1, 26)]


# ---------- Substitution ----------
def verifier_cle_subst(cle):
    cle = nettoyer(cle)
    if len(cle) != 26 or set(cle) != set(ALPHABET):
        raise ValueError("La clé doit être une permutation des 26 lettres.")
    return cle


def subst_chiffrer(m, cle):
    cle = verifier_cle_subst(cle)
    table = {ALPHABET[i]: cle[i] for i in range(26)}
    return "".join(table[c] for c in nettoyer(m))


def subst_dechiffrer(c, cle):
    cle = verifier_cle_subst(cle)
    table = {cle[i]: ALPHABET[i] for i in range(26)}
    return "".join(table[x] for x in nettoyer(c))


# ---------- Transposition par colonnes ----------
def ordre_colonnes(mot_cle):
    """Indices des colonnes dans l'ordre alphabétique des lettres (égalités : de gauche à droite)."""
    mot_cle = nettoyer(mot_cle)
    if not mot_cle:
        raise ValueError("Mot-clé vide.")
    return sorted(range(len(mot_cle)), key=lambda i: (mot_cle[i], i))


def transp_chiffrer(m, mot_cle):
    m = nettoyer(m)
    n = len(nettoyer(mot_cle))
    while len(m) % n:
        m += "X"
    lignes = [m[i:i + n] for i in range(0, len(m), n)]
    return "".join("".join(l[col] for l in lignes) for col in ordre_colonnes(mot_cle))


def transp_dechiffrer(c, mot_cle):
    c = nettoyer(c)
    n = len(nettoyer(mot_cle))
    if len(c) % n:
        raise ValueError("Longueur incompatible avec le mot-clé.")
    h = len(c) // n
    grille = [[""] * n for _ in range(h)]
    pos = 0
    for col in ordre_colonnes(mot_cle):
        for r in range(h):
            grille[r][col] = c[pos]
            pos += 1
    return "".join("".join(l) for l in grille)


# ---------- Interface terminal ----------
def aide():
    print("""Usage :
  cryptobox.py cesar enc|dec <texte> <k>
  cryptobox.py cesar brute <texte>
  cryptobox.py subst enc|dec <texte> <cle26>
  cryptobox.py transp enc|dec <texte> <motcle>
  cryptobox.py test
  cryptobox.py defi            (résout le challenge binôme 07)""")


def tests():
    assert cesar_chiffrer("BONJOUR", 3) == "ERQMRXU"
    assert cesar_dechiffrer("ERQMRXU", 3) == "BONJOUR"
    cle = "QWERTYUIOPASDFGHJKLZXCVBNM"
    assert subst_chiffrer("ATTAQUE", cle) == "QZZQJXT"
    assert subst_dechiffrer("QZZQJXT", cle) == "ATTAQUE"
    assert transp_chiffrer("RENDEZVOUSAMIDI", "PORTE") == "ESIEVMRZANOIDUD"
    assert transp_dechiffrer("ESIEVMRZANOIDUD", "PORTE") == "RENDEZVOUSAMIDI"
    print("Tous les tests passent.")


def defi():
    msg = "ITTNIDTDFDED"
    s = subst_dechiffrer(msg, "YODPXHWARTCJVQMSKELZFUBNIG")  # couche 3
    for k in range(1, 26):
        t = transp_dechiffrer(cesar_dechiffrer(s, k), "CITRON")  # couches 2 puis 1
        print(f"k={k:2d}  {t}")


def main(a):
    if len(a) < 2:
        return aide()
    if a[1] == "test":
        return tests()
    if a[1] == "defi":
        return defi()
    algo, op = a[1], a[2]
    if algo == "cesar" and op == "brute":
        for k, t in cesar_force_brute(a[3]):
            print(f"k={k:2d}  {t}")
    elif algo == "cesar":
        k = int(a[4])
        print(cesar_chiffrer(a[3], k) if op == "enc" else cesar_dechiffrer(a[3], k))
    elif algo == "subst":
        print(subst_chiffrer(a[3], a[4]) if op == "enc" else subst_dechiffrer(a[3], a[4]))
    elif algo == "transp":
        print(transp_chiffrer(a[3], a[4]) if op == "enc" else transp_dechiffrer(a[3], a[4]))
    else:
        aide()


if __name__ == "__main__":
    main(sys.argv)
    
