/* French dictionary for pages/triangle-raster.html */
window.VM_FR = {
  strings: {
    "Triangle rasterization": "Rastérisation d'un triangle",
    "Lumen 3D · Triangle rasterization": "Lumen 3D · Rastérisation d'un triangle",
    "A triangle over a pixel grid.": "Un triangle sur une grille de pixels.",
    "Edge AB keeps one half-plane.": "L'arête AB garde un demi-plan.",
    "Edge BC adds a second one.": "L'arête BC ajoute un second demi-plan.",
    "The intersection is the triangle.": "L'intersection est le triangle.",
    "Test each pixel centre, row by row.": "Test de chaque centre, ligne par ligne.",
    "Fill where all three tests pass.": "On remplit si les trois tests passent.",
    "Only the bounding box is tested.": "Seule la boîte englobante est testée.",
    "Drag the vertices.": "Fais glisser les sommets.",
    "✋ drag A, B or C": "✋ fais glisser A, B ou C",
    "inside ⇔": "intérieur ⇔",
    "current pixel": "pixel courant",
    "edge values at P (cell²)": "valeurs des arêtes en P (cell²)",
    "counters": "compteurs",
    "tested": "testés",
    "filled": "remplis",
  },
  patterns: [
    ["([0-9]+) × ([0-9]+) pixel grid", "grille de pixels : $1 × $2"],
    ["bbox ([0-9]+) × ([0-9]+) cells", "bbox $1 × $2 cellules"],
  ],
};
