// Renvoie un message de bienvenue personnalisé pour le nom fourni.
function saluer(nom) {
  return `Bonjour, ${nom} !`;
}

function compterMots(texte) {
  const contenu = texte.trim();
  return contenu ? contenu.split(/\s+/).length : 0;
}

console.log(saluer("Alice"));
console.log(saluer("Bob"));
console.log("Nombre de mots :", compterMots("Bonjour le monde"));
