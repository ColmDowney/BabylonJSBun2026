## Element 1: Lighting, Materials, and Shadows

This scene explores how different light sources and physically based (PBR) materials interact in BabylonJS. It places a floating sphere above a cube on a flat ground plane, lit by five separate lights: a soft hemispheric light, a directional light casting blurred shadows onto the floor, a cyan point light, a red spotlight, and an overhead rectangular area light.

### What I Changed
To make the reflections from all five coloured lights much easier to see, I changed the sphere's `PBRMaterial` to a shiny gold metallic finish (`metallic = 0.9`, `roughness = 0.15`). I also added a gentle continuous rotation to the cube underneath so the highlights and shadows shift dynamically in real time.

### Controls
* **Left-click & drag:** Orbit the camera around the scene
* **Right-click & drag:** Pan the camera
* **Scroll wheel:** Zoom in and out