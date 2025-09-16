const pronouns = ["el", "tu"];
const adjectives = ["increible", "hermoso"];
const nouns = ["mundo", "proyecto",];
const extensions = [".com", ".net", ];

function generadorDeDominios() {
  const results = [];
  for (const p of pronouns) {
    for (const a of adjectives) {
      for (const n of nouns) {
        for (const e of extensions) {
          results.push(p + a + n + e);
        }
      }
    }
  }
  return results;
}

console.log(generadorDeDominios());
console.log("Total dominios generados:", generadorDeDominios().length);