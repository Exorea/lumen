/* French dictionary for pages/scene-graph.html */
window.VM_FR = {
  strings: {
    "Scene graph (transform hierarchy)": "Graphe de scène (hiérarchie de transformations)",
    "Lumen 3D · Scene graph (transform hierarchy)": "Lumen 3D · Graphe de scène (hiérarchie de transformations)",
    "A robot arm and its tree.": "Un bras articulé et son arbre.",
    "Shoulder turns: all children follow.": "L'épaule tourne : tous les enfants suivent.",
    "Elbow turns: forearm and hand follow.": "Le coude tourne : avant-bras et main suivent.",
    "Wrist turns: only the hand follows.": "Le poignet tourne : seule la main suit.",
    "The hand pose is a matrix product.": "Pose de la main = produit de matrices.",
    "Sweeping the shoulder traces the hand path.": "Balayage de l'épaule = trajectoire de la main.",
    "Drag the joint handles.": "Fais glisser les poignées d'articulation.",
    "✋ drag the joint handles": "✋ fais glisser les poignées d'articulation",
    "world": "monde",
    "local": "locale",
    "— hand =": "— main =",
    "SCENE GRAPH": "GRAPHE DE SCÈNE",
    "shoulder": "épaule",
    "elbow": "coude",
    "hand": "main",
    "hand =": "main =",
    "fixed": "fixe",
    "M = T · R(θ), column vectors": "M = T · R(θ), vecteurs colonne",
  },
  patterns: [
    ["θ = ([-0-9.]+)°", "θ = $1°"],
    ["\\(([-0-9.]+), ([-0-9.]+)\\)", "($1, $2)"],
  ],
};
