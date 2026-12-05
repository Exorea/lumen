/* French dictionary for pages/pixels.html */
window.VM_FR = {
  strings: {
    "Pixels and raster images": "Pixels et images matricielles",
    "Lumen 3D · Pixels and raster images": "Lumen 3D · Pixels et images matricielles",
    "✋ drag the square, pick a resolution": "✋ fais glisser le carré, choisis une résolution",
    "A smooth picture of shapes.": "Une image lisse de formes.",
    "The zoom window finds the roof.": "La fenêtre de zoom trouve le toit.",
    "Each cell takes its centre colour.": "Chaque case prend la couleur du centre.",
    "Zoom in: the pixels get big.": "On zoome : les pixels grossissent.",
    "One pixel holds three numbers.": "Un pixel contient trois nombres.",
    "Count the bytes of the image.": "Comptons les octets de l'image.",
    "Drag the square or the slider.": "Glisse le carré ou le curseur.",
    "each 0–255": "chacun 0–255",
    "now": "maintenant",
    "the pixel colour": "la couleur du pixel",
    "3 bytes per pixel": "3 octets par pixel",
    "resolution": "résolution",
    "vector picture": "image vectorielle",
  },
  patterns: [
    ["pixel \\(([-0-9.]+), ([-0-9.]+)\\)", "pixel ($1, $2)"],
    ["raster image · ([-0-9.]+) × ([-0-9.]+)", "image matricielle · $1 × $2"],
    ["([-0-9.]+) × ([-0-9.]+) = ([-0-9.]+) pixels", "$1 × $2 = $3 pixels"],
    ["([-0-9.]+) × 3 bytes = ([-0-9.]+) bytes", "$1 × 3 octets = $2 octets"],
    ["([-0-9.]+) × 3 = ([-0-9.]+) bytes", "$1 × 3 = $2 octets"],
  ],
};
