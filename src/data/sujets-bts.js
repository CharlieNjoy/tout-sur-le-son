// =====================================================================
//  SUJETS BTS — Métiers de l'Audiovisuel, option Son
//  Sujets d'examen officiels + corrigés, par session.
//
//  Chaque entrée :
//    annee      : année de la session (nombre), ou "0" pour le sujet zéro
//    option     : "son" (seule option traitée pour l'instant)
//    label      : intitulé affiché dans le menu déroulant
//    papiers    : liste des documents pour cette session, chacun avec :
//      titre      : nom du document (ex. "Sujet", "Corrigé", "Technologie (U4)")
//      url        : lien direct vers le PDF officiel (absent → non trouvé en ligne)
//      format     : "pdf" | "docx" (certains sujets récents n'existent qu'en .docx)
//    note       : remarque libre (ex. épreuve scindée en deux papiers avant 2016)
//
//  Avant la session 2016, l'épreuve était scindée en deux sujets séparés :
//  "Sciences physiques" (U3) et "Technologie des équipements et supports" (U4).
//  À partir de 2016, un seul sujet fusionné "Physique et Technologie des
//  Équipements et Supports" (U3, code MVPTESS) couvre les deux parties.
// =====================================================================

export const sujets = [
  {
    annee: "0", option: "son", label: "Sujet zéro",
    papiers: [
      { titre: "Commentaires des sujets zéro (IGEN)", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/5895/5895-commentaires-sujets-zeros.pdf", format: "pdf" },
    ],
    note: "Document de cadrage rédigé avant la création des premiers sujets PTES (un par option).",
  },
  { annee: 2001, option: "son", label: "Session 2001", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2002, option: "son", label: "Session 2002", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2003, option: "son", label: "Session 2003", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2004, option: "son", label: "Session 2004", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2005, option: "son", label: "Session 2005", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2006, option: "son", label: "Session 2006", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2007, option: "son", label: "Session 2007", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2008, option: "son", label: "Session 2008", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2009, option: "son", label: "Session 2009", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  {
    annee: 2010, option: "son", label: "Session 2010",
    papiers: [
      { titre: "Sujet — Sciences physiques (U3)", url: null, format: "pdf" },
      { titre: "Sujet — Technologie des équipements et supports (U4, code MVSTES)", url: null, format: "pdf" },
    ],
    note: "Épreuve scindée en deux sujets séparés (avant la fusion 2016). PDF utilisés pour la banque de questions mais non encore relocalisés en ligne.",
  },
  { annee: 2012, option: "son", label: "Session 2012", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2013, option: "son", label: "Session 2013", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2014, option: "son", label: "Session 2014", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  {
    annee: 2015, option: "son", label: "Session 2015",
    papiers: [
      { titre: "Technologie des équipements et supports (U4, code MVSTES)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/15/320/3232100/E4/+32321-U4.pdf", format: "pdf" },
    ],
    note: "Épreuve encore scindée en deux sujets séparés ; seul le sujet de technologie (U4) a été relocalisé en ligne pour l'instant.",
  },
  {
    annee: 2016, option: "son", label: "Session 2016",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/7524/7524-sujet-ms.pdf", format: "pdf" },
      { titre: "Corrigé", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/7524/7524-corrige-ms.pdf", format: "pdf" },
    ],
    note: "Première session du sujet fusionné « Physique et Technique des Équipements et Supports » (U3, code MVPTESS).",
  },
  {
    annee: 2017, option: "son", label: "Session 2017",
    papiers: [
      { titre: "Sujet", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/17/320/3233000/E3/U3_SUJET_option%20son.pdf", format: "pdf" },
      { titre: "Corrigé", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/8752/8752-ptes-son-corrige-2017.pdf", format: "pdf" },
    ],
  },
  {
    annee: 2018, option: "son", label: "Session 2018",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/9926/9926-bts-ma-ms-ptes-sujet-2018.pdf", format: "pdf" },
      { titre: "Corrigé", url: "/corriges-bts/son/2018.pdf", format: "pdf" },
    ],
    note: "Corrigé rédigé par Claude (non officiel) — voir avertissement méthodologique en première page du document.",
  },
  {
    annee: 2019, option: "son", label: "Session 2019",
    papiers: [
      { titre: "Sujet", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/19/320/3233000/E3/U3_SUJET%20-MS.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "PDF officiel hébergé sur un domaine non accessible aux outils de Claude pour le moment (sujet disponible uniquement en .docx en miroir) ; corrigé à produire dès que le texte complet sera accessible.",
  },
  {
    annee: 2020, option: "son", label: "Session 2020",
    papiers: [
      { titre: "Sujet", url: "https://eduscol.education.fr/sti/sites/eduscol.education.fr.sti/files/concours-examens/12540/12540-epreuve-e3-bts-mav-son-sujet-ptes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: "/corriges-bts/son/2020.pdf", format: "pdf" },
    ],
    note: "Corrigé rédigé par Claude (non officiel) — voir avertissement méthodologique en première page du document.",
  },
  {
    annee: 2021, option: "son", label: "Session 2021",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/13531/13531-mvptess-2021-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: "/corriges-bts/son/2021.pdf", format: "pdf" },
    ],
    note: "Corrigé rédigé par Claude (non officiel) — voir avertissement méthodologique en première page du document.",
  },
  {
    annee: 2022, option: "son", label: "Session 2022",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/14645/14645-bts-ma-ms-2022-ptes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: "/corriges-bts/son/2022.pdf", format: "pdf" },
    ],
    note: "Corrigé rédigé par Claude (non officiel) — voir avertissement méthodologique en première page du document.",
  },
  {
    annee: 2023, option: "son", label: "Session 2023",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/15926/15926-bts-ma-ms-2023-ptes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: "/corriges-bts/son/2023.pdf", format: "pdf" },
    ],
    note: "Corrigé rédigé par Claude (non officiel) — voir avertissement méthodologique en première page du document.",
  },
  {
    annee: 2024, option: "son", label: "Session 2024",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/17183/17183-24mvptess-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "PDF officiel scanné (image), sans texte exploitable par les outils de Claude pour le moment ; corrigé à produire dès qu'une extraction fiable sera possible.",
  },
  {
    annee: 2025, option: "son", label: "Session 2025",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/18320/18320-25mvptess-sujet-1_0.pdf", format: "pdf" },
      { titre: "Corrigé", url: "/corriges-bts/son/2025.pdf", format: "pdf" },
    ],
    note: "Corrigé rédigé par Claude (non officiel) — voir avertissement méthodologique en première page du document.",
  },
  {
    annee: 2026, option: "son", label: "Session 2026",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/19397/19397-26mvptess-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: "/corriges-bts/son/2026.pdf", format: "pdf" },
    ],
    note: "Corrigé rédigé par Claude (non officiel) — voir avertissement méthodologique en première page du document.",
  },

  // ========================================================= OPTION IMAGE
  {
    annee: "0", option: "image", label: "Sujet zéro",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/5904/5904-ptes-mi-sujet-zero.pdf", format: "pdf" },
      { titre: "Corrigé", url: "/corriges-bts/image/0.pdf", format: "pdf" },
    ],
    note: "Corrigé rédigé par Claude (non officiel) — voir avertissement méthodologique en première page du document.",
  },
  { annee: 2001, option: "image", label: "Session 2001", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2002, option: "image", label: "Session 2002", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2003, option: "image", label: "Session 2003", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2004, option: "image", label: "Session 2004", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2005, option: "image", label: "Session 2005", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2006, option: "image", label: "Session 2006", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2007, option: "image", label: "Session 2007", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2008, option: "image", label: "Session 2008", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2009, option: "image", label: "Session 2009", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2010, option: "image", label: "Session 2010", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment (épreuve scindée U3/U4 avant 2016)." },
  {
    annee: 2012, option: "image", label: "Session 2012",
    papiers: [
      { titre: "Sujet — Sciences physiques (U3, code MVISP)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/12/320/3232000/_3203232012-U3.pdf", format: "pdf" },
      { titre: "Sujet — Technologie des équipements et supports (U4)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/12/320/3232000/_-3203232012-U4.pdf", format: "pdf" },
    ],
    note: "Épreuve encore scindée en deux sujets séparés (avant la fusion 2016). Aucun corrigé localisé en ligne pour le moment.",
  },
  {
    annee: 2013, option: "image", label: "Session 2013",
    papiers: [
      { titre: "Sujet — Technologie des équipements et supports (U4, code MVITES)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/13/320/3232000/_3203232013_U4.pdf", format: "pdf" },
    ],
    note: "Épreuve encore scindée en deux sujets séparés ; seul le sujet de technologie (U4) a été localisé en ligne pour l'instant.",
  },
  {
    annee: 2014, option: "image", label: "Session 2014",
    papiers: [
      { titre: "Sujet — Sciences physiques (U3, code MVISP)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/14/320/3232000/E3/+32320-U3-Metiers_image.pdf", format: "pdf" },
      { titre: "Sujet — Technologie des équipements et supports (U4)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/14/320/3232000/E4/+32320-U4-Image.pdf", format: "pdf" },
    ],
    note: "Épreuve encore scindée en deux sujets séparés (avant la fusion 2016). Aucun corrigé localisé en ligne pour le moment.",
  },
  {
    annee: 2015, option: "image", label: "Session 2015",
    papiers: [
      { titre: "Sujet — Technologie des équipements et supports (U4)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/15/320/3232000/E4/+32320-U4.pdf", format: "pdf" },
    ],
    note: "Épreuve encore scindée en deux sujets séparés ; seul le sujet de technologie (U4) a été localisé en ligne pour l'instant (le sujet de sciences physiques U3 n'a pas été retrouvé).",
  },
  {
    annee: 2016, option: "image", label: "Session 2016",
    papiers: [
      { titre: "Sujet", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/16/320/3232900/E2/u3_SUJET%20IMAGE.pdf", format: "pdf" },
      { titre: "Corrigé", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/7522/7522-corrige-mi-ptes.pdf", format: "pdf" },
    ],
    note: "Première session du sujet fusionné « Physique et Technique des Équipements et Supports » (U3, code MVPTESI). Sujet hébergé sur bnseep.eduscol.education.fr (domaine parfois inaccessible aux outils de Claude).",
  },
  {
    annee: 2017, option: "image", label: "Session 2017",
    papiers: [
      { titre: "Sujet", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/17/320/3232900/E3/U3_SUJET_opt.m%C3%A9tiers%20image.pdf", format: "pdf" },
      { titre: "Corrigé", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/8742/8742-ptes-image-2017-corrige.pdf", format: "pdf" },
    ],
    note: "Sujet hébergé sur bnseep.eduscol.education.fr (domaine parfois inaccessible aux outils de Claude).",
  },
  {
    annee: 2018, option: "image", label: "Session 2018",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/9921/9921-bts-ma-mi-ptes-sujet-2018.pdf", format: "pdf" },
      { titre: "Corrigé", url: "/corriges-bts/image/2018.pdf", format: "pdf" },
    ],
    note: "Corrigé rédigé par Claude (non officiel) — voir avertissement méthodologique en première page du document.",
  },
  {
    annee: 2019, option: "image", label: "Session 2019",
    papiers: [
      { titre: "Sujet", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/19/320/3232900/E3/U3_SUJET-OI.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "PDF officiel hébergé sur un domaine non accessible aux outils de Claude pour le moment ; corrigé à produire dès que le texte complet sera accessible.",
  },
  {
    annee: 2020, option: "image", label: "Session 2020",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/12524/12524-epreuve-e3-bts-mav-image-ptes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: "/corriges-bts/image/2020.pdf", format: "pdf" },
    ],
    note: "Corrigé rédigé par Claude (non officiel) — voir avertissement méthodologique en première page du document.",
  },
  {
    annee: 2021, option: "image", label: "Session 2021",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/13528/13528-mvptesi-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session ; corrigé Claude à produire.",
  },
  {
    annee: 2022, option: "image", label: "Session 2022",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/14644/14644-bts-ma-mi-2022-ptes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session ; corrigé Claude à produire.",
  },
  {
    annee: 2023, option: "image", label: "Session 2023",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/15924/15924-bts-ma-mi-2023-ptes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session ; corrigé Claude à produire.",
  },
  {
    annee: 2024, option: "image", label: "Session 2024",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/17180/17180-24mvptesi-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session ; corrigé Claude à produire.",
  },
  {
    annee: 2025, option: "image", label: "Session 2025",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/18319/18319-25mvptesi-sujet-1.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session ; corrigé Claude à produire.",
  },
  {
    annee: 2026, option: "image", label: "Session 2026",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/19396/19396-26mvptesi-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Session la plus récente : le corrigé officiel n'est généralement publié qu'après la session suivante.",
  },

  // ======================================================= OPTION MONTAGE
  {
    annee: "0", option: "montage", label: "Sujet zéro",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/5905/5905-ptes-mmp-sujet-zero.pdf", format: "pdf" },
    ],
    note: "Document de cadrage rédigé avant la fusion des sujets (un par option) ; aucun corrigé localisé en ligne pour le moment.",
  },
  { annee: 2001, option: "montage", label: "Session 2001", papiers: [], note: "L'option Montage et Postproduction n'existait pas encore (créée par arrêté du 3 juillet 2002)." },
  { annee: 2002, option: "montage", label: "Session 2002", papiers: [], note: "L'option Montage et Postproduction n'existait pas encore (créée par arrêté du 3 juillet 2002)." },
  { annee: 2003, option: "montage", label: "Session 2003", papiers: [], note: "Première session organisable en théorie dès 2004 (option créée en 2002) ; aucun sujet localisé pour 2003." },
  { annee: 2004, option: "montage", label: "Session 2004", papiers: [], note: "Première session officielle de l'option (créée par arrêté du 3 juillet 2002) ; sujet non localisé en ligne pour le moment." },
  { annee: 2005, option: "montage", label: "Session 2005", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2006, option: "montage", label: "Session 2006", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2007, option: "montage", label: "Session 2007", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2008, option: "montage", label: "Session 2008", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2009, option: "montage", label: "Session 2009", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2010, option: "montage", label: "Session 2010", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment (épreuve scindée U3/U4 avant 2016)." },
  { annee: 2011, option: "montage", label: "Session 2011", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment (épreuve scindée U3/U4 avant 2016)." },
  {
    annee: 2012, option: "montage", label: "Session 2012",
    papiers: [
      { titre: "Sujet — Sciences physiques (U3)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/12/320/3232200/_3203232212-U3.pdf", format: "pdf" },
    ],
    note: "Épreuve encore scindée en deux sujets séparés (avant la fusion 2016) ; seul le sujet de sciences physiques (U3) a été localisé en ligne pour l'instant. Aucun corrigé localisé.",
  },
  {
    annee: 2013, option: "montage", label: "Session 2013",
    papiers: [
      { titre: "Sujet — Sciences physiques (U3)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/13/320/3232200/_3203232213_U3.pdf", format: "pdf" },
    ],
    note: "Épreuve encore scindée en deux sujets séparés ; seul le sujet de sciences physiques (U3) a été localisé en ligne pour l'instant.",
  },
  {
    annee: 2014, option: "montage", label: "Session 2014",
    papiers: [
      { titre: "Sujet — Sciences physiques (U3)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/14/320/3232200/E3/+32322-U3-Montage.pdf", format: "pdf" },
      { titre: "Sujet — Technologie des équipements et supports (U4)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/14/320/3232200/E4/+32322-U4-Montage.pdf", format: "pdf" },
    ],
    note: "Épreuve encore scindée en deux sujets séparés (avant la fusion 2016). Aucun corrigé localisé en ligne pour le moment.",
  },
  {
    annee: 2015, option: "montage", label: "Session 2015",
    papiers: [
      { titre: "Sujet — Sciences physiques (U3)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/15/320/3232200/E3/+32322-U3.pdf", format: "pdf" },
      { titre: "Sujet — Technologie des équipements et supports (U4)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/15/320/3232200/E4/+32322-U4.pdf", format: "pdf" },
    ],
    note: "Épreuve encore scindée en deux sujets séparés (avant la fusion 2016). Aucun corrigé localisé en ligne pour le moment.",
  },
  {
    annee: 2016, option: "montage", label: "Session 2016",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/7523/7523-sujet-mmp.pdf", format: "pdf" },
      { titre: "Corrigé", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/7523/7523-corrige-mmp-ptes.pdf", format: "pdf" },
    ],
    note: "Première session du sujet fusionné « Physique et Technique des Équipements et Supports » (U3, code MVPTESM).",
  },
  {
    annee: 2017, option: "montage", label: "Session 2017",
    papiers: [
      { titre: "Sujet", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/17/320/3232200/E3/U3_SUJET_opt.montage.pdf", format: "pdf" },
      { titre: "Corrigé", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/8743/8743-ptes-2017-montage-corrige.pdf", format: "pdf" },
    ],
    note: "Sujet hébergé sur bnseep.eduscol.education.fr (domaine parfois inaccessible aux outils de Claude).",
  },
  {
    annee: 2018, option: "montage", label: "Session 2018",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/9927/9927-bts-ma-mmp-ptes-sujet-2018.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2019, option: "montage", label: "Session 2019",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/11208/11208-epreuve-e3-bts-mav-montage-ptes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2020, option: "montage", label: "Session 2020",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/12527/12527-epreuve-e3-bts-mav-montage-ptes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2021, option: "montage", label: "Session 2021",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/13530/13530-mvptesm-2021-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2022, option: "montage", label: "Session 2022",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/14646/14646-bts-ma-mmp-2022-ptes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2023, option: "montage", label: "Session 2023",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/15928/15928-bts-ma-mmp-2023-ptes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2024, option: "montage", label: "Session 2024",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/17182/17182-24mvptesm-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2025, option: "montage", label: "Session 2025",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/18321/18321-25mvptesm-sujet-1.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2026, option: "montage", label: "Session 2026",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/19398/19398-26mvptesm-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Session la plus récente : le corrigé officiel n'est généralement publié qu'après la session suivante.",
  },

  // ================================================== GESTION DE PRODUCTION ======
  // Épreuve spécifique à cette option : "Environnement économique, juridique et
  // technologie des équipements et supports" (U3, code EEJTES/MVEJTES), commune à
  // tous les thèmes de production (documentaire, émission, série) — distincte de
  // l'épreuve PTES (physique/technologie) des autres options.
  {
    annee: "0", option: "gestionprod", label: "Sujet zéro",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/5896/5896-eejtes-sujet-zero.pdf", format: "pdf" },
      { titre: "Corrigé indicatif", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/5896/5896-eejtes-sujet-zero-corrige.doc", format: "docx" },
    ],
  },
  { annee: 2001, option: "gestionprod", label: "Session 2001", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2002, option: "gestionprod", label: "Session 2002", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2003, option: "gestionprod", label: "Session 2003", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2004, option: "gestionprod", label: "Session 2004", papiers: [], note: "Sujet non localisé en ligne ; PDF de l'archive locale utilisé pour la banque de questions." },
  { annee: 2005, option: "gestionprod", label: "Session 2005", papiers: [], note: "Sujet non localisé en ligne ; PDF de l'archive locale utilisé pour la banque de questions." },
  { annee: 2006, option: "gestionprod", label: "Session 2006", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2007, option: "gestionprod", label: "Session 2007", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2008, option: "gestionprod", label: "Session 2008", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2009, option: "gestionprod", label: "Session 2009", papiers: [], note: "Sujet et corrigé non localisés en ligne pour le moment." },
  { annee: 2010, option: "gestionprod", label: "Session 2010", papiers: [], note: "Sujet non localisé en ligne ; PDF de l'archive locale utilisé pour la banque de questions." },
  {
    annee: 2011, option: "gestionprod", label: "Session 2011",
    papiers: [],
    note: "Sujet non localisé en ligne ; PDF de l'archive locale utilisé pour la banque de questions.",
  },
  { annee: 2012, option: "gestionprod", label: "Session 2012", papiers: [], note: "Sujet non localisé en ligne ; PDF de l'archive locale utilisé pour la banque de questions." },
  { annee: 2013, option: "gestionprod", label: "Session 2013", papiers: [], note: "Sujet non localisé en ligne ; PDF de l'archive locale utilisé pour la banque de questions." },
  {
    annee: 2014, option: "gestionprod", label: "Session 2014",
    papiers: [
      { titre: "Technologie des équipements et supports (U4, code MVGTES)", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/14/320/3232400/E4/+32320-U4-GP.pdf", format: "pdf" },
    ],
    note: "Épreuve encore scindée en deux sujets séparés (avant la fusion 2016) ; seul le sujet de technologie (U4) a été relocalisé en ligne pour l'instant.",
  },
  { annee: 2015, option: "gestionprod", label: "Session 2015", papiers: [], note: "Sujet non localisé en ligne ; PDF de l'archive locale utilisé pour la banque de questions." },
  {
    annee: 2016, option: "gestionprod", label: "Session 2016",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/7521/7521-sujet-tes-eej-gp.doc", format: "docx" },
      { titre: "Corrigé", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/7521/7521-corrige-tes-eej-gp.pdf", format: "pdf" },
    ],
    note: "Première session du sujet fusionné « Environnement économique, juridique et technologie des équipements et supports » (U3, code MVEEJTES).",
  },
  {
    annee: 2017, option: "gestionprod", label: "Session 2017",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/8741/8741-eej-tes-sujet-2017.pdf", format: "pdf" },
      { titre: "Corrigé", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/8741/8741-ptes-gestion-de-production-corrige-2017.pdf", format: "pdf" },
    ],
  },
  {
    annee: 2018, option: "gestionprod", label: "Session 2018",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/9919/9919-bts-ma-gp-eejtes-sujet-2018.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2019, option: "gestionprod", label: "Session 2019",
    papiers: [
      { titre: "Sujet", url: "https://bnseep.eduscol.education.fr/ressources/examens/sujets/19/320/3232800/E3/U3_SUJET-GP.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2020, option: "gestionprod", label: "Session 2020",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/12523/12523-epreuve-e3-bts-mav-gestion-de-la-production-sujet-ejtes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2021, option: "gestionprod", label: "Session 2021",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/13525/13525-mvejtes-2021-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2022, option: "gestionprod", label: "Session 2022",
    papiers: [
      { titre: "Sujet", url: "https://eduscol.education.fr/sti/sites/eduscol.education.fr.sti/files/concours-examens/14643/14643-bts-ma-gp-2022-eejtes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2023, option: "gestionprod", label: "Session 2023",
    papiers: [
      { titre: "Sujet", url: "https://eduscol.education.fr/sti/sites/eduscol.education.fr.sti/files/concours-examens/15923/15923-bts-ma-gp-2023-eejtes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2024, option: "gestionprod", label: "Session 2024",
    papiers: [
      { titre: "Sujet", url: "https://eduscol.education.fr/sti/sites/eduscol.education.fr.sti/files/concours-examens/17178/17178-24mvejtes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2025, option: "gestionprod", label: "Session 2025",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/18318/18318-25mvejtes-option-gp-eejtes-sujet-v1.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Aucun corrigé officiel localisé pour cette session.",
  },
  {
    annee: 2026, option: "gestionprod", label: "Session 2026",
    papiers: [
      { titre: "Sujet", url: "https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/19395/19395-26mvejtes-sujet.pdf", format: "pdf" },
      { titre: "Corrigé", url: null, format: "pdf" },
    ],
    note: "Session la plus récente : le corrigé officiel n'est généralement publié qu'après la session suivante.",
  },
];

export const OPTIONS = {
  son: "Métiers du Son",
  image: "Métiers de l'Image",
  montage: "Métiers du Montage et de la Postproduction",
  gestionprod: "Gestion de Production",
};
