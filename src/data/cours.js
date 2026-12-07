// =====================================================================
//  CONTENU DES COURS
//  - id : utilisé dans le code → minuscules, sans accent ni espace
//  - niveaux : un seul niveau "programme" par matière BTS (acoustique,
//    technologie, électricité) — la liste et l'ordre des leçons suivent
//    exactement le plan de cours officiel (tableur "plan de cours").
//    Une leçon sans fichier .mdx correspondant s'affiche quand même,
//    en texte simple (pas de lien), en attendant d'être rédigée.
//  Matière sans chapitre → la page affiche « Bientôt disponible ».
// =====================================================================

export const matieres = [

  // ----------------------------------------------------------- ACOUSTIQUE
  {
    id: "acoustique",
    nom: "Acoustique",
    description: "Comprendre le son",
    niveaux: [
      { id: "programme", nom: "", description: "" },
    ],
    chapitres: [
      {
        titre: "Généralités",
        niveaux: {
          programme: ["Le son"],
        },
      },
      {
        titre: "Signaux",
        niveaux: {
          programme: [
            "Généralités des signaux", "Signaux périodiques", "Signaux non périodiques", "Le décibel",
            "Dynamique", "La phase", "Le sinus", "La transformée de Fourier",
            "Distorsion", "Modulation",
          ],
        },
      },
      {
        titre: "L'onde sonore",
        niveaux: {
          programme: [
            "Onde sonore", "Propagation dans l'air", "Effet Doppler", "Equation des ondes",
            "OPPH", "Energie de l'onde", "Interfaces et réflexions", "Ondes stationnaires",
            "Résonances des cordes",
          ],
        },
      },
      {
        titre: "Psychoacoustique",
        niveaux: {
          programme: [
            "L'oreille et l'ouïe", "dB SPL", "Perception de l'intensité", "Pondérations",
            "Effet de masque", "Perception de la hauteur", "Spatialisation du son",
          ],
        },
      },
      {
        titre: "Champ libre",
        niveaux: {
          programme: [
            "Puissance et niveau de source", "Propagation source ponctuelle", "Directivité",
            "Source linéique", "Directivité à deux sources", "Placement des enceintes",
          ],
        },
      },
      {
        titre: "Champ réverbéré",
        niveaux: {
          programme: [
            "Introduction à la réverbération", "Modèle de Sabine", "Modèle de Eyring",
            "Autres modèles", "Niveau réverbéré", "Autres propriétés des salles", "Modes",
          ],
        },
      },
      {
        titre: "Correction acoustique",
        niveaux: {
          programme: [
            "Intro à la correction", "Absorbeurs", "Bass trap plan", "Helmotz",
            "Diffusion, dispersion", "Correction numérique",
          ],
        },
      },
      {
        titre: "Signal numérique",
        niveaux: {
          programme: ["Introduction", "Filtres", "Convolution", "Transformée en Z", "TFD / FFT"],
        },
      },
      {
        titre: "Couplage",
        niveaux: {
          programme: [
            "Reflexion et transmission", "Paroi et affaiblissement", "Isolation phonique",
            "Couplage stationnaire", "Couplage transitoire",
          ],
        },
      },
    ],
  },

  // ----------------------------------------------------------- TECHNOLOGIE
  {
    id: "technologie",
    nom: "Technologie",
    description: "Maîtriser les équipements audio",
    niveaux: [
      { id: "programme", nom: "", description: "" },
    ],
    chapitres: [
      {
        titre: "Chaîne du son",
        niveaux: { programme: ["Vision d'ensemble", "Niveau électrique", "Dynamique", "Meter"] },
      },
      {
        titre: "Microphones",
        niveaux: {
          programme: [
            "Capteurs, membranes et directivité", "Sensibilité et spécifications", "Technologies de micro",
            "Types de micro",
          ],
        },
      },
      {
        titre: "Câbles et connecteurs",
        niveaux: { programme: ["La liaison audio analogique", "Les connecteurs"] },
      },
      {
        titre: "Préamplis",
        niveaux: { programme: ["Entrées", "Impédance et perte de charge", "Gain et EIN", "DI", "Cloudlifter"] },
      },
      {
        titre: "Effets",
        niveaux: {
          programme: [
            "L'égaliseur (EQ)", "Filtres, ordre et phase", "Compresseur", "Calculs sur la dynamique",
            "Reverb et délai", "Chorus, flanger, phaser", "Distorsion", "Bitcrusher",
          ],
        },
      },
      {
        titre: "Table de mixage",
        niveaux: {
          programme: ["Fonctionnement et types de table", "Tranche", "Bus, VCA, AUX, matrice", "Carte son"],
        },
      },
      {
        titre: "Numérique",
        niveaux: {
          programme: [
            "Échantillonnage et quantification", "La conversion AD", "La conversion DA",
            "Technologies de CAN", "Technologies de CNA", "Encodage et compression",
            "Fichiers audio (conteneurs)", "Bruit numérique et dither",
          ],
        },
      },
      {
        titre: "Stéréo et surround",
        niveaux: {
          programme: ["Introduction", "Stéréo de temps", "Stéréo d'intensité", "Couples mixtes", "Système surround"],
        },
      },
      {
        titre: "Amplification",
        niveaux: { programme: ["Fonction et choix", "Spécificités", "Classes d'ampli"] },
      },
      {
        titre: "Casques",
        niveaux: { programme: ["Choisir son casque", "Ampli casque et impédance"] },
      },
      {
        titre: "Haut-parleurs",
        niveaux: {
          programme: [
            "Technologies et fonctionnement", "Charges", "Propriétés et spécifications", "Thiele et Small",
            "Charge close", "Bass-reflex", "Pavillon de compression", "Construction enceinte 3 voies",
            "Line array", "Ligne 100V", "Caissons populaires",
          ],
        },
      },
      {
        titre: "Haute fréquence (HF)",
        niveaux: { programme: ["Les modulations", "La HF"] },
      },
      {
        titre: "Supports",
        niveaux: { programme: ["Bande magnétique", "Vinyle", "CD-ROM", "Streaming"] },
      },
      {
        titre: "Informatique",
        niveaux: { programme: ["Composition d'un PC"] },
      },
      {
        titre: "Liaisons numériques",
        niveaux: {
          programme: [
            "Généralités des liaisons numériques", "Protocoles audio", "Protocoles non audio", "Synchro",
            "MIDI", "Théorie de la transmission numérique", "Câbles numériques",
          ],
        },
      },
      {
        titre: "Réseau",
        niveaux: { programme: ["Généralités"] },
      },
    ],
  },

  // ----------------------------------------------------------- ÉLECTRICITÉ
  {
    id: "electricite",
    nom: "Électricité",
    description: "Principes et utilisation",
    niveaux: [
      { id: "programme", nom: "", description: "" },
    ],
    chapitres: [
      {
        titre: "L'électricité",
        niveaux: {
          programme: ["Le phénomène électrique", "Loi d'Ohm", "Circuits", "MET/MEN", "Électromagnétisme"],
        },
      },
      {
        titre: "Habilitation électrique",
        niveaux: { programme: ["Risques électriques", "Installation", "Équipements", "Habilitation"] },
      },
      {
        titre: "Électrotechnique",
        niveaux: {
          programme: ["Puissance complexe", "Transformateurs", "Batterie et photovoltaïque", "AC/DC", "Triphasé"],
        },
      },
      {
        titre: "Électronique",
        niveaux: {
          programme: [
            "Résistance", "Condensateur", "Bobine", "Impédance complexe", "Filtrage analogique passif",
            "Transistor", "Lampe triode", "AOP", "Filtre actif",
          ],
        },
      },
    ],
  },

  // ----------------------------------------------------------- SCIENCES
  {
    id: "sciences",
    nom: "Sciences",
    description: "Revenir aux bases",
    niveaux: [
      { id: "debutant", nom: "Débutant", description: "Histoire et principes" },
      { id: "confirme", nom: "Confirmé", description: "Physique avancée" },
    ],
    chapitres: [
      {
        titre: "Mesures et unités",
        niveaux: {
          debutant: ["Méthode scientifique", "Histoire des sciences", "La mesure et l'unité", "Les unités SI"],
          confirme: ["Préfixes et puissances de 10", "Écriture scientifique", "Unités composées", "Conversions"],
        },
      },
      {
        titre: "Équations",
        niveaux: { confirme: ["Équations du 1er ordre", "Logarithmes", "Puissances", "Équations du 2nd ordre", "Dérivée et primitive", "Équations différentielles"] },
      },
      {
        titre: "Géométrie",
        niveaux: { confirme: ["Repère réel", "Plan complexe", "Vecteurs", "Trigonométrie", "Bases géométriques"] },
      },
    ],
  },

  // ----------------------------------------------------------- CULTURE
  {
    id: "culture",
    nom: "Culture",
    description: "Histoires de son",
    niveaux: [
      { id: "tout", nom: "Tous niveaux", description: "Pour tous" },
      { id: "nerds", nom: "Nerds", description: "Pour les nerds uniquement" },
    ],
    chapitres: [
      {
        titre: "Sources sonores",
        niveaux: {
          tout: ["Les instruments de musique", "Les cordes", "Les vents", "Les percussions"],
          nerds: ["Les instruments électroniques", "Les instruments numériques"],
        },
      },
      {
        titre: "La synthèse",
        niveaux: {
          tout: ["Introduction à la synthèse", "Histoire de la synthèse"],
          nerds: ["Synthèse additive", "Synthèse par modulation", "Wave shaping", "Wavetable", "Synthèse soustractive", "Synthèse granulaire", "Synthèse pulsar", "Synthèse à modèle physique", "Synthèse analogique virtuelle", "Synthèse formantique", "Synthèse graphique", "Synthèse concaténative", "Synthèse stochastique et chaotique", "Synthèse par segment de forme d'onde"],
        },
      },
      {
        titre: "Industrie musicale",
        niveaux: { tout: ["Enregistrer la musique", "Convertir la musique", "Amplifier la musique", "Miniaturiser la musique", "Numériser la musique", "Partager la musique"] },
      },
      {
        titre: "Législation",
        niveaux: { tout: ["Niveau sonore en concert", "Bruit de voisinage", "Niveau sonore en entreprise", "Propriétés acoustiques des lieux publics"] },
      },
    ],
  },
];
