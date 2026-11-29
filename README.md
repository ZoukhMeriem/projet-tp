# CryptoBox – TP 1 et TP 2 : Cryptographie classique

## Présentation

CryptoBox est un outil développé en Python dans le cadre du TP 1 de cryptographie. Il permet de chiffrer et déchiffrer des messages avec cinq méthodes classiques.

## Fonctionnalités

### 1. Chiffrement de César

- Chiffrement avec une clé numérique.
- Déchiffrement.
- Force brute : test des 25 clés possibles.

### 2. Chiffrement par substitution

- Chiffrement avec un alphabet de substitution de 26 lettres.
- Déchiffrement avec la même clé.

### 3. Transposition par colonnes

- Chiffrement avec un mot-clé.
- Déchiffrement avec le même mot-clé.
- Remplissage des dernières cases avec des X.

### 4. Chiffrement de Vigenère

- Chiffrement avec un mot-clé.
- Déchiffrement avec le même mot-clé.

### 5. Casseur de Vigenère

- Déchiffrement automatique à partir de la longueur de la clé.
- Analyse de la fréquence des lettres pour retrouver la clé.

## Technologies utilisées

- Python
- Visual Studio Code
- GitHub

## Organisation du projet

```text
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
Les trois méthodes ont été testées avec les exemples fournis dans le TP.

Auteur
Projet réalisé dans le cadre du TP 1 – CryptoBox.
