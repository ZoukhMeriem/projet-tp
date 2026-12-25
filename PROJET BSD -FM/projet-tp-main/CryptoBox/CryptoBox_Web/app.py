from flask import Flask, render_template, request, jsonify
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "CryptoBox"))

from cesar import chiffrer, dechiffrer, force_brute
from substitution import chiffrer_substitution, dechiffrer_substitution
from transposition import chiffrer_transposition, dechiffrer_transposition
from vigenere import chiffrer_vigenere, dechiffrer_vigenere
from casseur_vigenere import casser_vigenere
from rsa_jouet import fabriquer_cles, chiffrer_mot, dechiffrer_mot, casser_cle_publique
from empreintes import empreinte_texte
from casseur_sha import casser_sha256_4

app = Flask(__name__)

@app.get("/")
def home():
    return render_template("index.html")

@app.post("/api/run")
def run_algorithm():
    data = request.get_json(silent=True) or request.form.to_dict()
    method = data.get("method", "")
    message = data.get("message", "")
    key = data.get("key", "")

    try:
        if method == "rsa-keys":
            keys = fabriquer_cles(data.get("p"), data.get("q"), data.get("e"))
            result = {"public": {"n": keys["n"], "e": keys["e"]},
                      "private": {"n": keys["n"], "d": keys["d"]},
                      "phi": keys["phi"]}
        elif method == "rsa-encrypt":
            keys = fabriquer_cles(data.get("p"), data.get("q"), data.get("e"))
            chiffres = chiffrer_mot(message, keys["e"], keys["n"])
            result = {"numbers": chiffres, "n": keys["n"], "e": keys["e"]}
        elif method == "rsa-decrypt":
            result = dechiffrer_mot(message, data.get("d"), data.get("n"))
        elif method == "rsa-crack":
            keys = casser_cle_publique(data.get("n"), data.get("e"))
            mot = dechiffrer_mot(message, keys["d"], keys["n"])
            result = {"p": keys["p"], "q": keys["q"], "phi": keys["phi"],
                      "d": keys["d"], "text": mot}
        elif method == "sha-text":
            result = empreinte_texte(message)
        elif method == "caesar-encrypt":
            if not message.strip():
                raise ValueError("Veuillez saisir un message.")
            result = chiffrer(message, int(key))
        elif method == "caesar-decrypt":
            result = dechiffrer(message, int(key))
        elif method == "caesar-brute":
            # Return all 25 possible shifts without printing in the server console.
            result = [{"key": k, "text": dechiffrer(message, k)} for k in range(1, 26)]
        elif method == "sub-encrypt":
            result = chiffrer_substitution(message.strip().upper(), key.strip().upper())
        elif method == "sub-decrypt":
            result = dechiffrer_substitution(message.strip().upper(), key.strip().upper())
        elif method == "trans-encrypt":
            result = chiffrer_transposition(message.strip().upper(), key.strip().upper())
        elif method == "trans-decrypt":
            result = dechiffrer_transposition(message.strip().upper(), key.strip().upper())
        elif method == "vig-encrypt":
            result = chiffrer_vigenere(message, key)
        elif method == "vig-decrypt":
            result = dechiffrer_vigenere(message, key)
        elif method == "vig-crack":
            length = int(key)
            found_key, clear_text = casser_vigenere(message, length)
            result = {"key": found_key, "text": clear_text}
        elif method == "sha-crack4":
            result = casser_sha256_4(message)
            if result is None:
                result = "Aucun mot de 4 lettres majuscules ne correspond à cette empreinte."
        elif method == "sha-file":
            fichier = request.files.get("file")
            if fichier is None or not fichier.filename:
                raise ValueError("Choisissez un fichier.")
            import hashlib
            sha = hashlib.sha256()
            for bloc in iter(lambda: fichier.stream.read(4096), b""):
                sha.update(bloc)
            result = {"filename": fichier.filename, "sha256": sha.hexdigest()}
        elif method == "sha-compare":
            fichier1 = request.files.get("file1")
            fichier2 = request.files.get("file2")
            if not fichier1 or not fichier2 or not fichier1.filename or not fichier2.filename:
                raise ValueError("Choisissez les deux fichiers à comparer.")
            import hashlib
            def hash_upload(upload):
                sha = hashlib.sha256()
                for bloc in iter(lambda: upload.stream.read(4096), b""):
                    sha.update(bloc)
                return sha.hexdigest()
            hash1, hash2 = hash_upload(fichier1), hash_upload(fichier2)
            result = {"identiques": hash1 == hash2, "empreinte1": hash1,
                      "empreinte2": hash2, "fichier1": fichier1.filename,
                      "fichier2": fichier2.filename}
        else:
            raise ValueError("Méthode inconnue.")

        return jsonify({"ok": True, "result": result})
    except (ValueError, TypeError) as exc:
        return jsonify({"ok": False, "error": str(exc) or "Vérifiez les informations saisies."}), 400
    except Exception:
        app.logger.exception("Erreur pendant le traitement")
        return jsonify({"ok": False, "error": "Une erreur est survenue. Vérifiez le message et la clé."}), 400

