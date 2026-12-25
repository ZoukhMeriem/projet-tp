const groups = {
  caesar: {title:"Chiffrement de César", tabs:[["encrypt","Chiffrer"],["decrypt","Déchiffrer"],["brute","Force brute"]]},
  sub: {title:"Chiffrement par substitution", tabs:[["encrypt","Chiffrer"],["decrypt","Déchiffrer"]]},
  trans: {title:"Transposition par colonnes", tabs:[["encrypt","Chiffrer"],["decrypt","Déchiffrer"]]},
  vig: {title:"Chiffrement de Vigenère", tabs:[["encrypt","Chiffrer"],["decrypt","Déchiffrer"],["crack","Casseur auto."]]},
  rsa: {title:"RSA jouet", tabs:[["keys","Fabriquer les clés"],["encrypt","Chiffrer un mot"],["decrypt","Déchiffrer les nombres"],["crack","Casser la clé publique"]]},
  sha: {title:"Empreintes SHA-256", tabs:[["text","Empreinte texte"],["file","Empreinte fichier"],["compare","Comparer deux fichiers"],["crack","Bonus : retrouver 4 lettres"]]}
};
let currentGroup="caesar", currentOperation="encrypt";
const $=s=>document.querySelector(s);
const methodButtons=[...document.querySelectorAll("[data-method-group]")];
const tabs=$("#operation-tabs"), key=$("#key"), keyBlock=$("#key-block");
function addRSAFields(operation){
  const box=$("#extra-fields");
  if(operation==="keys"||operation==="encrypt"){
    box.innerHTML=`<div class="field-row"><div class="field-block"><label class="field-label">NOMBRE PREMIER p</label><input id="rsa-p" type="number" value="5"></div><div class="field-block"><label class="field-label">NOMBRE PREMIER q</label><input id="rsa-q" type="number" value="11"></div></div><div class="field-block"><label class="field-label">EXPOSANT PUBLIC e</label><input id="rsa-e" type="number" value="3"></div>`;
  }else if(operation==="decrypt"){
    box.innerHTML=`<div class="field-row"><div class="field-block"><label class="field-label">MODULO n</label><input id="rsa-n" type="number" value="55"></div><div class="field-block"><label class="field-label">CLÉ PRIVÉE d</label><input id="rsa-d" type="number" value="27"></div></div>`;
  }else{
    box.innerHTML=`<div class="field-row"><div class="field-block"><label class="field-label">MODULO PUBLIC n</label><input id="rsa-n" type="number" value="12871"></div><div class="field-block"><label class="field-label">EXPOSANT PUBLIC e</label><input id="rsa-e" type="number" value="11"></div></div>`;
  }
}
function configure(){
  const group=groups[currentGroup];
  $("#tool-title").textContent=group.title;
  tabs.innerHTML=group.tabs.map(([id,label])=>`<button type="button" class="op-tab ${id===currentOperation?"active":""}" data-operation="${id}">${label}</button>`).join("");
  tabs.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{currentOperation=b.dataset.operation;configure();}));
  const isBrute=currentGroup==="caesar"&&currentOperation==="brute";
  const isCrack=currentGroup==="vig"&&currentOperation==="crack";
  const isRSA=currentGroup==="rsa", isSHA=currentGroup==="sha";
  $("#extra-fields").innerHTML="";
  $("#message-block").style.display=(isRSA&&currentOperation==="keys")||(isSHA&&(currentOperation==="file"||currentOperation==="compare"))?"none":"block";
  $("#message").required=$("#message-block").style.display!=="none" && !(isSHA&&currentOperation==="text");
  $("#message").placeholder=isRSA&&currentOperation==="decrypt"?"Ex. : 14 23 8 5":isRSA?"Mot à chiffrer (A-Z)":"Écrivez votre message ici...";
  keyBlock.style.display=(!isRSA&&!isSHA&&!isBrute)?"block":"none";
  if(isRSA){addRSAFields(currentOperation);}
  if(isSHA){
    if(currentOperation==="file") $("#extra-fields").innerHTML=`<div class="field-block"><label class="field-label">CHOISIR UN FICHIER</label><input id="sha-file" type="file"></div>`;
    if(currentOperation==="compare") $("#extra-fields").innerHTML=`<div class="field-row"><div class="field-block"><label class="field-label">FICHIER 1</label><input id="sha-file1" type="file"></div><div class="field-block"><label class="field-label">FICHIER 2</label><input id="sha-file2" type="file"></div></div>`;
    if(currentOperation==="crack") { $("#message").placeholder="Collez l'empreinte SHA-256 à tester..."; $("#message").value=""; }
  }
  if(currentGroup==="caesar"){key.type="number";key.value="3";$("#key-label").textContent="CLÉ DE DÉCALAGE";$("#key-help").textContent="Un nombre entre 0 et 25."}
  else if(currentGroup==="sub"){key.type="text";key.value="QWERTYUIOPASDFGHJKLZXCVBNM";$("#key-label").textContent="ALPHABET DE SUBSTITUTION";$("#key-help").textContent="26 lettres différentes, sans répétition."}
  else if(currentGroup==="trans"){key.type="text";key.value="PORTE";$("#key-label").textContent="MOT-CLÉ";$("#key-help").textContent="Le mot-clé définit l’ordre des colonnes."}
  else if(isCrack){key.type="number";key.value="3";$("#key-label").textContent="LONGUEUR DE LA CLÉ";$("#key-help").textContent="Nombre de lettres de la clé à rechercher."}
  else if(currentGroup==="vig"){key.type="text";key.value="CLE";$("#key-label").textContent="CLÉ VIGENÈRE";$("#key-help").textContent="Un mot composé de lettres."}
  $("#submit-label").textContent=isRSA?(currentOperation==="keys"?"Calculer les clés":currentOperation==="encrypt"?"Chiffrer le mot":currentOperation==="decrypt"?"Déchiffrer les nombres":"Factoriser n et déchiffrer"):isSHA?(currentOperation==="text"?"Calculer SHA-256":currentOperation==="file"?"Calculer l'empreinte":currentOperation==="compare"?"Comparer les fichiers":"Rechercher le mot de passe"):isBrute?"Lancer la force brute":isCrack?"Casser le chiffrement":currentOperation==="encrypt"?"Lancer le chiffrement":"Lancer le déchiffrement";
}
methodButtons.forEach(b=>b.addEventListener("click",()=>{
  currentGroup=b.dataset.methodGroup;currentOperation=currentGroup==="rsa"?"keys":currentGroup==="sha"?"text":"encrypt";
  methodButtons.forEach(x=>x.classList.toggle("active",x===b));configure();
}));
function showResult(data){
  const area=$("#result-area");
  let output=typeof data==="string"?data:JSON.stringify(data,null,2);
  if(Array.isArray(data)){
    area.innerHTML=`<div class="result-box"><div class="result-title">25 POSSIBILITÉS <span>FORCE BRUTE CÉSAR</span></div><div class="result-list">${data.map(x=>`<div class="brute-row"><b>Clé ${x.key}</b><span>${escapeHtml(x.text)}</span></div>`).join("")}</div></div>`;
    return;
  }
  if(data&&typeof data==="object"&&data.public){
    output=`Clés calculées\nφ(n) = ${data.phi}\nClé publique : (n = ${data.public.n}, e = ${data.public.e})\nClé privée : (n = ${data.private.n}, d = ${data.private.d})`;
  }else if(data&&typeof data==="object"&&data.text&&data.p){
    output=`Facteurs trouvés : p = ${data.p}, q = ${data.q}\nφ(n) = ${data.phi}\nClé privée d = ${data.d}\nMessage déchiffré : ${data.text}`;
  }else if(data&&typeof data==="object"&&data.n&&data.numbers){
    output=`Clé publique : n = ${data.n}, e = ${data.e}\nValeurs chiffrées : ${data.numbers.join(" ")}`;
  }else if(data&&typeof data==="object"&&"identiques" in data){
    output=`${data.identiques?"FICHIERS IDENTIQUES":"FICHIERS MODIFIÉS / DIFFÉRENTS"}\n${data.fichier1||"Fichier 1"} : ${data.empreinte1}\n${data.fichier2||"Fichier 2"} : ${data.empreinte2}`;
  }else if(data&&typeof data==="object"&&data.sha256){
    output=`Fichier : ${data.filename}\nSHA-256 : ${data.sha256}`;
  }
  area.innerHTML=`<div class="result-box"><div class="result-title">RÉSULTAT <button class="copy-btn" id="copy-result">COPIER</button></div><div class="result-text" id="result-text">${escapeHtml(output)}</div></div>`;
  const copy=$("#copy-result");if(copy)copy.addEventListener("click",async()=>{await navigator.clipboard.writeText($("#result-text").textContent);copy.textContent="COPIÉ ✓";});
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("#crypto-form").addEventListener("submit",async e=>{
  e.preventDefault();
  const button=e.submitter;button.disabled=true;$("#submit-label").textContent="Traitement...";
  const map={caesar:{encrypt:"caesar-encrypt",decrypt:"caesar-decrypt",brute:"caesar-brute"},sub:{encrypt:"sub-encrypt",decrypt:"sub-decrypt"},trans:{encrypt:"trans-encrypt",decrypt:"trans-decrypt"},vig:{encrypt:"vig-encrypt",decrypt:"vig-decrypt",crack:"vig-crack"},rsa:{keys:"rsa-keys",encrypt:"rsa-encrypt",decrypt:"rsa-decrypt",crack:"rsa-crack"},sha:{text:"sha-text",file:"sha-file",compare:"sha-compare",crack:"sha-crack4"}};
  const method=map[currentGroup][currentOperation];
  try{
    let response,data;
    if(currentGroup==="sha"&&(currentOperation==="file"||currentOperation==="compare")){
      const form=new FormData();form.append("method",method);
      if(currentOperation==="file"){
        const input=$("#sha-file");
        if(!input || !input.files || !input.files[0]) throw new Error("Choisissez un fichier.");
        form.append("file",input.files[0]);
      }else{
        const input1=$("#sha-file1"), input2=$("#sha-file2");
        if(!input1 || !input1.files || !input1.files[0] || !input2 || !input2.files || !input2.files[0]) throw new Error("Choisissez les deux fichiers à comparer.");
        form.append("file1",input1.files[0]);form.append("file2",input2.files[0]);
      }
      response=await fetch("/api/run",{method:"POST",body:form});
    }else{
      const payload={method,message:$("#message").value,key:key.value};
      if(currentGroup==="rsa"){
        if(currentOperation==="decrypt"){payload.n=$("#rsa-n").value;payload.d=$("#rsa-d").value;}
        else if(currentOperation==="crack"){payload.n=$("#rsa-n").value;payload.e=$("#rsa-e").value;}
        else{payload.p=$("#rsa-p").value;payload.q=$("#rsa-q").value;payload.e=$("#rsa-e").value;}
      }
      response=await fetch("/api/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
    }
    data=await response.json();
    if(!response.ok||!data.ok)throw new Error(data.error||"Une erreur est survenue.");
    showResult(data.result);
  }catch(err){$("#result-area").innerHTML=`<div class="error-box">${escapeHtml(err.message)}</div>`;}
  finally{button.disabled=false;configure();}
});
configure();


// TP 4 — Enquête forensique intégrée au laboratoire CryptoBox.
const enqueteButton = document.querySelector("#run-enquete");
if (enqueteButton) {
  enqueteButton.addEventListener("click", async () => {
    const status = document.querySelector("#enquete-status");
    const empty = document.querySelector("#enquete-empty");
    const tableWrap = document.querySelector("#enquete-table-wrap");
    const tableBody = document.querySelector("#enquete-table");
    const verdict = document.querySelector("#enquete-verdict");
    const plaintext = document.querySelector("#enquete-plaintext");
    enqueteButton.disabled = true;
    enqueteButton.querySelector("span").textContent = "Analyse en cours...";
    status.hidden = false;
    status.textContent = "Comparaison des empreintes en cours. Patientez...";
    empty.hidden = true;
    tableWrap.hidden = true;
    verdict.hidden = true;
    plaintext.hidden = true;
    try {
      const response = await fetch("/api/enquete", {method:"POST"});
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Erreur pendant l'analyse.");
      tableBody.innerHTML = data.resultats.map(item => {
        const valid = item.score > 0.60;
        return `<tr class="${valid ? "match-row" : ""}">
          <td>${escapeHtml(item.equipe)}</td><td>${escapeHtml(item.cle)}</td>
          <td class="score-cell">${item.score.toFixed(6)}</td>
          <td>${valid ? '<span class="match-pill">Correspondance</span>' : '<span class="no-match-pill">Sous le seuil</span>'}</td></tr>`;
      }).join("");
      tableWrap.hidden = false;
      status.hidden = true;
      if (data.suspect) {
        verdict.innerHTML = `<span class="verdict-kicker">SUSPECT IDENTIFIÉ</span>
          <strong>${escapeHtml(data.suspect.equipe)}</strong>
          <span>Clé Vigenère : ${escapeHtml(data.suspect.cle)} · Score : ${data.suspect.score.toFixed(6)}</span>
          <div class="code-result">CODE : ${escapeHtml(data.code || "Non extrait")}</div>`;
        verdict.hidden = false;
        plaintext.innerHTML = `<div class="tool-kicker">MESSAGE DÉCHIFFRÉ</div><pre>${escapeHtml(data.message)}</pre>
          <small>Contrôle équipe 7 (exclue des suspects) : ${data.controle_equipe7 === null ? "indisponible" : data.controle_equipe7.toFixed(6)}</small>`;
        plaintext.hidden = false;
      } else {
        verdict.innerHTML = `<span class="verdict-kicker">AUCUNE CORRESPONDANCE VALIDÉE</span><strong>INCONNU</strong><span>Aucun score ne dépasse strictement 0,60.</span>`;
        verdict.hidden = false;
      }
    } catch (error) {
      status.hidden = false;
      status.textContent = error.message;
      empty.hidden = true;
    } finally {
      enqueteButton.disabled = false;
      enqueteButton.querySelector("span").textContent = "Relancer l'enquête";
    }
  });
}

// Mini-cours en diapositives : une explication progressive pour chaque méthode.
(() => {
  const tutorials = {
    caesar: {name:"Méthode César", icon:"C", kind:"CHIFFREMENT SYMÉTRIQUE", slides:[
      ["L'idée", "César remplace chaque lettre par une autre lettre située plus loin dans l'alphabet. Le nombre de positions déplacées est la clé.", "Alphabet :  A B C D E F G ...\nDécalage : +3\n          ↓ ↓ ↓\nChiffré : D E F G H I J ...", "La même clé sert à chiffrer et à déchiffrer."],
      ["Chiffrer un mot", "Pour chaque lettre, on avance de trois positions. Après Z, on recommence au début de l'alphabet.", "Texte clair :  B O N J O U R\nDécalage :    +3 +3 +3 +3 +3 +3 +3\nTexte chiffré: E R Q M R X U", "Exemple avec la clé 3 : BONJOUR devient ERQMRXU."],
      ["Déchiffrer", "On effectue l'opération inverse : on recule du même nombre de positions.", "Texte chiffré : E R Q M R X U\nRecul :        -3 -3 -3 -3 -3 -3 -3\nTexte clair :  B O N J O U R", "La clé doit être connue du destinataire."],
      ["Limite et attaque", "Il n'existe que 26 décalages possibles. Une attaque par force brute teste toutes les clés et permet souvent de retrouver le texte.", "Clés testées : 0, 1, 2, 3, ... 25\n\nLa bonne sortie est celle qui forme\nun message compréhensible.", "César est utile pour apprendre le chiffrement, mais il n'est pas sécurisé aujourd'hui."]]},
    substitution: {name:"Substitution", icon:"S", kind:"CHIFFREMENT MONOALPHABÉTIQUE", slides:[
      ["Principe", "Chaque lettre de l'alphabet clair est remplacée par une lettre correspondante d'un alphabet mélangé. La correspondance reste la même dans tout le message.", "Clair :    A B C D E F ...\nClé :      Q W E R T Y ...\n           ↓ ↓ ↓ ↓ ↓ ↓\nChiffré : Q W E R T Y ...", "La clé est un alphabet de 26 lettres sans répétition."],
      ["Construire la clé", "On définit une permutation complète de l'alphabet. L'expéditeur et le destinataire doivent utiliser exactement la même table.", "Exemple partiel :\nA → Q\nB → W\nC → E\nD → R\nE → T", "Une lettre donnée possède toujours le même remplacement."],
      ["Chiffrer et déchiffrer", "Pour chiffrer, on cherche chaque lettre dans l'alphabet clair et on écrit sa correspondance. Pour déchiffrer, on recherche dans l'alphabet chiffré.", "Clair :   BAD\nClé :     B→W, A→Q, D→R\nChiffré : WQR\n\nInverse : WQR → BAD", "La table inverse permet de retrouver le message original."],
      ["Faiblesse", "Même si l'alphabet est mélangé, les fréquences des lettres sont conservées. L'analyse fréquentielle peut donc aider à retrouver la clé.", "Dans une longue phrase, la lettre la\nplus fréquente du texte chiffré peut\ncorrespondre à E en français.", "La substitution simple ne protège pas suffisamment les messages modernes."]]},
    transposition: {name:"Transposition", icon:"T", kind:"CHIFFREMENT PAR RÉORGANISATION", slides:[
      ["Principe", "La transposition ne remplace pas les lettres : elle change uniquement leur position selon une règle déterminée par la clé.", "Message :    A T T A Q U E\nLettres :    identiques\nAction :     changer leur ordre", "Contrairement à la substitution, les symboles restent les mêmes."],
      ["Écrire dans une grille", "Avec une transposition par colonnes, on écrit le message ligne par ligne dans une grille dont le nombre de colonnes dépend de la clé.", "Clé : 3 colonnes\nA  T  T\nA  Q  U\nE  X  X", "X représente ici un remplissage ajouté pour compléter la dernière ligne."],
      ["Lire selon la clé", "On lit ensuite les colonnes dans l'ordre défini par la clé. Le résultat est un texte dont les lettres ont été permutées.", "Grille :\nA  T  T\nA  Q  U\nE  X  X\n\nLecture colonne par colonne :\nAAE | TQX | TUX", "La règle exacte de lecture doit être identique chez l'émetteur et le destinataire."],
      ["Déchiffrer et retenir", "Le destinataire reconstruit les colonnes puis relit les lignes dans leur ordre initial. La transposition seule masque l'ordre, mais pas les fréquences des lettres.", "Texte réorganisé\n      ↓\nReconstruction de la grille\n      ↓\nLecture ligne par ligne\n      ↓\nMessage initial", "La clé détermine la permutation des positions."]]},
    vigenere: {name:"Méthode Vigenère", icon:"V", kind:"CHIFFREMENT POLYALPHABÉTIQUE", slides:[
      ["Principe", "Vigenère utilise un mot-clé. Chaque lettre de la clé indique un décalage différent appliqué à la lettre correspondante du message.", "Message : A T T A C K A T D A W N\nClé :     L E M O N L E M O N L E\nDécalages variables selon la clé", "La clé est répétée jusqu'à avoir la même longueur que le message."],
      ["Préparer la clé", "On répète le mot-clé sous le texte clair, en ignorant généralement les espaces et la ponctuation pour le calcul.", "Texte : A T T A C K A T D A W N\nClé :   L E M O N L E M O N L E", "Chaque paire de lettres produit une lettre chiffrée."],
      ["Calculer le chiffrement", "On associe A à 0, B à 1, ..., Z à 25. Pour chaque position, on additionne la valeur du texte et celle de la clé modulo 26.", "Formule : C = (P + K) mod 26\n\nExemple connu :\nATTACKATDAWN + LEMON\n→ LXFOPVEFRNHR", "Le modulo 26 permet de revenir au début de l'alphabet après Z."],
      ["Déchiffrer et casser", "Pour déchiffrer, on soustrait la clé : P = (C - K) mod 26. Si la clé est inconnue, des méthodes statistiques peuvent estimer sa longueur puis ses lettres.", "Formule : P = (C - K) mod 26\n\nChiffré : LXFOPVEFRNHR\nClé :     LEMONLEMONLE\nClair :   ATTACKATDAWN", "Vigenère est plus robuste que César, mais une clé courte et répétée peut être attaquée."]]},
    rsa: {name:"RSA (version pédagogique)", icon:"R", kind:"CRYPTographie ASYMÉTRIQUE", slides:[
      ["Deux clés différentes", "RSA utilise une paire de clés mathématiquement liées : une clé publique que l'on peut partager et une clé privée que l'on garde secrète.", "Clé publique : (n, e) → chiffrement\nClé privée :   (n, d) → déchiffrement", "Dans le projet, RSA jouet sert à illustrer les calculs. Il ne doit pas être utilisé pour protéger de vraies données."],
      ["Générer les clés", "On choisit deux nombres premiers p et q, puis on calcule n = p × q et φ(n) = (p−1)(q−1). On choisit e premier avec φ(n), puis on calcule d, l'inverse de e modulo φ(n).", "Exemple pédagogique :\np = 3, q = 11\nn = 3 × 11 = 33\nφ(n) = 2 × 10 = 20\ne = 3, d = 7", "Ici 3 × 7 = 21, qui vaut 1 modulo 20 : les clés sont cohérentes."],
      ["Chiffrer", "On transforme le symbole en nombre m, puis on calcule c = m puissance e modulo n.", "Pour m = 2 (symbole B) :\nc = 2³ mod 33\nc = 8", "La valeur chiffrée est 8 dans cet exemple minuscule."],
      ["Déchiffrer", "Le destinataire applique la clé privée : m = c puissance d modulo n. Il retrouve le nombre initial puis le symbole correspondant.", "m = 8⁷ mod 33\nm = 2\n\n2 correspond au symbole B", "Les vrais systèmes RSA utilisent de très grands nombres et un mécanisme de remplissage sécurisé."]]},
    sha: {name:"SHA-256", icon:"#", kind:"FONCTION DE HACHAGE · INTÉGRITÉ", slides:[
      ["Une empreinte, pas un chiffrement", "SHA-256 transforme une donnée de taille quelconque en une empreinte de 256 bits. Il n'utilise pas de clé et ne permet pas de retrouver le texte d'origine.", "Entrée : Bonjour\n       ↓ SHA-256\nEmpreinte : 256 bits\n(64 caractères hexadécimaux)", "Le hachage sert notamment à vérifier l'intégrité."],
      ["Calculer l'empreinte", "Le texte ou le fichier est traité par l'algorithme SHA-256. Pour une même entrée, le résultat est toujours identique.", "Même fichier + SHA-256\n        ↓\nMême empreinte à chaque calcul", "Un seul changement dans les données produit normalement une empreinte très différente."],
      ["Comparer deux fichiers", "On calcule l'empreinte de chaque fichier puis on compare les deux chaînes. Si elles sont identiques, les contenus ont la même empreinte ; si elles diffèrent, les fichiers ne sont pas identiques au sens du contrôle effectué.", "Fichier A → SHA-256 → abc...\nFichier B → SHA-256 → abc...\n\nEmpreintes égales : correspondance", "La comparaison d'empreintes permet de détecter une modification."],
      ["Limites et sécurité", "SHA-256 est conçu pour être difficile à inverser et à collisionner. Pour stocker des mots de passe, il faut plutôt utiliser une fonction dédiée comme Argon2, bcrypt ou scrypt avec un sel.", "SHA-256 : intégrité / empreinte\nPas de déchiffrement\nPas de clé secrète", "Une empreinte identique est un indice très fort d'identité des données, mais le hachage n'est pas du chiffrement."]]}
  };
  const modal=document.querySelector('#tutorial-modal');
  if(!modal) return;
  const $id=id=>document.getElementById(id);
  let current=null, index=0;
  function render(){
    const t=tutorials[current], slide=t.slides[index];
    $id('tutorial-icon').textContent=t.icon;
    $id('tutorial-kicker').textContent=t.kind;
    $id('tutorial-title').textContent=t.name;
    $id('tutorial-counter').textContent=`${String(index+1).padStart(2,'0')} / ${String(t.slides.length).padStart(2,'0')}`;
    $id('tutorial-progress-fill').style.width=`${((index+1)/t.slides.length)*100}%`;
    $id('tutorial-slide-content').innerHTML=`<h3 class="tutorial-slide-title">${slide[0]}</h3><p class="tutorial-copy">${slide[1]}</p><div class="tutorial-example"><div class="tutorial-example-label">EXEMPLE VISUEL</div><code>${slide[2].replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</code></div><div class="tutorial-note">${slide[3]}</div>`;
    $id('tutorial-prev').disabled=index===0;
    $id('tutorial-next').textContent=index===t.slides.length-1?'Terminer ✓':'Suivant →';
    $id('tutorial-dots').innerHTML=t.slides.map((_,i)=>`<button class="tutorial-dot ${i===index?'active':''}" type="button" aria-label="Diapositive ${i+1}" data-slide="${i}"></button>`).join('');
  }
  function open(key){current=key;index=0;render();modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$id('tutorial-prev').focus();}
  function close(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
  document.querySelectorAll('[data-tutorial]').forEach(card=>{
    card.addEventListener('click',()=>open(card.dataset.tutorial));
    card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(card.dataset.tutorial);}});
  });
  $id('tutorial-prev').addEventListener('click',()=>{if(index>0){index--;render();}});
  $id('tutorial-next').addEventListener('click',()=>{if(index<tutorials[current].slides.length-1){index++;render();}else close();});
  $id('tutorial-dots').addEventListener('click',e=>{const b=e.target.closest('[data-slide]');if(b){index=Number(b.dataset.slide);render();}});
  modal.querySelectorAll('[data-close-tutorial]').forEach(el=>el.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(!modal.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight'&&index<tutorials[current].slides.length-1){index++;render();}if(e.key==='ArrowLeft'&&index>0){index--;render();}});
})();
