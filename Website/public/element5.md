## Element 5: Multi-Scene Switcher & Animated Primitives

This scene demonstrates how to manage multiple independent 3D BabylonJS scenes within a single application, overlaid with a persistent BabylonJS GUI bar that switches the active render loop on the fly.

### What I Changed
* **Descriptive GUI Navigation & Active State:** Replaced the generic numbered buttons (`1`–`4`) with descriptive shape labels (`Box`, `Cylinder`, `Torus`, `Tube`) and added active highlight styling (`#8e44ad` vs `#4a235a`) so the selected scene is immediately clear.
* **Distinct Scene Colour Themes:** Applied four distinct `StandardMaterial` finishes to the central sphere across each scene—crimson red in Scene 1, royal blue in Scene 2, emerald green in Scene 3, and golden amber in Scene 4—so switching scenes gives instant visual feedback.
* **Real-Time Render Loop Animations:** Added `scene.registerBeforeRender` rotation callbacks to each secondary primitive (box, cylinder, torus, and tube) so every scene features smooth, continuous 3D motion.

### Controls
* **Bottom GUI Buttons (`Box` / `Cylinder` / `Torus` / `Tube`):** Switch between the four 3D scenes
* **Left-click & drag:** Orbit the camera around the active scene
* **Scroll wheel:** Zoom in and out