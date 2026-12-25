from CryptoBox.rsa_jouet import fabriquer_cles, puissance_mod, chiffrer_mot, chiffrer_nombres, dechiffrer_mot, casser_cle_publique
from CryptoBox.empreintes import empreinte_texte
from CryptoBox.casseur_sha import casser_sha256_4

cles = fabriquer_cles(5, 11, 3)
assert (cles["n"], cles["phi"], cles["d"]) == (55, 40, 27)
assert puissance_mod(9, 3, 55) == 14
assert puissance_mod(14, 27, 55) == 9
assert chiffrer_mot("BSD", 3, 55) == [1, 2, 27]
assert fabriquer_cles(61, 53, 17)["d"] == 2753
assert chiffrer_nombres([65], 17, 3233) == [2790]
assert casser_cle_publique(12871, 11)["d"] == 2291
assert chiffrer_mot("A", 17, 3233) == [0]
assert empreinte_texte("abc") == "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
assert empreinte_texte("") == "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
assert empreinte_texte("BSD") == "49d9777da612e1f4e9269fa9f93ea324a66f9dcc7722ad812de124ef3f266d93"
assert casser_sha256_4("7e9b19fae03c4cce741816b91122f1f53883769dd3e136c720ae429756494717") == "FZQV"
print("Tous les tests TP3 sont réussis.")
