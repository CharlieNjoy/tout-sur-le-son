// =====================================================================
//  FICHES D'ÉQUATIONS — une liste de formules par matière, groupées par
//  chapitre (mêmes chapitres que data/cours.js).
//
//  formule : HTML de confiance (rendu avec set:html par FicheEquation.astro).
//  Utiliser <sup>/<sub> pour exposants/indices, et la classe .fraction
//  (voir styles/global.css) pour une barre de fraction :
//    <span class="fraction"><span class="num">a</span><span class="den">b</span></span>
// =====================================================================

const frac = (num, den) => `<span class="fraction"><span class="num">${num}</span><span class="den">${den}</span></span>`;

export const equations = {

  // ----------------------------------------------------------- ACOUSTIQUE
  acoustique: [
    {
      chapitre: "Signaux",
      formules: [
        {
          nom: "Période et fréquence",
          formule: `T = ${frac("1", "f")}`,
          variables: [
            { symbole: "T", description: "période", unite: "s" },
            { symbole: "f", description: "fréquence", unite: "Hz" },
          ],
        },
        {
          nom: "Niveau en décibels (pression)",
          formule: `L<sub>p</sub> = 20 · log(${frac("p", "p<sub>0</sub>")})`,
          variables: [
            { symbole: "L<sub>p</sub>", description: "niveau de pression sonore", unite: "dB SPL" },
            { symbole: "p", description: "pression acoustique mesurée", unite: "Pa" },
            { symbole: "p<sub>0</sub>", description: "pression de référence = 20 µPa" },
          ],
          note: "Doubler la pression → +6 dB. Multiplier la pression par 10 → +20 dB.",
        },
        {
          nom: "Déphasage ↔ retard temporel",
          formule: `${frac("φ", "360°")} = ${frac("Δt", "T")}`,
          variables: [
            { symbole: "φ", description: "déphasage", unite: "°" },
            { symbole: "Δt", description: "retard entre les deux signaux", unite: "s" },
            { symbole: "T", description: "période du signal", unite: "s" },
          ],
          note: "Produit en croix : φ = 360 · Δt / T.",
        },
        {
          nom: "Taux de distorsion harmonique (THD)",
          formule: `THD = ${frac("√(V<sub>2</sub>² + V<sub>3</sub>² + ...)", "V<sub>1</sub>")} × 100`,
          variables: [
            { symbole: "V<sub>1</sub>", description: "amplitude du fondamental" },
            { symbole: "V<sub>n</sub>", description: "amplitude de l'harmonique n" },
          ],
        },
      ],
    },
    {
      chapitre: "L'onde sonore",
      formules: [
        {
          nom: "Vitesse du son dans l'air (approximation)",
          formule: "c ≈ 331 + 0,6 · θ",
          variables: [
            { symbole: "c", description: "célérité du son", unite: "m/s" },
            { symbole: "θ", description: "température de l'air", unite: "°C" },
          ],
        },
        {
          nom: "Vitesse du son (formule complète)",
          formule: "c = 20,05 · √(T)",
          variables: [{ symbole: "T", description: "température absolue", unite: "K" }],
        },
        {
          nom: "Longueur d'onde",
          formule: `λ = ${frac("c", "f")}`,
          variables: [
            { symbole: "λ", description: "longueur d'onde", unite: "m" },
            { symbole: "c", description: "célérité du son", unite: "m/s" },
            { symbole: "f", description: "fréquence", unite: "Hz" },
          ],
        },
        {
          nom: "Loi de l'inverse carré (champ libre)",
          formule: `I = ${frac("P", "4π·r²")}`,
          variables: [
            { symbole: "I", description: "intensité acoustique", unite: "W/m²" },
            { symbole: "P", description: "puissance de la source", unite: "W" },
            { symbole: "r", description: "distance à la source", unite: "m" },
          ],
        },
        {
          nom: "Atténuation avec la distance",
          formule: `ΔL = 20 · log(${frac("r<sub>2</sub>", "r<sub>1</sub>")})`,
          variables: [{ symbole: "ΔL", description: "variation de niveau entre r₁ et r₂", unite: "dB" }],
          note: "En champ libre : −6 dB chaque fois que la distance double.",
        },
        {
          nom: "Effet Doppler",
          formule: `f' = f · ${frac("c ± v<sub>récepteur</sub>", "c ± v<sub>source</sub>")}`,
          variables: [
            { symbole: "f'", description: "fréquence perçue" },
            { symbole: "f", description: "fréquence émise" },
            { symbole: "c", description: "célérité du son", unite: "m/s" },
          ],
        },
        {
          nom: "Équation de propagation (d'Alembert)",
          formule: `${frac("∂²p", "∂x²")} = ${frac("1", "c²")} · ${frac("∂²p", "∂t²")}`,
          variables: [
            { symbole: "p", description: "pression acoustique, fonction de x et t", unite: "Pa" },
            { symbole: "c", description: "célérité du son dans le milieu", unite: "m/s" },
          ],
          note: "Solution générale : p(x,t) = F(x − c·t) + G(x + c·t) (onde progressive + onde régressive).",
        },
        {
          nom: "OPPH (onde plane progressive harmonique)",
          formule: "p(x, t) = P₀ · cos(ωt − kx)",
          variables: [
            { symbole: "P₀", description: "amplitude de pression", unite: "Pa" },
            { symbole: "ω", description: "pulsation = 2πf", unite: "rad/s" },
            { symbole: "k", description: "nombre d'onde = ω/c = 2π/λ", unite: "rad/m" },
          ],
          note: "Relation de dispersion : k = ω/c.",
        },
        {
          nom: "Impédance et intensité acoustiques",
          formule: `Z<sub>s</sub> = ρ·c &nbsp;·&nbsp; I = ${frac("p²", "Z<sub>s</sub>")} = p · v`,
          variables: [
            { symbole: "Z<sub>s</sub>", description: "impédance acoustique caractéristique du milieu", unite: "kg/m²/s (Rayl)" },
            { symbole: "ρ", description: "masse volumique du milieu", unite: "kg/m³" },
            { symbole: "v", description: "vitesse vibratoire des particules", unite: "m/s" },
          ],
          note: "Dans l'air à 20°C, Zs ≈ 415 Rayl. Équipartition de l'énergie : εc = εp.",
        },
      ],
    },
    {
      chapitre: "Psychoacoustique",
      formules: [
        {
          nom: "Somme de niveaux (sources incohérentes)",
          formule: "L<sub>total</sub> = 10 · log(10^(L₁/10) + 10^(L₂/10) + ...)",
          variables: [{ symbole: "L<sub>n</sub>", description: "niveau de la source n", unite: "dB" }],
          note: "Deux sources de même niveau → +3 dB. Dix sources identiques → +10 dB.",
        },
        {
          nom: "Bande critique",
          formule: `Δf = ${frac("f · n", "50")}`,
          variables: [
            { symbole: "f", description: "fréquence centrale", unite: "Hz" },
            { symbole: "n", description: "résolution fréquentielle de l'oreille à f", unite: "%" },
          ],
          note: "f<sub>max</sub> = f·(1 + n/100), f<sub>min</sub> = f·(1 − n/100). Avec n ≈ 0,3 % en zone sensible (500 Hz - 2 kHz).",
        },
        {
          nom: "ERB (Equivalent Rectangular Bandwidth)",
          formule: `ERB(f) = 24,7 · (1 + ${frac("4,37 · f", "1000")})`,
          variables: [{ symbole: "f", description: "fréquence centrale du filtre auditif", unite: "Hz" }],
          note: "Modèle de Glasberg & Moore : largeur du filtre auditif rectangulaire équivalent.",
        },
        {
          nom: "Échelle des mels (hauteur perçue)",
          formule: `mel = 2595 · log(1 + ${frac("f", "700")})`,
          variables: [{ symbole: "f", description: "fréquence du son pur", unite: "Hz" }],
          note: "Réciproque : f = 700 · (10^(mel/2595) − 1). Par convention, 1000 Hz = 1000 mel.",
        },
        {
          nom: "Effet de masque — règle pratique",
          formule: "Δf < ERB(f) → fort risque de masquage",
          variables: [{ symbole: "ERB(f)", description: "largeur du filtre auditif à la fréquence f (voir ERB ci-dessus)", unite: "Hz" }],
          note: "Deux sons séparés de moins d'un ERB tombent dans le même filtre auditif : un son fort y masque plus facilement un son faible. Le masquage fréquentiel est asymétrique (plus efficace vers les fréquences supérieures que vers les inférieures) ; il existe aussi un masquage temporel (pré-stimulus : quelques ms ; post-stimulus : jusqu'à 100-200 ms).",
        },
        {
          nom: "Tempérament égal (rapport d'un demi-ton)",
          formule: "r = 2^(1/12) ≈ 1,05946",
          variables: [{ symbole: "r", description: "rapport de fréquence entre deux demi-tons consécutifs" }],
          note: "f · r¹² = 2f : douze demi-tons successifs reconstituent l'octave (×2).",
        },
        {
          nom: "Écart en cents",
          formule: `cents = 1200 · log<sub>2</sub>(${frac("f<sub>2</sub>", "f<sub>1</sub>")})`,
          variables: [{ symbole: "f<sub>1</sub>, f<sub>2</sub>", description: "fréquences comparées", unite: "Hz" }],
          note: "100 cents = 1 demi-ton ; 1200 cents = 1 octave.",
        },
      ],
    },
    {
      chapitre: "Champ libre",
      formules: [
        {
          nom: "Niveau de puissance acoustique",
          formule: `L<sub>W</sub> = 10 · log(${frac("W", "W<sub>0</sub>")})`,
          variables: [
            { symbole: "L<sub>W</sub>", description: "niveau de puissance acoustique", unite: "dB" },
            { symbole: "W<sub>0</sub>", description: "puissance de référence = 1 pW" },
          ],
        },
        {
          nom: "Pression à partir de la puissance (source omnidirectionnelle)",
          formule: "L<sub>p</sub> = L<sub>W</sub> − 20 · log(r) − 11",
          variables: [{ symbole: "r", description: "distance à la source", unite: "m" }],
        },
        {
          nom: "Indice de directivité",
          formule: "DI = 10 · log(Q)",
          variables: [{ symbole: "Q", description: "facteur de directivité (1 = omnidirectionnel)" }],
        },
      ],
    },
    {
      chapitre: "Champ réverbéré",
      formules: [
        {
          nom: "Loi de Sabine",
          formule: `TR = 0,16 · ${frac("V", "A")}`,
          variables: [
            { symbole: "TR", description: "temps de réverbération (RT60)", unite: "s" },
            { symbole: "V", description: "volume de la salle", unite: "m³" },
            { symbole: "A", description: "surface d'absorption équivalente = Σ Sᵢ·αᵢ", unite: "m²" },
          ],
        },
        {
          nom: "Niveau en champ réverbéré",
          formule: `L<sub>p,rev</sub> = L<sub>W</sub> + 10 · log(${frac("4", "A")})`,
          variables: [{ symbole: "A", description: "surface d'absorption équivalente de la salle", unite: "m²" }],
        },
        {
          nom: "Loi d'Eyring",
          formule: `TR = ${frac("0,16 · V", "−S · ln(1 − ᾱ)")}`,
          variables: [
            { symbole: "S", description: "surface totale des parois", unite: "m²" },
            { symbole: "ᾱ", description: "coefficient d'absorption moyen" },
          ],
          note: "Plus précise que Sabine quand ᾱ est élevé (salle très absorbante).",
        },
        {
          nom: "Fréquences propres d'une salle (mode axial)",
          formule: `f = ${frac("n · c", "2L")}`,
          variables: [
            { symbole: "n", description: "numéro du mode (1, 2, 3…)" },
            { symbole: "L", description: "dimension de la salle sur l'axe considéré", unite: "m" },
          ],
        },
      ],
    },
    {
      chapitre: "Couplage",
      formules: [
        {
          nom: "Indice d'affaiblissement acoustique",
          formule: `R = 10 · log(${frac("1", "τ")})`,
          variables: [
            { symbole: "R", description: "indice d'affaiblissement", unite: "dB" },
            { symbole: "τ", description: "facteur de transmission (puissance transmise / incidente)" },
          ],
        },
        {
          nom: "Loi de masse",
          formule: "R ≈ 20 · log(m · f) − 47",
          variables: [
            { symbole: "m", description: "masse surfacique de la paroi", unite: "kg/m²" },
            { symbole: "f", description: "fréquence", unite: "Hz" },
          ],
          note: "+6 dB d'affaiblissement chaque fois que la masse (ou la fréquence) double.",
        },
      ],
    },
    {
      chapitre: "Correction acoustique",
      formules: [
        {
          nom: "Coefficient d'absorption moyen",
          formule: `ᾱ = ${frac("Σ Sᵢ · αᵢ", "Σ Sᵢ")}`,
          variables: [{ symbole: "α<sub>i</sub>", description: "coefficient d'absorption de la surface i" }],
        },
        {
          nom: "Résonateur de Helmholtz",
          formule: `f = ${frac("c", "2π")} · √(${frac("S", "V · L<sub>eff</sub>")})`,
          variables: [
            { symbole: "S", description: "section du col", unite: "m²" },
            { symbole: "V", description: "volume de la cavité", unite: "m³" },
            { symbole: "L<sub>eff</sub>", description: "longueur effective du col (corrigée)", unite: "m" },
          ],
        },
      ],
    },
  ],

  // ----------------------------------------------------------- TECHNOLOGIE
  technologie: [
    {
      chapitre: "Chaîne du son",
      formules: [
        {
          nom: "Gain en tension",
          formule: `G = 20 · log(${frac("V<sub>sortie</sub>", "V<sub>entrée</sub>")})`,
          variables: [{ symbole: "G", description: "gain", unite: "dB" }],
        },
        {
          nom: "dBu et dBV (références de tension)",
          formule: "dBu = 20 · log(V / 0,775) &nbsp;·&nbsp; dBV = 20 · log(V / 1)",
          variables: [{ symbole: "V", description: "tension efficace mesurée", unite: "V" }],
        },
      ],
    },
    {
      chapitre: "Préamplis",
      formules: [
        {
          nom: "Perte de charge (pont diviseur d'impédance)",
          formule: `${frac("V<sub>reçue</sub>", "V<sub>source</sub>")} = ${frac("Z<sub>entrée</sub>", "Z<sub>entrée</sub> + Z<sub>sortie</sub>")}`,
          variables: [
            { symbole: "Z<sub>sortie</sub>", description: "impédance de sortie de la source" },
            { symbole: "Z<sub>entrée</sub>", description: "impédance d'entrée du préampli" },
          ],
          note: "Règle pratique : Z entrée ≥ 10 × Z sortie pour une perte négligeable.",
        },
      ],
    },
    {
      chapitre: "Effets",
      formules: [
        {
          nom: "Compresseur : niveau de sortie au-dessus du seuil",
          formule: `S = T + ${frac("E − T", "ratio")}`,
          variables: [
            { symbole: "E", description: "niveau d'entrée", unite: "dB" },
            { symbole: "T", description: "seuil (threshold)", unite: "dB" },
            { symbole: "S", description: "niveau de sortie", unite: "dB" },
          ],
        },
        {
          nom: "Fréquence de coupure d'un filtre RC",
          formule: `f<sub>c</sub> = ${frac("1", "2π · R · C")}`,
          variables: [
            { symbole: "R", description: "résistance", unite: "Ω" },
            { symbole: "C", description: "capacité", unite: "F" },
          ],
        },
      ],
    },
    {
      chapitre: "Amplification",
      formules: [
        {
          nom: "Puissance électrique (loi d'Ohm)",
          formule: "P = U · I",
          variables: [
            { symbole: "P", description: "puissance", unite: "W" },
            { symbole: "U", description: "tension", unite: "V" },
            { symbole: "I", description: "courant", unite: "A" },
          ],
          note: `Formes équivalentes : P = U²/R = R·I².`,
        },
        {
          nom: "Marge de headroom (ampli / enceinte)",
          formule: `H = 10 · log(${frac("P<sub>ampli</sub>", "P<sub>enceinte</sub>")})`,
          variables: [{ symbole: "H", description: "headroom disponible", unite: "dB" }],
        },
      ],
    },
    {
      chapitre: "Haut-parleurs",
      formules: [
        {
          nom: "SPL à partir de la sensibilité",
          formule: "SPL = Sensibilité + 10 · log(P)",
          variables: [
            { symbole: "Sensibilité", description: "niveau produit par 1 W à 1 m", unite: "dB SPL" },
            { symbole: "P", description: "puissance électrique fournie", unite: "W" },
          ],
        },
        {
          nom: "Fréquence de résonance (Thiele & Small)",
          formule: `F<sub>s</sub> = ${frac("1", "2π · √(C<sub>ms</sub> · M<sub>ms</sub>)")}`,
          variables: [
            { symbole: "C<sub>ms</sub>", description: "compliance mécanique de la suspension" },
            { symbole: "M<sub>ms</sub>", description: "masse mobile équivalente" },
          ],
        },
        {
          nom: "Accord d'un évent bass-reflex",
          formule: `F<sub>b</sub> = ${frac("c", "2π")} · √(${frac("S", "V · L<sub>eff</sub>")})`,
          variables: [
            { symbole: "S", description: "section de l'évent", unite: "m²" },
            { symbole: "V", description: "volume du caisson", unite: "m³" },
          ],
          note: "Même principe que le résonateur de Helmholtz.",
        },
      ],
    },
    {
      chapitre: "Numérique",
      formules: [
        {
          nom: "Théorème de Nyquist-Shannon",
          formule: "f<sub>e</sub> ≥ 2 · f<sub>max</sub>",
          variables: [
            { symbole: "f<sub>e</sub>", description: "fréquence d'échantillonnage", unite: "Hz" },
            { symbole: "f<sub>max</sub>", description: "fréquence la plus haute du signal", unite: "Hz" },
          ],
        },
        {
          nom: "Dynamique d'un convertisseur",
          formule: "D ≈ 6,02 · n + 1,76",
          variables: [
            { symbole: "D", description: "dynamique théorique", unite: "dB" },
            { symbole: "n", description: "résolution", unite: "bits" },
          ],
        },
      ],
    },
  ],

  // ----------------------------------------------------------- ÉLECTRICITÉ
  electricite: [
    {
      chapitre: "L'électricité",
      formules: [
        {
          nom: "Loi d'Ohm",
          formule: "U = R · I",
          variables: [
            { symbole: "U", description: "tension", unite: "V" },
            { symbole: "R", description: "résistance", unite: "Ω" },
            { symbole: "I", description: "intensité", unite: "A" },
          ],
        },
        {
          nom: "Puissance électrique",
          formule: `P = U · I = ${frac("U²", "R")} = R · I²`,
          variables: [{ symbole: "P", description: "puissance", unite: "W" }],
        },
        {
          nom: "Résistances en série / en parallèle",
          formule: `R<sub>série</sub> = ΣR<sub>i</sub> &nbsp;·&nbsp; ${frac("1", "R<sub>parallèle</sub>")} = Σ${frac("1", "R<sub>i</sub>")}`,
          variables: [],
          note: "Pour deux résistances en parallèle : R = R₁·R₂ / (R₁+R₂) (produit en croix).",
        },
        {
          nom: "Transformateur (rapport de transformation)",
          formule: `${frac("U<sub>1</sub>", "U<sub>2</sub>")} = ${frac("N<sub>1</sub>", "N<sub>2</sub>")} = ${frac("I<sub>2</sub>", "I<sub>1</sub>")}`,
          variables: [{ symbole: "N", description: "nombre de spires de chaque bobinage" }],
        },
      ],
    },
    {
      chapitre: "Électrotechnique",
      formules: [
        {
          nom: "Puissance complexe",
          formule: "S = P + j·Q &nbsp;·&nbsp; |S|² = P² + Q²",
          variables: [
            { symbole: "P", description: "puissance active", unite: "W" },
            { symbole: "Q", description: "puissance réactive", unite: "VAR" },
            { symbole: "S", description: "puissance apparente", unite: "VA" },
          ],
        },
      ],
    },
    {
      chapitre: "Électronique",
      formules: [
        {
          nom: "Réactance d'un condensateur",
          formule: `X<sub>C</sub> = ${frac("1", "2π · f · C")}`,
          variables: [{ symbole: "C", description: "capacité", unite: "F" }],
        },
        {
          nom: "Réactance d'une bobine",
          formule: "X<sub>L</sub> = 2π · f · L",
          variables: [{ symbole: "L", description: "inductance", unite: "H" }],
        },
        {
          nom: "Impédance complexe",
          formule: "Z = R + j·X &nbsp;·&nbsp; |Z| = √(R² + X²)",
          variables: [{ symbole: "X", description: "réactance (capacitive ou inductive)", unite: "Ω" }],
        },
        {
          nom: "Fréquence de coupure d'un filtre RC",
          formule: `f<sub>c</sub> = ${frac("1", "2π · R · C")}`,
          variables: [],
        },
      ],
    },
  ],

  // ----------------------------------------------------------- SCIENCES
  sciences: [
    {
      chapitre: "Mesures et unités",
      formules: [
        {
          nom: "Conversion d'unités (produit en croix)",
          formule: `${frac("a", "b")} = ${frac("c", "d")} &nbsp;⟺&nbsp; a·d = b·c`,
          variables: [],
        },
      ],
    },
    {
      chapitre: "Équations",
      formules: [
        {
          nom: "Produit en croix",
          formule: `${frac("a", "b")} = ${frac("c", "d")} &nbsp;⟺&nbsp; a·d = b·c`,
          variables: [],
        },
        {
          nom: "Règles des logarithmes",
          formule: "log(a·b) = log(a) + log(b) &nbsp;·&nbsp; log(a/b) = log(a) − log(b) &nbsp;·&nbsp; log(aⁿ) = n·log(a)",
          variables: [],
        },
        {
          nom: "Règles des puissances",
          formule: `aᵃ·a<sup>b</sup> = a<sup>a+b</sup> &nbsp;·&nbsp; (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup> &nbsp;·&nbsp; a<sup>-n</sup> = ${frac("1", "aⁿ")}`,
          variables: [],
        },
        {
          nom: "Équation du 2nd degré",
          formule: `x = ${frac("−b ± √(b² − 4ac)", "2a")}`,
          variables: [{ symbole: "a, b, c", description: "coefficients de ax² + bx + c = 0" }],
        },
        {
          nom: "Dérivée d'une puissance",
          formule: "f(x) = xⁿ &nbsp;⟹&nbsp; f'(x) = n·x<sup>n-1</sup>",
          variables: [],
        },
      ],
    },
    {
      chapitre: "Géométrie",
      formules: [
        {
          nom: "Théorème de Pythagore",
          formule: "a² + b² = c²",
          variables: [{ symbole: "c", description: "hypoténuse d'un triangle rectangle" }],
        },
        {
          nom: "Relation fondamentale de la trigonométrie",
          formule: "sin²θ + cos²θ = 1",
          variables: [],
        },
        {
          nom: "Nombre complexe (forme polaire)",
          formule: "z = a + j·b = r·(cos θ + j·sin θ) &nbsp;·&nbsp; r = √(a² + b²)",
          variables: [],
        },
      ],
    },
  ],
};
