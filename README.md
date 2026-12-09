# CryptoBox — Laboratoire web de cryptographie

**CryptoBox** est une plateforme web pédagogique qui regroupe plusieurs méthodes classiques de chiffrement et des outils de vérification d'intégrité. Elle permet de tester les algorithmes depuis une interface graphique, sans devoir utiliser uniquement la ligne de commande.

## Aperçu de l'interface

L'interface utilise une identité visuelle **bleu nuit, rose lilas et blanc** :
- Bleu nuit : `#101326`
- Rose lilas : `#E5BDDF` — RGB `229, 189, 223` — CMYK `0, 18, 3, 10`
- Blanc : `#FFFFFF`

### Page d'accueil

La page d'accueil présente CryptoBox et donne accès au laboratoire et aux méthodes.

![Page d'accueil CryptoBox](docs/captures/01-accueil.png)

Une seconde capture montre l'animation de la page d'accueil :

![Accueil avec animation](docs/captures/02-accueil-animation.webp)

### Laboratoire

Le laboratoire est l'espace de travail principal. L'utilisateur choisit une méthode dans le menu circulaire à gauche, puis utilise l'outil correspondant dans le panneau de droite.

![Espace laboratoire](docs/captures/03-laboratoire.png)

Exemple de l'outil de transposition par colonnes :

![Outil transposition](docs/captures/04-laboratoire-transposition.png)

### Présentation des méthodes

La page « Les méthodes » présente les six familles d'outils disponibles.

![Cartes des méthodes](docs/captures/05-methodes.png)

Autre capture de la présentation des méthodes :

![Détail de la page méthodes](docs/captures/06-methodes-detail.png)

## Fonctionnalités

### Méthodes de chiffrement classiques
- **César** : chiffrement, déchiffrement et force brute des 25 décalages possibles.
- **Substitution** : chiffrement et déchiffrement avec un alphabet de substitution.
- **Transposition** : chiffrement et déchiffrement par colonnes à l'aide d'un mot-clé.
- **Vigenère** : chiffrement, déchiffrement et outil de cassage simple.

### RSA pédagogique — TP 3
- Génération des clés à partir de `p`, `q` et `e`.
- Calcul de `n = p × q` et de `φ(n) = (p − 1) × (q − 1)`.
- Recherche de la clé privée `d` vérifiant `(e × d) mod φ(n) = 1`.
- Chiffrement et déchiffrement des lettres représentées par les valeurs `A = 0` à `Z = 25`.
- Casse pédagogique d'une clé publique par factorisation de `n`.

La fonction `puissance_mod()` réalise l'exponentiation modulaire par multiplications répétées, sans utiliser la fonction intégrée `pow()`.

> **Attention :** RSA est implémenté ici comme un exercice pédagogique de petite taille. Il ne protège pas des données réelles.

### SHA-256 — TP 3
- Calcul de l'empreinte SHA-256 d'un texte.
- Calcul de l'empreinte SHA-256 d'un fichier.
- Comparaison de deux fichiers à partir de leurs empreintes.
- Bonus : recherche exhaustive d'un mot de passe de quatre lettres majuscules (`AAAA` à `ZZZZ`) à partir d'une empreinte fournie.

SHA-256 est une fonction de hachage : elle calcule une empreinte et ne permet pas de déchiffrer le texte. Elle sert notamment à vérifier l'intégrité.

## Technologies utilisées
- **Python** pour les algorithmes et le traitement.
- **Flask** pour le serveur web et les routes de l'application.
- **HTML** pour la structure des pages.
- **CSS** pour le thème graphique et les animations.
- **JavaScript** pour les interactions entre l'interface et le serveur.
- **hashlib** (bibliothèque standard Python) pour SHA-256.

## Installation et lancement sous Windows

1. Décompresser l'archive ZIP.
2. Ouvrir le dossier `CryptoBox_Web` dans Visual Studio Code.
3. Ouvrir un terminal dans ce dossier.
4. Créer un environnement virtuel :

   ```bash
   python -m venv venv
   ```

5. Activer l'environnement virtuel :

   ```bash
   venv\Scripts\activate
   ```

6. Installer les dépendances :

   ```bash
   pip install -r requirements.txt
   ```

7. Démarrer l'application :

   ```bash
   python app.py
   ```

8. Ouvrir cette adresse dans le navigateur :

   ```text
   http://127.0.0.1:5000
   ```

Pour arrêter le serveur, revenir au terminal et appuyer sur `Ctrl + C`.

## Organisation du projet

```text
CryptoBox_Web/
├── app.py
├── requirements.txt
├── tests_tp3.py
├── README.md
├── CryptoBox/
│   ├── cesar.py
│   ├── substitution.py
│   ├── transposition.py
│   ├── vigenere.py
│   ├── casseur_vigenere.py
│   ├── rsa_jouet.py
│   ├── empreintes.py
│   └── casseur_sha.py
├── templates/
│   └── index.html
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
└── docs/
    └── captures/
        ├── 01-accueil.png
        ├── 02-accueil-animation.webp
        ├── 03-laboratoire.png
        ├── 04-laboratoire-transposition.png
        ├── 05-methodes.png
        └── 06-methodes-detail.png
```

## Rôle des principaux fichiers

| Fichier | Rôle |
|---|---|
| `app.py` | Démarre Flask et reçoit les demandes envoyées par l'interface. |
| `CryptoBox/cesar.py` | Algorithme de César et force brute. |
| `CryptoBox/substitution.py` | Chiffrement et déchiffrement par substitution. |
| `CryptoBox/transposition.py` | Chiffrement et déchiffrement par transposition. |
| `CryptoBox/vigenere.py` | Chiffrement et déchiffrement de Vigenère. |
| `CryptoBox/casseur_vigenere.py` | Outil de cassage simple de Vigenère. |
| `CryptoBox/rsa_jouet.py` | Fonctions RSA pédagogiques. |
| `CryptoBox/empreintes.py` | Calcul des empreintes SHA-256 de textes. |
| `CryptoBox/casseur_sha.py` | Recherche exhaustive de quatre lettres majuscules. |
| `templates/index.html` | Structure de l'interface web. |
| `static/css/style.css` | Apparence, disposition et animations. |
| `static/js/app.js` | Gestion des interactions côté navigateur. |
| `tests_tp3.py` | Tests associés aux fonctions du TP 3. |

## Quelques valeurs de test

- RSA avec `p = 5`, `q = 11`, `e = 3` : `n = 55`, `φ(n) = 40`, `d = 27`.
- SHA-256 du texte `abc` :

  ```text
  ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad
  ```

## Défis du groupe 7

Résultats consignés pour les défis du groupe 7 :
- Flag RSA : `DGFNEQXD`
- Flag de casse RSA : `SLRPNKTC`
- Bonus SHA-256 : `FZQV`

## Animations et accessibilité

Le thème Rose Lilas comprend des halos lumineux, des particules, une grille et des effets de mouvement sur certains éléments de l'interface. Les animations tiennent compte du réglage système `prefers-reduced-motion`, afin de limiter les mouvements lorsque l'utilisateur a activé cette préférence.

---
**Projet pédagogique CryptoBox — TP de cryptographie.**
