import hashlib
import itertools
import string


def casser_sha256_4(empreinte_cible):
    """Essaie tous les mots de 4 lettres majuscules, de AAAA à ZZZZ."""
    cible = empreinte_cible.strip().lower()
    if len(cible) != 64 or any(c not in '0123456789abcdef' for c in cible):
        raise ValueError('Entrez une empreinte SHA-256 valide de 64 caractères hexadécimaux.')
    alphabet = string.ascii_uppercase
    for lettres in itertools.product(alphabet, repeat=4):
        mot = ''.join(lettres)
        empreinte = hashlib.sha256(mot.encode('utf-8')).hexdigest()
        if empreinte == cible:
            return mot
    return None
