ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def est_premier(nombre):
    """Teste si un entier est premier, sans bibliothèque externe."""
    if nombre < 2:
        return False
    diviseur = 2
    while diviseur * diviseur <= nombre:
        if nombre % diviseur == 0:
            return False
        diviseur += 1
    return True


def pgcd(a, b):
    """Calcule le PGCD avec l'algorithme d'Euclide."""
    while b != 0:
        a, b = b, a % b
    return abs(a)


def puissance_mod(m, exposant, n):
    """Calcule m^exposant modulo n par multiplications répétées.
    Cette fonction n'utilise volontairement pas pow().
    """
    if n <= 0 or exposant < 0:
        raise ValueError("n doit être positif et l'exposant non négatif.")
    resultat = 1
    for _ in range(exposant):
        resultat = (resultat * m) % n
    return resultat


def fabriquer_cles(p, q, e):
    p, q, e = int(p), int(q), int(e)
    if not est_premier(p) or not est_premier(q):
        raise ValueError("p et q doivent être des nombres premiers.")
    if p == q:
        raise ValueError("p et q doivent être différents.")
    n = p * q
    if n <= 25:
        raise ValueError("Il faut n > 25 pour coder toutes les lettres.")
    phi = (p - 1) * (q - 1)
    if e < 2 or pgcd(e, phi) != 1:
        raise ValueError("e doit être supérieur ou égal à 2 et premier avec φ(n).")
    d = 1
    while (e * d) % phi != 1:
        d += 1
    return {"n": n, "phi": phi, "e": e, "d": d}


def chiffrer_nombres(valeurs, e, n):
    e, n = int(e), int(n)
    if e < 1 or n <= 25:
        raise ValueError("Clé publique invalide : e doit être positif et n > 25.")
    resultat = []
    for valeur in valeurs:
        valeur = int(valeur)
        if not 0 <= valeur < n:
            raise ValueError("Chaque nombre à chiffrer doit être compris entre 0 et n-1.")
        resultat.append(puissance_mod(valeur, e, n))
    return resultat


def dechiffrer_nombres(valeurs, d, n):
    d, n = int(d), int(n)
    if d < 1 or n <= 25:
        raise ValueError("Clé privée invalide : d doit être positif et n > 25.")
    resultat = []
    for valeur in valeurs:
        valeur = int(valeur)
        if not 0 <= valeur < n:
            raise ValueError("Chaque nombre chiffré doit être compris entre 0 et n-1.")
        clair = puissance_mod(valeur, d, n)
        if not 0 <= clair <= 25:
            raise ValueError("Le résultat ne correspond pas à une lettre A-Z.")
        resultat.append(clair)
    return resultat


def texte_vers_nombres(texte):
    texte = texte.strip().upper()
    if not texte or any(lettre not in ALPHABET for lettre in texte):
        raise ValueError("Saisissez un mot non vide contenant uniquement A-Z, sans espaces ni accents.")
    return [ALPHABET.index(lettre) for lettre in texte]


def nombres_vers_texte(valeurs):
    if any(not 0 <= int(v) <= 25 for v in valeurs):
        raise ValueError("Les valeurs claires doivent être comprises entre 0 et 25.")
    return "".join(ALPHABET[int(v)] for v in valeurs)


def parser_nombres(texte):
    try:
        valeurs = [int(x) for x in texte.replace(",", " ").split()]
    except ValueError:
        raise ValueError("Entrez une suite de nombres séparés par des espaces.")
    if not valeurs:
        raise ValueError("Entrez au moins un nombre.")
    return valeurs


def chiffrer_mot(texte, e, n):
    valeurs = texte_vers_nombres(texte)
    return chiffrer_nombres(valeurs, e, n)


def dechiffrer_mot(chiffre, d, n):
    valeurs = parser_nombres(chiffre) if isinstance(chiffre, str) else chiffre
    return nombres_vers_texte(dechiffrer_nombres(valeurs, d, n))


def casser_cle_publique(n, e):
    """Factorise un petit n par essais successifs et retrouve d."""
    n, e = int(n), int(e)
    if n <= 25 or e < 2:
        raise ValueError("Clé publique invalide : n > 25 et e >= 2 sont nécessaires.")
    p = 2
    while p * p <= n and n % p != 0:
        p += 1
    if p * p > n:
        raise ValueError("Impossible de factoriser n en deux facteurs premiers avec cette méthode.")
    q = n // p
    if p * q != n or not est_premier(p) or not est_premier(q) or p == q:
        raise ValueError("n doit être le produit de deux nombres premiers distincts.")
    phi = (p - 1) * (q - 1)
    if pgcd(e, phi) != 1:
        raise ValueError("e n'est pas premier avec φ(n) : aucune clé privée RSA valide.")
    d = 1
    while (e * d) % phi != 1:
        d += 1
    return {"p": p, "q": q, "phi": phi, "n": n, "e": e, "d": d}
