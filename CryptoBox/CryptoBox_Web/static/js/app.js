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
