import hashlib


def empreinte_texte(texte):
    """Retourne l'empreinte SHA-256 du texte encodé en UTF-8."""
    return hashlib.sha256(texte.encode("utf-8")).hexdigest()


def empreinte_fichier(chemin):
    """Calcule le SHA-256 d'un fichier sans le charger entièrement en mémoire."""
    sha = hashlib.sha256()
    with open(chemin, "rb") as fichier:
        while True:
            bloc = fichier.read(4096)
            if not bloc:
                break
            sha.update(bloc)
    return sha.hexdigest()


def comparer_fichiers(chemin1, chemin2):
    empreinte1 = empreinte_fichier(chemin1)
    empreinte2 = empreinte_fichier(chemin2)
    return {
        "identiques": empreinte1 == empreinte2,
        "empreinte1": empreinte1,
        "empreinte2": empreinte2
    }
