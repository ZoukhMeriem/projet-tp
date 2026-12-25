# CryptoBox — Laboratoire interactif de cryptographie

CryptoBox est une application web pédagogique réalisée avec Python et Flask. Elle rassemble des méthodes de cryptographie classique, des exercices autour de RSA et de SHA-256, ainsi qu'une enquête forensique sur des empreintes d'images (TP 1 à TP 4).

L'application est conçue pour expérimenter et comprendre les algorithmes. Les chiffrements classiques et le RSA jouet ne sont pas adaptés à la protection de données réelles.

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Captures d'écran](#captures-décran)
- [Prérequis et installation](#prérequis-et-installation)
- [Lancement](#lancement)
- [Utilisation du laboratoire](#utilisation-du-laboratoire)
- [Détail des modules](#détail-des-modules)
- [Enquête BSD — TP 4](#enquête-bsd--tp-4)
- [API locale](#api-locale)
- [Tests](#tests)
- [Structure du projet](#structure-du-projet)
- [Dépannage](#dépannage)
- [Limites et sécurité](#limites-et-sécurité)

## Fonctionnalités

- Interface responsive en français avec six modules sélectionnables dans le laboratoire.
- Chiffrement et déchiffrement César, substitution, transposition et Vigenère.
- Attaques pédagogiques : force brute César, recherche de clé Vigenère à longueur connue, factorisation d'un petit module RSA et recherche SHA-256 sur quatre lettres majuscules.
- Création de clés, chiffrement et déchiffrement RSA jouet.
- Calcul d'empreintes SHA-256 pour un texte ou un fichier, et comparaison de deux fichiers.
- Enquête BSD : comparaison d'une trace avec les empreintes candidates, classement des scores et déchiffrement du message associé au suspect.
- Mini-cours interactifs en quatre diapositives pour chacune des six méthodes.
- Animations d'interface avec prise en compte du réglage système `prefers-reduced-motion`.

## Captures d'écran

Les images ci-dessous proviennent des captures fournies avec le projet.

### Accueil et navigation

![Page d'accueil de CryptoBox](docs/captures/accueil.png)

### César — force brute

![Résultats de la force brute César, parmi les 25 décalages testés](docs/captures/cesar-force-brute.png)

### Substitution

![Interface de chiffrement par substitution](docs/captures/substitution.png)

### Vigenère

![Interface de déchiffrement Vigenère](docs/captures/vigenere.png)

### RSA jouet

![Chiffrement d'un mot avec les paramètres RSA jouet](docs/captures/rsa-chiffrement.png)

### SHA-256 — comparaison de fichiers

![Comparaison des empreintes de deux fichiers](docs/captures/sha256-comparaison-fichiers.png)

### Enquête BSD — résultats

![Classement des empreintes et résultat de l'enquête BSD](docs/captures/enquete-bsd-resultats.png)

### Mini-cours

![Exemple de mini-cours interactif sur la méthode César](docs/captures/mini-cours.png)

La section « Les méthodes » présente aussi les six cartes ouvrant ces mini-cours :

![Cartes présentant les six méthodes de CryptoBox](docs/captures/cartes-methodes.png)

## Prérequis et installation

- Python 3 et `pip`.
- Un navigateur web récent.
- Une connexion Internet est nécessaire au chargement des polices web utilisées par l'interface ; l'application et ses calculs s'exécutent localement.

Ouvrir un terminal dans le dossier `CryptoBox_Web`, qui contient `app.py` et `requirements.txt`, puis créer un environnement virtuel :

```powershell
python -m venv .venv
```

Activer l'environnement dans PowerShell :

```powershell
.\.venv\Scripts\Activate.ps1
```

Installer les dépendances :

```powershell
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

Les dépendances déclarées sont :

- Flask 3.x ;
- OpenCV (`opencv-python`), NumPy et Pillow pour l'enquête BSD.

Si l'activation de l'environnement n'est pas souhaitée, les commandes peuvent être lancées directement avec `.venv\Scripts\python.exe`.

## Lancement

Depuis le dossier `CryptoBox_Web`, lancer le serveur de développement :

```powershell
python app.py
```

Ouvrir ensuite [http://127.0.0.1:5000](http://127.0.0.1:5000) dans le navigateur. Arrêter le serveur avec `Ctrl+C` dans le terminal.

Le serveur Flask est configuré en mode debug pour le développement local. Ne pas exposer ce serveur de développement à Internet.

## Utilisation du laboratoire

1. Dans la page d'accueil, ouvrir « Votre laboratoire ».
2. Choisir une méthode dans le menu circulaire.
3. Sélectionner l'opération souhaitée dans les onglets.
4. Saisir le texte, la clé ou les paramètres demandés. Pour les opérations SHA-256 sur fichier, choisir le ou les fichiers requis.
5. Cliquer sur le bouton de traitement. Le résultat ou l'erreur de validation s'affiche dans la zone de résultat.
6. Utiliser « Copier » lorsqu'il est proposé pour copier le résultat.

La section « Les méthodes » ouvre un mini-cours interactif pour chaque module. Les liens du menu permettent de passer directement à l'accueil, au laboratoire, aux méthodes ou à l'enquête BSD.

## Détail des modules

| Module | Opérations | Données et comportement |
|---|---|---|
| César | Chiffrer, déchiffrer, force brute | Texte en lettres A–Z et décalage numérique. La force brute affiche les 25 décalages de 1 à 25. |
| Substitution | Chiffrer, déchiffrer | Clé composée d'une permutation des 26 lettres A–Z, sans répétition. |
| Transposition | Chiffrer, déchiffrer | Mot-clé utilisé pour ordonner les colonnes ; les cases incomplètes sont complétées avec `X`. |
| Vigenère | Chiffrer, déchiffrer, casseur automatique | Clé alphabétique répétée ; le casseur demande la longueur de clé à rechercher et utilise une hypothèse fréquentielle. |
| RSA jouet | Fabriquer les clés, chiffrer un mot, déchiffrer des nombres, casser une clé publique | Texte A–Z converti lettre par lettre en nombres de 0 à 25 ; les clés sont calculées avec de petits paramètres. |
| SHA-256 | Empreinte texte, empreinte fichier, comparaison de fichiers, bonus 4 lettres | Empreinte d'un texte UTF-8 ou d'un fichier ; comparaison sur les empreintes complètes. Le bonus ne cherche que quatre lettres majuscules. |

### Algorithmes pédagogiques

#### César

Chaque lettre est décalée dans l'alphabet modulo 26. Le déchiffrement applique le décalage inverse. La force brute teste les clés de 1 à 25 et présente chaque texte obtenu.

#### Substitution

Chaque lettre de l'alphabet source est remplacée selon une clé de 26 lettres distinctes. La même clé permet le déchiffrement en recherchant la lettre chiffrée dans l'alphabet de substitution.

#### Transposition par colonnes

Le texte est placé dans une grille dont le nombre de colonnes dépend du mot-clé. Les colonnes sont lues dans l'ordre alphabétique des lettres de la clé. Le déchiffrement reconstruit la grille puis relit les lignes.

#### Vigenère

Les lettres sont normalisées en majuscules et les accents sont ramenés à leur lettre de base. Les caractères qui ne sont pas des lettres sont conservés sans consommer de caractère de clé. Le casseur automatique découpe les lettres par positions et suppose que la lettre la plus fréquente de chaque colonne correspond à `E` ; il s'agit d'une estimation pédagogique, pas d'une méthode garantie.

#### RSA jouet

1. Choisir deux nombres premiers distincts `p` et `q`.
2. Calculer `n = p × q` et `φ(n) = (p − 1) × (q − 1)`.
3. Choisir `e ≥ 2` premier avec `φ(n)`, puis chercher `d` tel que `(e × d) mod φ(n) = 1`.
4. Convertir `A` à `Z` en valeurs de `0` à `25`.
5. Chiffrer chaque valeur avec `c = m^e mod n` et déchiffrer avec `m = c^d mod n`.

La fonction de puissance modulaire du projet effectue les multiplications répétées et n'utilise volontairement pas `pow()`. L'option de cassage factorise `n` par essais successifs : elle est uniquement adaptée à de très petits exemples.

#### SHA-256

Le texte est encodé en UTF-8 avant le calcul. Les fichiers sont traités par blocs de 4096 octets afin de ne pas devoir les charger entièrement en mémoire. La comparaison de fichiers compare leurs empreintes SHA-256.

Le bonus teste toutes les chaînes possibles de quatre lettres majuscules, de `AAAA` à `ZZZZ` (soit `26⁴` possibilités). Il ne s'agit pas d'un outil de récupération de mots de passe général.

## Enquête BSD — TP 4

L'enquête compare la trace `TRACE USB.png` aux empreintes candidates du dossier `static/enquete`.

1. Dans le menu, ouvrir « Enquête BSD » puis cliquer sur « Lancer l'enquête ».
2. Le programme charge la trace et les images candidates en niveaux de gris.
3. Chaque image est redimensionnée, puis comparée à la zone centrale de la trace pour des rotations de `-60°` à `+60°`, par pas de `3°`. OpenCV calcule le score de similarité.
4. Les résultats sont triés du meilleur au moins bon. Seuls les scores strictement supérieurs à `0,60` comptent comme correspondances.
5. Le suspect retenu fournit la clé Vigenère pour déchiffrer le message. L'équipe 7 est affichée séparément comme contrôle et n'est pas traitée comme suspect.

Résultat de référence fourni avec les données du TP : **équipe 29**, clé **LILAS**, score d'environ **0,687** et code **TARTIFLETTE**. Le score affiché peut légèrement dépendre de l'environnement de calcul.

Les fichiers images nécessaires à l'enquête sont livrés dans `static/enquete`. Ne pas supprimer ni renommer la trace ou les fichiers candidats sans également mettre à jour leur liste dans `app.py`.

## API locale

L'interface communique avec deux routes Flask :

### `GET /`

Renvoie la page du laboratoire.

### `POST /api/run`

Lance une opération. Les requêtes peuvent être envoyées en JSON ou en formulaire. Pour les fichiers, utiliser `multipart/form-data`.

Les noms d'opération acceptés par le champ `method` sont :

| Module | Valeurs de `method` |
|---|---|
| César | `caesar-encrypt`, `caesar-decrypt`, `caesar-brute` |
| Substitution | `sub-encrypt`, `sub-decrypt` |
| Transposition | `trans-encrypt`, `trans-decrypt` |
| Vigenère | `vig-encrypt`, `vig-decrypt`, `vig-crack` |
| RSA jouet | `rsa-keys`, `rsa-encrypt`, `rsa-decrypt`, `rsa-crack` |
| SHA-256 | `sha-text`, `sha-file`, `sha-compare`, `sha-crack4` |

Exemple JSON pour chiffrer `BONJOUR` avec César et le décalage 3 :

```json
{
  "method": "caesar-encrypt",
  "message": "BONJOUR",
  "key": 3
}
```

Les réponses suivent la forme `{"ok": true, "result": ...}` en cas de succès et `{"ok": false, "error": "..."}` en cas d'erreur. Les opérations fichier utilisent les champs d'upload `file`, ou `file1` et `file2` pour la comparaison.

### `POST /api/enquete`

Lance l'analyse des empreintes du TP 4. Cette route utilise les images locales de `static/enquete` et ne nécessite pas de corps de requête.

## Tests

Depuis le dossier `CryptoBox_Web`, exécuter les vérifications disponibles pour le TP 3 :

```powershell
python tests_tp3.py
```

Le script vérifie des cas de référence RSA (génération de clés, puissance modulaire, chiffrement, déchiffrement et factorisation) et SHA-256 (textes de référence et recherche de `FZQV`). Il affiche `Tous les tests TP3 sont réussis.` si toutes les assertions passent.

## Structure du projet

```text
CryptoBox_Web/
├── app.py                       # Application Flask et routes API
├── requirements.txt             # Dépendances Python
├── tests_tp3.py                 # Vérifications automatisées du TP 3
├── CryptoBox/
│   ├── cesar.py                 # César et force brute
│   ├── substitution.py          # Substitution monoalphabétique
│   ├── transposition.py         # Transposition par colonnes
│   ├── vigenere.py              # Chiffrement/déchiffrement Vigenère
│   ├── casseur_vigenere.py      # Casseur Vigenère fréquentiel
│   ├── rsa_jouet.py             # RSA pédagogique
│   ├── empreintes.py            # Fonctions SHA-256
│   └── casseur_sha.py           # Recherche sur quatre lettres
├── templates/
│   └── index.html               # Structure de la page et mini-cours
├── static/
│   ├── css/style.css            # Thème, mise en page et animations
│   ├── js/app.js                # Interactions et appels API
│   └── enquete/                 # Trace USB et images candidates du TP 4
└── docs/
    └── captures/                # Captures d'écran intégrées à ce README
```

## Dépannage

- **`python` n'est pas reconnu** : vérifier l'installation de Python et que la commande `python` est disponible dans le terminal. Sous Windows, la commande `py` peut aussi être utilisée.
- **Un module Python est introuvable** : activer le bon environnement virtuel, puis exécuter `python -m pip install -r requirements.txt` depuis `CryptoBox_Web`.
- **L'enquête BSD échoue** : vérifier que les dépendances OpenCV, NumPy et Pillow sont installées et que tous les fichiers de `static/enquete` sont présents avec leur nom d'origine.
- **Le navigateur n'affiche pas la page** : vérifier que `python app.py` est toujours en cours et utiliser exactement `http://127.0.0.1:5000`.
- **Une méthode refuse l'entrée** : vérifier le format demandé. Certaines méthodes classiques n'acceptent que des lettres A–Z ; RSA attend un mot sans espaces pour le chiffrement et une suite de nombres pour le déchiffrement.

## Limites et sécurité

- César, substitution, transposition et Vigenère sont des algorithmes classiques vulnérables et ne doivent pas protéger des informations confidentielles.
- RSA est volontairement une version jouet : les calculs, les clés et la factorisation par essais sont adaptés aux exercices seulement. Ne pas réutiliser cette implémentation en production.
- SHA-256 est une fonction de hachage à sens unique, pas un algorithme de chiffrement. Une empreinte permet de comparer l'intégrité de contenus, mais ne permet pas de retrouver un texte quelconque.
- Le serveur intégré est un serveur de développement Flask en mode debug ; il est destiné à un usage local.