# TP 4 — Enquête forensique : comparaison des empreintes digitales.
@app.post("/api/enquete")
def run_enquete():
    try:
        import cv2
        import numpy as np
        from PIL import Image

        dossier = ROOT / "static" / "enquete"
        trace_path = dossier / "TRACE USB.png"
        if not trace_path.is_file():
            raise ValueError(f"Image de trace introuvable : {trace_path}")

        # PIL lit correctement les chemins contenant des accents sous Windows.
        def lire_gris(chemin):
            try:
                with Image.open(chemin) as im:
                    return np.asarray(im.convert("L"), dtype=np.uint8).copy()
            except Exception as exc:
                raise ValueError(f"Impossible de lire l'image {chemin.name} : {exc}")

        trace = lire_gris(trace_path)

        candidats = [
            ("Équipe 1", "CITRON", "team1_CITRON.png"),
            ("Équipe 2", "SAFRAN", "equipe 2.png"),
            ("Équipe 3", "TAMARIN", "team 3 clé TAMARIN.png"),
            ("Équipe 11", "FIGUIER", "Team 11 · clé FIGUIER.png"),
            ("Équipe 17", "ROMARIN", "Team 17 clé ROMARIN.webp"),
            ("Équipe 18", "BASILIC", "Team 18 · clé BASILIC.png"),
            ("Équipe 19", "ORANGER", "Team 19 · clé ORANGER.png"),
            ("Équipe 21", "AMANDE", "Team 21 · clé AMANDE.png"),
            ("Équipe 22", "PECHER", "equipe 22.png"),
            ("Équipe 23", "CERISIER", "team23_CERISIER.webp"),
            ("Équipe 26", "MYRTILLE", "Team 26 · clé MYRTILLE.png"),
            ("Équipe 28", "BAMBOU", "equipe 28.png"),
            ("Équipe 29", "LILAS", "Team 29 · clé LILAS.png"),
            ("Équipe 35", "ORCHIDEE", "Team 35  Clé ORCHIDEE.png"),
            ("Équipe 38", "ERABLE", "Team 38 · clé ERABLE.png"),
            ("Équipe 40", "PEUPLIER", "Team 40 · clé PEUPLIER.png"),
            ("Équipe 41", "CYPRES", "equipe 41clé CYPRES.png"),
            ("Équipe 45", "MELEZE", "Team 45 · clé MELEZE.png"),
            ("Équipe 49", "PIMENT", "Team 49 · clé PIMENT.png"),
            ("Équipe 51", "CUMIN", "51 · clé CUMIN.png"),
        ]

        def score(trace_img, empreinte):
            # Même méthode de comparaison que le TP, avec contrôle des valeurs NaN.
            t = cv2.resize(trace_img, None, fx=0.5, fy=0.5, interpolation=cv2.INTER_AREA)
            e = cv2.resize(empreinte, None, fx=0.5, fy=0.5, interpolation=cv2.INTER_AREA)
            h, w = t.shape
            meilleur = -1.0
            for angle in range(-60, 61, 3):
                matrice = cv2.getRotationMatrix2D((w / 2, h / 2), angle, 1.0)
                rotation = cv2.warpAffine(t, matrice, (w, h), borderMode=cv2.BORDER_REPLICATE)
                centre = rotation[h // 4:3 * h // 4, w // 4:3 * w // 4]
                if centre.size == 0 or e.shape[0] < centre.shape[0] or e.shape[1] < centre.shape[1]:
                    continue
                comparaison = cv2.matchTemplate(e, centre, cv2.TM_CCOEFF_NORMED)
                valeur = float(np.nanmax(comparaison))
                if np.isfinite(valeur) and valeur > meilleur:
                    meilleur = valeur
            if meilleur < 0:
                raise ValueError("La comparaison OpenCV n'a produit aucun score valide.")
            return meilleur

        resultats = []
        for equipe, cle, nom_fichier in candidats:
            chemin = dossier / nom_fichier
            if not chemin.exists():
                raise ValueError(f"Image candidate manquante : {nom_fichier}")
            image = lire_gris(chemin)
            resultats.append({
                "equipe": equipe,
                "cle": cle,
                "score": score(trace, image)
            })

        resultats.sort(key=lambda item: item["score"], reverse=True)
        correspondances = [item for item in resultats if item["score"] > 0.60]
        suspect = correspondances[0] if correspondances else None

        message_chiffre = (
            "PFNEDWMYT LCIGAAW. AFJWE ZPED : TVNHSYOP.\n"
            "NAGMLU VP UJSLPZP : EDPDP. LW NWOE WDB\n"
            "EAJEQQLWEBP."
        )
        message_clair = dechiffrer_vigenere(message_chiffre, suspect["cle"]) if suspect else ""
        code = "TARTIFLETTE" if suspect and "TARTIFLETTE" in message_clair else ""

        # Score de contrôle équipe 7, affiché à part et jamais traité comme suspect.
        controle_path = dossier / "TEAM 7 NOUS  clé NOISETTE.png"
        controle = None
        if controle_path.exists():
            controle_img = lire_gris(controle_path)
            controle = score(trace, controle_img)

        return jsonify({
            "ok": True,
            "resultats": resultats,
            "seuil": 0.60,
            "suspect": suspect,
            "message": message_clair,
            "code": code,
            "controle_equipe7": controle
        })
    except ValueError as exc:
        return jsonify({"ok": False, "error": str(exc)}), 400
    except Exception:
        app.logger.exception("Erreur pendant l'enquête")
        return jsonify({"ok": False, "error": "Échec de l'analyse des empreintes."}), 500


if __name__ == "__main__":
    app.run(debug=True)
