/* French dictionary for pages/transform-order.html */
window.VM_FR = {
  strings: {
    "Transform order matters": "L'ordre des transformations compte",
    "Lumen 3D · Transform order matters": "Lumen 3D · L'ordre des transformations compte",
    "Same house, same two operations.": "Même maison, mêmes deux opérations.",
    "Left rotates, right translates.": "Gauche : rotation ; droite : translation.",
    "Then the second operation.": "Puis la seconde opération.",
    "The final poses differ.": "Les poses finales diffèrent.",
    "Matrices do not commute.": "Les matrices ne commutent pas.",
    "Scale and translate disagree too.": "Échelle et translation diffèrent aussi.",
    "Drag the angle and the vector.": "Fais glisser l'angle et le vecteur.",
    "✋ drag the angle slider or the teal vector": "✋ fais glisser le curseur d'angle ou le vecteur turquoise",
    "— M applies": "— M s'applique",
    "first (read right to left).": "d'abord (on lit de droite à gauche).",
    "then": "puis",
    "angle θ (CCW)": "angle θ (antihoraire)",
  },
  patterns: [
    ["Δ = ([-0-9.]+) u", "Δ = $1 u"],
    ["Δ = ([-0-9.]+)", "Δ = $1"],
    ["θ = ([-0-9.]+)°", "θ = $1°"],
    ["S ×([-0-9.]+) · T \\(([-0-9.]+), ([-0-9.]+)\\)", "S ×$1 · T ($2, $3)"],
  ],
};
