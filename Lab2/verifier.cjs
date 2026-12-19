const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
for (const projet of ["Lab2"]) {
  const contexte = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "app.js"), "utf8"), contexte);
  assert.equal(contexte.saluer("Alice"), "Bonjour, Alice !");
  assert.equal(contexte.saluer("Bob"), "Bonjour, Bob !");
  for (const [texte, nombre] of [["Bonjour le monde",3],["",0],["  ",0],[" a   b ",2],["a\tb\nc",3]]) {
    assert.equal(contexte.compterMots(texte), nombre);
  }
  console.log(projet, "7/7 OK");
}

