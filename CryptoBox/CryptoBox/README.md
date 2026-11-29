CryptoBox – TP 1 et TP 2 : Cryptographie classique

Présentation

CryptoBox est un outil développé en Python dans le cadre des travaux pratiques de cryptographie. Il permet de chiffrer et déchiffrer des messages avec plusieurs méthodes classiques.

Fonctionnalités

1. Chiffrement de César

- Chiffrement avec une clé numérique.
- Déchiffrement.
- Force brute : test des 25 clés possibles.

2. Chiffrement par substitution

- Chiffrement avec un alphabet de substitution de 26 lettres.
- Déchiffrement avec la même clé.

3. Transposition par colonnes

- Chiffrement avec un mot-clé.
- Déchiffrement avec le même mot-clé.
- Remplissage des dernières cases avec des X.

4. Chiffrement de Vigenère

- Chiffrement avec une clé alphabétique.
- Déchiffrement avec la même clé.
- Conversion en majuscules et suppression des accents.
- Conservation des espaces, chiffres et signes de ponctuation.
- La clé avance uniquement sur les lettres.

5. Casseur automatique de Vigenère

- Recherche de la clé lorsque sa longueur est connue.
- Découpage du texte en colonnes.
- Analyse de la fréquence des lettres.
- Recherche de la clé et déchiffrement automatique du message.

Technologies utilisées

- Python
- Visual Studio Code
- GitHub

Organisation du projet

CryptoBox/
├── cesar.py
├── substitution.py
├── transposition.py
├── vigenere.py
├── casseur_vigenere.py
├── main.py
└── README.md

Exécution

Lancer l'application avec la commande :

python main.py

Tests

Les méthodes de chiffrement et de déchiffrement sont vérifiées avec les exemples fournis dans les TP.

Pour Vigenère, deux exemples de test sont fournis dans le TP2.

Auteurs

Projet réalisé en binôme :

- Meriem Zoukh
- Fayrouz Ouarti

Module : Bio et Sécurisation des Données.
