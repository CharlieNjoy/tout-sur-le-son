// =====================================================================
//  PUBLIER LE SITE EN UNE COMMANDE : npm run publier
//  1. récupère les dernières données du tableur Google (matériel)
//  2. enregistre toutes les modifications dans Git et les envoie sur GitHub
//     (historique / sauvegarde — Cloudflare n'est PAS branché en auto-build
//     sur ce repo, donc le push seul ne mettait rien en ligne)
//  3. construit le site (astro build → ./dist)
//  4. déploie ./dist sur Cloudflare Workers avec wrangler
//  Message personnalisé possible : npm run publier -- "mon message"
// =====================================================================
import { execSync } from "node:child_process";

const lancer = (cmd) => execSync(cmd, { stdio: "inherit" });
const message = process.argv[2] || `Mise à jour du ${new Date().toLocaleString("fr-FR")}`;

try {
  lancer("node scripts/maj-materiel.mjs");
} catch {
  console.warn("⚠ Données du tableur non récupérées (connexion ?) : on publie quand même le reste.");
}

lancer("git add -A");
const aEnvoyer = execSync("git status --porcelain").toString().trim();
if (aEnvoyer) lancer(`git commit -m ${JSON.stringify(message)}`);
else console.log("Aucune modification à enregistrer dans Git.");

lancer("git push");
console.log("✔ Historique envoyé sur GitHub.");

console.log("→ Construction du site (astro build)...");
lancer("npm run build");

console.log("→ Déploiement sur Cloudflare Workers (wrangler deploy)...");
lancer("npx wrangler deploy");

console.log("✔ Site en ligne mis à jour.");
