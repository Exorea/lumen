/* French dictionary for pages/lambert.html (reference example). */
window.VM_FR = {
  strings: {
    "Lambert's cosine law": "Loi du cosinus de Lambert",
    "Lumen 3D · Lambert's cosine law": "Lumen 3D · Loi du cosinus de Lambert",
    "A surface faces the light.": "Une surface face à la lumière.",
    "Tilt it: the beam spreads.": "On l'incline : le faisceau s'étale.",
    "Footprint = w / cos θ.": "Empreinte = w / cos θ.",
    "Brightness = n · L = cos θ.": "Luminosité = n · L = cos θ.",
    "Past 90°: no light at all.": "Au-delà de 90° : aucune lumière.",
    "Same law, on a sphere.": "Même loi, sur une sphère.",
    "Your turn: tilt the surface and watch cos θ change.": "À toi : incline la surface et observe cos θ changer.",
    "✋ drag the end of the surface": "✋ fais glisser le bout de la surface",
    "each patch: max(0, n·L)": "chaque facette : max(0, n·L)",
    "footprint =": "empreinte =",
    "· footprint =": "· empreinte =",
  },
  patterns: [
    ["footprint = w / cos θ = ([0-9.]+) w", "empreinte = w / cos θ = $1 w"],
  ],
};
