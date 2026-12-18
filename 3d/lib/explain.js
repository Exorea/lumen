/* Lumen 3D — short explanations shown by the "i" button (keyed by page file name). */
window.VM_EXPLAIN = {

pixels: `<h2>Pixels and raster images</h2>
<p>A screen cannot draw a smooth circle or a slanted edge: it only lights up a grid of tiny squares, the <b>pixels</b>. A raster image is just that grid, stored row by row.</p>
<p>Each pixel holds three numbers, the intensities of red, green and blue, usually from 0 to 255 (one byte each). A 1920 × 1080 image therefore holds about 2 million pixels and 6 million bytes.</p>
<p>Turning shapes into pixels means choosing a colour for each cell, here by looking at the colour under its centre. With too few pixels, edges turn into visible staircases: resolution is a trade-off between detail and memory.</p>`,

rgb: `<h2>Additive RGB colour</h2>
<p>Screens make colour with light, not paint. Each pixel contains three small emitters, red, green and blue, and our eyes add up what they send. This is <b>additive</b> mixing: red + green gives yellow, green + blue gives cyan, red + blue gives magenta, and all three at full power give white.</p>
<p>A colour is therefore a triple <code>(R, G, B)</code>. Black is <code>(0, 0, 0)</code>, all lights off. Dimming one channel shifts the mix: remove red from white and you get cyan.</p>
<p>This is why rendering computes three numbers per pixel: every lighting formula in this series is applied to red, green and blue separately.</p>`,

"axes-3d": `<h2>3D coordinate system</h2>
<p>To place anything in a 3D scene, we pick an origin and three perpendicular axes, <b>x</b>, <b>y</b> and <b>z</b>. A point is then three numbers: how far to go along each axis.</p>
<p>Dropping a point straight down to the floor and then onto the axes builds a box whose sides are exactly its coordinates. That box only becomes obvious when the camera moves, because a single picture flattens depth.</p>
<p>Graphics systems also fix the orientation: in a <b>right-handed</b> frame, turning x towards y makes a screw advance along z (x × y = z). Mixing right- and left-handed conventions is a classic source of mirrored scenes.</p>`,

mesh: `<h2>Mesh: vertices, edges, faces</h2>
<p>Graphics cards do not draw curved surfaces. They draw <b>triangles</b>. A 3D object is stored as a mesh: a list of points (vertices) and a list of faces, each face being just three vertex numbers.</p>
<p>A sphere is approximated by many small flat triangles. Subdividing each triangle into four and pushing the new points onto the sphere makes the approximation smoother, at the cost of four times more triangles each time.</p>
<p>For any closed mesh without holes, Euler's formula <code>V − E + F = 2</code> holds, whatever the level of detail. It is a handy check that a mesh is well built.</p>`,

normals: `<h2>Face normals</h2>
<p>To light a surface, the renderer must know which way it faces. That direction is the <b>normal</b>: a vector of length 1, perpendicular to the face.</p>
<p>For a triangle ABC, the cross product <code>AB × AC</code> is perpendicular to both edges, so to the face. Dividing by its length gives the unit normal n.</p>
<p>The order of the vertices matters: swapping two of them flips the cross product, and the normal points inward. That is why meshes use a consistent <b>winding order</b> (usually counter-clockwise seen from outside). Normals then drive lighting (n·L) and back-face culling.</p>`,

trs: `<h2>Translate, rotate, scale</h2>
<p>Every object is modelled once, around its own origin, and then placed in the scene with three basic transformations: <b>scale</b> (size), <b>rotate</b> (orientation) and <b>translate</b> (position).</p>
<p>Each one is a 4 × 4 matrix, and they combine into a single matrix <code>M = T · R · S</code>. Applied to a point, it scales first, then rotates, then translates (read right to left).</p>
<p>This order is the usual convention because it keeps each operation intuitive: scaling and rotating around the object's own centre, before moving it. The graphics card then applies the same matrix to every vertex.</p>`,

"matrix-transform": `<h2>Matrix as a transformation</h2>
<p>A 2 × 2 matrix is a recipe for moving every point of the plane. Its two columns tell where the unit arrows <b>i</b> and <b>j</b> go; every other point follows, because <code>(x, y)</code> is just x steps of i plus y steps of j.</p>
<p>This is why grids stay grids: straight lines stay straight and parallel lines stay parallel. Rotations, scalings, shears and mirrors are all matrices.</p>
<p>The <b>determinant</b> <code>ad − bc</code> is the area of the transformed unit square: it says how much areas grow. When it is negative, the shape is flipped like in a mirror.</p>`,

"transform-order": `<h2>Transform order matters</h2>
<p>Rotating then translating does not give the same result as translating then rotating. In the second case the object is first moved away from the origin, so the rotation (around the origin) swings it along a big arc.</p>
<p>In matrix terms, <code>T · R ≠ R · T</code>: matrix multiplication is not commutative. The matrix closest to the point acts first.</p>
<p>Engines therefore fix a standard order (scale, then rotate, then translate) and give each object its own local origin, so that rotations happen around the object and not around the world.</p>`,

"homogeneous-coords": `<h2>Homogeneous coordinates</h2>
<p>A 2 × 2 matrix can rotate or scale, but it can never translate: the origin always stays put. The trick is to add one coordinate, <b>w</b>, and write a 2D point as <code>(x, y, 1)</code>.</p>
<p>Geometrically, the plane is lifted to height w = 1 in 3D. A 3 × 3 shear in that space slides the whole plane sideways: seen from inside the plane, it is a translation. The same idea gives 4 × 4 matrices for 3D.</p>
<p>A point <code>(x, y, w)</code> with another w stands for <code>(x/w, y/w)</code>. This division by w is exactly what perspective projection uses later.</p>`,

"scene-graph": `<h2>Scene graph</h2>
<p>Complex objects are built from parts attached to each other: a hand on a forearm, on an upper arm, on a shoulder. Each part stores only its <b>local</b> transform, relative to its parent.</p>
<p>The world position of a part is the product of all transforms from the root down to it: <code>M_world = M_parent · M_local</code>. Turn the shoulder and the whole arm follows; turn the wrist and only the hand moves.</p>
<p>This tree, the <b>scene graph</b>, is how games animate characters, how solar systems keep moons around planets, and how editors group objects.</p>`,

perspective: `<h2>Perspective projection</h2>
<p>A camera turns a 3D scene into a flat picture. Imagine a screen placed between the eye and the object: each point of the object sends a ray to the eye, and the picture is where those rays cross the screen.</p>
<p>The triangles formed by the eye, the screen and the object are similar (Thales' theorem), which gives the rule <code>x′ = d·x / z</code>, <code>y′ = d·y / z</code>, with z the depth and d the distance to the screen.</p>
<p>Dividing by z is what makes far objects small: twice as far, half as big. Moving the screen (changing d) zooms the whole picture.</p>`,

"perspective-divide": `<h2>Perspective divide</h2>
<p>Identical posts placed at depths 2, 4 and 6 appear on the image plane with heights proportional to 1/2, 1/4 and 1/6: the image height is <code>y′ = d·y / z</code>.</p>
<p>Graphics cards compute this with homogeneous coordinates: the projection matrix copies the depth into the fourth coordinate, <code>w = z</code>, and the hardware then divides x and y by w. This step is called the <b>perspective divide</b>.</p>
<p>Because it is a division, it cannot be done by a matrix alone. That is the one non-linear step of the whole 3D pipeline.</p>`,

"ortho-vs-perspective": `<h2>Orthographic vs perspective</h2>
<p>Perspective projection sends all rays to a single eye: far objects shrink and parallel lines meet at a vanishing point, like in a photo.</p>
<p>Pull the eye back to infinity and the rays become parallel. That is <b>orthographic</b> projection: sizes no longer depend on distance, and parallel lines stay parallel as long as they do not point at the camera. A line in the view direction projects to a single point.</p>
<p>Games and films use perspective because it looks natural. Technical drawing, CAD, maps and many strategy games use orthographic views because the lengths of front-facing objects can be measured directly on the picture.</p>`,

"frustum-clipping": `<h2>View frustum and clipping</h2>
<p>A camera only sees what lies inside a truncated pyramid, the <b>frustum</b>, bounded by a near plane, a far plane and four side planes.</p>
<p>Objects completely outside are skipped early (<b>culling</b>), which saves a lot of work. A triangle that crosses a plane is cut (<b>clipping</b>): the part outside is dropped and new vertices are created exactly on the plane, so the remaining polygon fits inside.</p>
<p>Each plane is a simple test: a point is kept if <code>n · p + d ≥ 0</code>. Clipping against the near plane also prevents dividing by a depth close to zero.</p>`,

"coordinate-spaces": `<h2>Coordinate spaces</h2>
<p>A vertex travels through several coordinate systems before reaching the screen. In <b>object space</b> it is stored relative to its own model. The model matrix places it in <b>world space</b>, among the other objects.</p>
<p>The view matrix re-expresses the world as seen from the camera (<b>view space</b>: camera at the origin, looking down −z). The projection matrix and the divide by w then flatten it, and the viewport maps the result to <b>screen</b> pixels.</p>
<p>The whole chain is <code>Viewport((P · V · M · p) ÷ w)</code>. Knowing which space a number lives in is half of debugging a renderer.</p>`,

bresenham: `<h2>Line drawing (Bresenham)</h2>
<p>To draw a line on a grid, we must choose exactly one pixel per column. Bresenham's algorithm does it with integers only: no division, no rounding, which made it fast on early hardware and still makes it a classic.</p>
<p>It keeps an error term <code>D</code>. At each column it asks whether the ideal line passes above or below the midpoint between the two candidate pixels: if <code>D &gt; 0</code> it steps up (y++) and subtracts <code>2Δx</code>; it always adds <code>2Δy</code>.</p>
<p>The same incremental idea (update a value instead of recomputing it) is at the heart of all rasterization.</p>`,

"triangle-raster": `<h2>Triangle rasterization</h2>
<p>Rasterization decides which pixels a triangle covers. For each edge, an <b>edge function</b> (a 2D cross product) tells on which side of the edge a point lies.</p>
<p>A pixel centre is inside the triangle when it is on the inner side of all three edges: three signs, all positive. Only pixels inside the triangle's bounding box need testing.</p>
<p>Graphics cards run this test on many pixels in parallel. The three edge values, once normalised, are also the barycentric weights used to interpolate colours, depths and texture coordinates across the triangle.</p>`,

barycentric: `<h2>Barycentric coordinates</h2>
<p>Any point P inside triangle ABC can be written as a weighted mix <code>P = αA + βB + γC</code> with <code>α + β + γ = 1</code>. The weights are areas: α is the area of the small triangle PBC divided by the area of ABC.</p>
<p>At vertex A, α = 1 and the others are 0; on edge BC, α = 0. Outside the triangle, one weight becomes negative, which gives an inside test for free.</p>
<p>Renderers use these weights everywhere: to blend vertex colours, depths, normals and texture coordinates smoothly across each triangle.</p>`,

"painters-algorithm": `<h2>Painter's algorithm</h2>
<p>The simplest way to hide what is behind: sort the triangles by depth and paint them from the farthest to the nearest, like a painter who covers the background with the foreground.</p>
<p>It works for many scenes, but not all. Triangles that overlap in a cycle (A in front of B, B in front of C, C in front of A) cannot be ordered: whatever the order, one crossing is wrong. Sorting also costs time every frame.</p>
<p>The fix is to decide visibility per pixel rather than per triangle: that is the z-buffer.</p>`,

"z-buffer": `<h2>Z-buffer</h2>
<p>Alongside the colour image, the renderer keeps a second image, the <b>depth buffer</b>, storing for each pixel the depth of the nearest surface drawn so far. It starts at infinity.</p>
<p>When a new fragment arrives at a pixel, its depth is compared with the stored one. If it is nearer, colour and depth are overwritten; otherwise it is discarded. Triangles can be drawn in any order.</p>
<p>Interpenetrating surfaces come out right automatically, with their intersection line. The cost is memory and a comparison per fragment, which graphics cards do in hardware.</p>`,

"backface-culling": `<h2>Back-face culling</h2>
<p>On a closed object, the faces turned away from the camera are always hidden by the front ones. Skipping them saves roughly half of the work.</p>
<p>The test is a dot product: with n the face normal and v the vector from the face to the camera, the face is a back face when <code>n · v ≤ 0</code>. In practice graphics cards check the winding order of the projected triangle, which is equivalent.</p>
<p>Culling relies on consistent normals: a mesh with flipped faces shows holes. It must be turned off for open or double-sided surfaces such as leaves or cloth.</p>`,

antialiasing: `<h2>Anti-aliasing</h2>
<p>Sampling each pixel once, at its centre, makes a pixel fully in or fully out: edges become staircases (<b>jaggies</b>) that crawl when the scene moves. This is <b>aliasing</b>.</p>
<p>Anti-aliasing takes several samples per pixel. The pixel colour becomes the fraction of samples inside the shape, its <b>coverage</b>: with 4 samples, 3 inside gives 75%.</p>
<p>Edge pixels get intermediate shades and the edge looks smooth. More samples cost more work; techniques like MSAA test coverage at several points but shade only once per pixel.</p>`,

lambert: `<h2>Lambert's cosine law</h2>
<p>A beam of light carries a fixed amount of energy. When it hits a surface at an angle, it spreads over a longer footprint, <code>w / cos θ</code>, so each bit of surface receives less: brightness falls as <code>cos θ</code>.</p>
<p>With unit vectors, <code>cos θ = n · L</code>, the dot product of the surface normal and the direction towards the light. Past 90° the surface faces away and gets nothing, hence <code>max(0, n · L)</code>.</p>
<p>This diffuse term, multiplied by the surface colour, is the base of almost every lighting model and gives objects their sense of volume.</p>`,

phong: `<h2>Phong reflection model</h2>
<p>Phong's model adds three terms. <b>Ambient</b>: a constant, standing for light bounced around the room. <b>Diffuse</b>: Lambert's <code>max(0, N · L)</code>. <b>Specular</b>: a shiny highlight, strongest when the reflected light ray R points at the viewer V.</p>
<p>The highlight is <code>max(0, R · V)ⁿ</code>: the exponent n (shininess) makes it small and sharp (polished) or broad (matte).</p>
<p>Blinn-Phong replaces R · V by N · H, with H halfway between L and V: cheaper and closer to reality. Not physically exact, but it shaped decades of real-time graphics.</p>`,

"shading-models": `<h2>Flat, Gouraud and Phong shading</h2>
<p>The same lighting formula can be evaluated at different places. <b>Flat</b> shading computes it once per face: facets are visible.</p>
<p><b>Gouraud</b> shading computes it at the vertices and blends the colours across each triangle: smooth, cheap, but a highlight that falls between vertices is smeared or missed, and it jumps when the light moves.</p>
<p><b>Phong</b> shading blends the normals instead and computes lighting at every pixel: round, stable highlights. Modern hardware does per-pixel lighting by default.</p>`,

"shadow-mapping": `<h2>Shadow mapping</h2>
<p>A point is in shadow if something sits between it and the light. Shadow mapping answers this in two passes.</p>
<p>First, the scene is rendered from the light's point of view, keeping only depths: the <b>shadow map</b> stores, in each direction, the distance to the nearest surface the light reaches.</p>
<p>Then, from the camera, each visible point is projected into the light's view and its distance compared with the stored one. Farther than the map: something blocks the light. A small <b>bias</b> prevents surfaces from shadowing themselves (shadow acne).</p>`,

"uv-mapping": `<h2>UV mapping</h2>
<p>A texture is a 2D image, but the object is 3D. UV mapping decides which part of the image goes on which part of the surface by giving each vertex two extra numbers, <b>(u, v)</b>, its position in the image (from 0 to 1).</p>
<p>Think of unfolding the object flat, like the net of a cube, laying it on the image, then folding it back: each face carries its piece of picture.</p>
<p>Between vertices, (u, v) is interpolated across the triangle, so the texture follows the surface as the object moves. Artists spend real effort on good unwraps with little stretching.</p>`,

"perspective-correct": `<h2>Perspective-correct interpolation</h2>
<p>Interpolating texture coordinates linearly across the screen (<b>affine</b> mapping) is wrong in perspective: equal steps on screen are not equal steps on the floor. Squares warp and the diagonal seam between two triangles shows a kink.</p>
<p>The fix: interpolate <code>u/w</code>, <code>v/w</code> and <code>1/w</code>, which do vary linearly on screen, then divide to recover u and v at each pixel.</p>
<p>Early consoles skipped this division and their textures wobbled. Today the hardware always does it.</p>`,

"texture-filtering": `<h2>Texture filtering</h2>
<p>When a texture is magnified, each screen pixel falls somewhere between texel centres. <b>Nearest</b> filtering takes the closest texel: crisp but blocky.</p>
<p><b>Bilinear</b> filtering blends the four surrounding texels, weighted by the fractional position (fu, fv): two horizontal blends, then one vertical blend. The result is smooth gradients instead of blocks.</p>
<p>Pixel-art games choose nearest on purpose; most 3D scenes use bilinear, or trilinear when combined with mipmaps.</p>`,

mipmapping: `<h2>Mipmapping</h2>
<p>Far away, one screen pixel covers many texels. Sampling a single texel then picks almost random colours: the floor shimmers with moiré patterns.</p>
<p>A <b>mipmap</b> is a pyramid of pre-shrunk copies of the texture, each half the size of the previous one, every texel being the average of 2 × 2 texels above it.</p>
<p>For each pixel, the renderer estimates how many texels it covers and picks the level <code>log₂(footprint)</code>. Far surfaces read small, pre-averaged images: stable, smooth, and faster thanks to better cache use. It costs only one third more memory.</p>`,

"normal-mapping": `<h2>Normal mapping</h2>
<p>Lighting depends on the normal, not on the geometry itself. A <b>normal map</b> is a texture whose colours encode a normal direction for every texel (R, G, B = x, y, z), so it is mostly bluish (pointing straight out).</p>
<p>The renderer uses these normals instead of the flat face normal when computing <code>max(0, n · L)</code>. Grooves, bricks and scratches then catch and lose the light as if they were real.</p>
<p>The surface stays flat: seen edge-on, or in its silhouette, the illusion disappears. It is a cheap way to add detail without millions of triangles.</p>`,

"ray-tracing": `<h2>Ray tracing</h2>
<p>Ray tracing reverses the direction of light: for each pixel, a ray leaves the eye, passes through the pixel and travels into the scene.</p>
<p>The renderer finds the first object the ray hits and computes its colour there, using the normal and the lights. A ray that hits nothing gets the sky colour.</p>
<p>It is simple and physically natural: shadows, reflections and refractions come from sending more rays from the hit point. The cost is one or more ray-scene intersection searches per pixel, which is why acceleration structures and dedicated hardware matter.</p>`,

"ray-sphere": `<h2>Ray-sphere intersection</h2>
<p>A ray is <code>P(t) = O + t·d</code>. It hits a sphere of centre C and radius r when <code>|P(t) − C|² = r²</code>. Expanding gives a quadratic in t: <code>a t² + b t + c = 0</code>.</p>
<p>The discriminant <code>Δ = b² − 4ac</code> decides everything: negative, the ray misses; zero, it grazes the sphere; positive, it enters at t₁ and leaves at t₂.</p>
<p>The visible hit is the smallest positive t. The normal there, <code>(P − C) / r</code>, feeds the lighting. This is the high-school quadratic running millions of times per image.</p>`,

"shadow-rays": `<h2>Shadow rays</h2>
<p>Once a ray hits a surface at P, the renderer asks whether P sees the light. It sends a second ray, the <b>shadow ray</b>, from P towards the light.</p>
<p>If anything is hit before reaching the light, P is in shadow; otherwise it is lit. Sweeping P along the floor draws the shadow behind each object.</p>
<p>Real lights have a size. Sending several shadow rays to different points of the light and counting how many get through gives partial shadow, the soft <b>penumbra</b> around hard shadows.</p>`,

"reflection-refraction": `<h2>Reflection and refraction</h2>
<p>When a ray hits a mirror, it bounces: <code>R = D − 2(D·N)N</code>, the angle in equals the angle out. When it enters glass, part of it bends according to Snell's law, <code>n₁ sin θ₁ = n₂ sin θ₂</code>.</p>
<p>The renderer follows these new rays recursively, so each pixel builds a tree of rays (reflected and transmitted). A depth limit stops the recursion.</p>
<p>Inside glass, beyond the critical angle, no ray can leave: total internal reflection, the effect behind optical fibres and sparkling diamonds.</p>`,

bvh: `<h2>Bounding volume hierarchy</h2>
<p>Testing every ray against every object is far too slow: a scene can hold millions of triangles. A <b>BVH</b> wraps groups of objects in boxes, boxes in bigger boxes, up to one root box around everything.</p>
<p>A ray first tests the root box. If it misses a box, everything inside is skipped at once; if it hits, the ray looks at the two child boxes, and so on down to a few objects.</p>
<p>Instead of n tests, a ray needs roughly <code>log₂ n</code>. This structure, built once per frame or per scene, is what makes ray tracing practical.</p>`,

"path-tracing": `<h2>Path tracing</h2>
<p>Light bounces many times: the floor near a red wall turns slightly pink. Path tracing simulates this by following each camera ray through several random bounces until it reaches a light or gives up.</p>
<p>One path gives a very noisy estimate: either it finds the light or not. Averaging many paths per pixel converges to the true image (a Monte Carlo method). The noise falls as <code>1/√N</code>: four times more samples halve it.</p>
<p>This is how film rendering works. Real-time path tracing relies on few samples plus clever denoising.</p>`,

bezier: `<h2>Bézier curves</h2>
<p>A cubic Bézier curve is defined by four control points. The curve starts at the first and ends at the last; the two middle points pull it like magnets without being touched.</p>
<p><b>De Casteljau's</b> construction draws it with nothing but linear interpolation: take the point at fraction t on each control segment, repeat on the new segments, and the last point is <code>B(t)</code>.</p>
<p>The curve always stays inside the convex hull of its control points and starts tangent to the first segment. Fonts, vector drawings and animation paths are all made of Bézier curves.</p>`,

subdivision: `<h2>Subdivision surfaces</h2>
<p>Modelling a smooth shape point by point is tedious. Subdivision starts from a coarse control cage and refines it repeatedly with simple averaging rules.</p>
<p>In 2D, Chaikin's corner cutting replaces each edge by points at 1/4 and 3/4: a square turns into an octagon, then a smoother and smoother closed curve. In 3D, <b>Catmull–Clark</b> splits each quad into four and moves points towards weighted averages of their neighbours.</p>
<p>After a few levels the surface is smooth, while artists still edit only the few points of the cage. Animated films have used this technique since the late 1990s.</p>`,

pbr: `<h2>Physically based rendering</h2>
<p>PBR describes materials with a few physical parameters instead of ad-hoc ones. <b>Roughness</b> says how scattered the tiny surface facets are: low roughness gives a sharp mirror-like highlight, high roughness a broad soft one.</p>
<p><b>Metalness</b> says whether the material is a metal: metals have no diffuse colour and tint their reflections; non-metals have a coloured diffuse layer under a white, weak reflection (about 4% head-on).</p>
<p>The <b>Fresnel</b> effect makes every surface more reflective at grazing angles. Because the parameters are physical, materials look right under any lighting.</p>`,

"ray-marching": `<h2>Ray marching and distance fields</h2>
<p>A <b>signed distance function</b> gives, for any point, the distance to the nearest surface (negative inside). Shapes are then formulas, not triangles.</p>
<p>Ray marching uses it to advance safely: at each step the ray can jump forward by the distance value, since no surface is closer than that. Near a surface the jumps shrink; when the distance is almost zero, the ray has hit.</p>
<p>Distance functions combine easily: <code>min</code> merges shapes, and a smooth minimum blends them like liquid. This is the technique behind many shader art demos.</p>`,

};
