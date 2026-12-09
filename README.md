# CryptoBox Web — TP 1, 2 et 3

Application web pédagogique développée en Python avec Flask. Interface en bleu nuit, bleu roi et vert pomme.

## Fonctionnalités

### Briques précédentes
- César : chiffrement, déchiffrement et force brute.
- Substitution : chiffrement et déchiffrement.
- Transposition : chiffrement et déchiffrement.
- Vigenère : chiffrement, déchiffrement et casseur simple.

### TP 3 — RSA jouet et SHA-256
- RSA : calcul de `n`, `φ(n)` et de `d`, chiffrement et déchiffrement lettre par lettre.
- La fonction `puissance_mod()` effectue exactement des multiplications répétées et **n'utilise pas `pow()`**.
- Vérification des nombres premiers et de la condition `PGCD(e, φ(n)) = 1`.
- SHA-256 d'un texte et d'un fichier.
- Comparaison de deux fichiers par leurs empreintes.
- Bonus : recherche exhaustive d’un mot de passe de 4 lettres majuscules (AAAA à ZZZZ).

> RSA est volontairement un RSA jouet conforme au TP. Il ne doit pas être utilisé pour protéger de vraies données. SHA-256 sert à vérifier l'intégrité ; ce n'est pas un chiffrement.

## Installation sous Windows
1. Décompresser le dossier et l'ouvrir dans VS Code.
2. Ouvrir un terminal dans `CryptoBox_Web`.
3. Créer et activer un environnement virtuel :
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```
4. Installer les dépendances :
   ```bash
   pip install -r requirements.txt
   ```
5. Lancer :
   ```bash
   python app.py
   ```
6. Ouvrir `http://127.0.0.1:5000`.

## Organisation
- `app.py` : serveur Flask et API.
- `CryptoBox/cesar.py`, `substitution.py`, `transposition.py`, `vigenere.py`, `casseur_vigenere.py` : briques précédentes.
- `CryptoBox/rsa_jouet.py` : RSA codé manuellement et factorisation pédagogique.
- `CryptoBox/casseur_sha.py` : recherche exhaustive du mot de passe de 4 lettres.
- `CryptoBox/empreintes.py` : calcul SHA-256 avec la bibliothèque standard `hashlib`.
- `templates/index.html` : structure de l'interface.
- `static/css/style.css` : mise en forme.
- `static/js/app.js` : interactions du site.

## Comment fonctionne RSA dans notre programme
1. L'utilisateur fournit `p`, `q` et `e`.
2. Le programme calcule `n = p × q` et `φ(n) = (p-1) × (q-1)`.
3. Il vérifie que `e` et `φ(n)` sont premiers entre eux.
4. Il cherche `d` en essayant 1, 2, 3, ... jusqu'à obtenir `(e × d) mod φ(n) = 1`.
5. Pour chaque lettre, A vaut 0, B vaut 1, ..., Z vaut 25.
6. Le chiffrement applique `puissance_mod(m, e, n)` ; le déchiffrement applique `puissance_mod(c, d, n)`.

## Comment fonctionne SHA-256
- Texte : le texte est encodé en UTF-8 puis transmis à `hashlib.sha256`.
- Fichier : le contenu est lu par blocs de 4096 octets, puis chaque bloc est ajouté au calcul.
- Comparaison : les deux empreintes sont comparées. Si elles sont égales, les fichiers ont le même contenu avec une très forte probabilité.

## Tests du TP 3
- RSA : `p=5, q=11, e=3` donne `n=55`, `φ=40`, `d=27`.
- RSA : chiffrer `9` donne `14`, puis déchiffrer `14` donne `9`.
- SHA-256 : `abc` donne `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`.
- SHA-256 : texte vide donne `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.
- SHA-256 : `BSD` donne `49d9777da612e1f4e9269fa9f93ea324a66f9dcc7722ad812de124ef3f266d93`.
- RSA : `p=61, q=53, e=17` donne `d=2753` ; chiffrer `65` donne `2790`.

## Groupe 7 — résultats des défis
Les trois résultats sont obtenus avec les fonctions des modules `rsa_jouet.py` et `casseur_sha.py` :
- Flag RSA : `DGFNEQXD`
- Flag casse RSA : `SLRPNKTC`
- Bonus SHA-256 : `FZQV`


## Interface premium
La version interface premium ajoute un arrière-plan animé (halos lumineux bleu roi/vert pomme, grille numérique en mouvement, étoiles discrètes et ligne de balayage), avec prise en charge de `prefers-reduced-motion` pour limiter les animations si l'utilisateur le demande.


## Palette Rose Lilas
Identité visuelle mise à jour : bleu nuit profond `#101326`, rose lilas `#E5BDDF` (RGB 229, 189, 223 ; CMYK 0, 18, 3, 10) et blanc `#FFFFFF`. Les animations de fond utilisent désormais des halos lilas et une grille lumineuse douce.


## Animations et interactions
Cette version ajoute des particules en mouvement, des halos lilas respirants, une grille animée, une ligne de balayage, une entrée progressive des sections et des micro-interactions au survol/focus des cartes, boutons et champs. Les animations respectent le réglage système de réduction des mouvements.
