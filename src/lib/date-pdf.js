// =====================================================================
//  DATE DE CRÉATION D'UN PDF (lue dans ses métadonnées, au moment du build)
//  Sert à afficher « Mise à jour du JJ/MM/AAAA » au-dessus de chaque cours :
//  la date est celle de création (export LibreOffice) du PDF du cours,
//  et non une date tapée à la main.
//
//  Ordre de recherche :
//   1. /CreationDate (D:AAAAMMJJ…) ou <xmp:CreateDate> en clair dans le fichier
//   2. sinon, dans les flux compressés (PDF optimisés : métadonnées rangées
//      dans des "object streams" FlateDecode) → décompressés avec zlib
//  Retourne "JJ/MM/AAAA" ou null si rien n'est trouvé.
// =====================================================================
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const RE_INFO = /CreationDate\s*\(D:(\d{4})(\d{2})(\d{2})/;
const RE_XMP = /<xmp:CreateDate>\s*(\d{4})-(\d{2})-(\d{2})/;

const chercher = (texte) => {
  const m = RE_INFO.exec(texte) || RE_XMP.exec(texte);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : null;
};

const cache = new Map();

export function datePdf(urlPublic) {
  if (!urlPublic) return null;
  if (cache.has(urlPublic)) return cache.get(urlPublic);

  let resultat = null;
  try {
    const fichier = path.join(process.cwd(), "public", decodeURI(urlPublic));
    const octets = fs.readFileSync(fichier);
    const texte = octets.toString("latin1");
    resultat = chercher(texte);

    // Métadonnées compressées : on décompresse les flux qui peuvent les contenir.
    if (!resultat) {
      let pos = 0;
      while (!resultat) {
        const debut = texte.indexOf("stream", pos);
        if (debut === -1) break;
        pos = debut + 6;
        if (texte.startsWith("endstream", debut - 3)) continue;
        const dico = texte.slice(Math.max(0, debut - 600), debut);
        const dernierDico = dico.slice(dico.lastIndexOf("<<"));
        if (!/FlateDecode/.test(dernierDico) || !/ObjStm|Metadata|XRef/.test(dernierDico)) continue;
        let d = debut + 6;
        if (texte[d] === "\r") d++;
        if (texte[d] === "\n") d++;
        const fin = texte.indexOf("endstream", d);
        if (fin === -1) break;
        try {
          const brut = zlib.inflateSync(octets.subarray(d, fin), { finishFlush: zlib.constants.Z_SYNC_FLUSH });
          resultat = chercher(brut.toString("latin1"));
        } catch { /* flux illisible : on passe au suivant */ }
        pos = fin;
      }
    }
  } catch {
    resultat = null; // fichier absent : on retombera sur la date "maj" du .mdx
  }

  cache.set(urlPublic, resultat);
  return resultat;
}
