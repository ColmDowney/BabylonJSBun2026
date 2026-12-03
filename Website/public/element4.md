## Element 4: Collisions, GUI & Physics Spheres

This scene demonstrates Havok physics collisions between a player-controlled character, dynamic physics objects, and an on-screen BabylonJS GUI that updates in real time whenever collisions occur.

### What I Changed
* **Replaced Crates with Bouncy Spheres:** Swapped the two falling boxes for 3D spheres (`MeshBuilder.CreateSphere`) paired with `PhysicsShapeType.SPHERE` Havok colliders and increased the restitution on both the spheres and the ground to `0.95` so the balls bounce high and roll naturally on impact.
* **Custom Textures & Floor Material:** Applied a custom `ball.png` diffuse texture to both spheres, changed the ground material to a slate-blue tone, and renamed the ground mesh from `"ground"` to `"floor"` so the collision readout displays `"floor"` on impact.
* **Purple GUI & Custom Header:** Restyled the BabylonJS GUI grid panels and interactive button in shades of purple, changed the main header text from `"Hello World"` to `"Greetings Earthlings"`, and adjusted its font size (`16px`) so it fits cleanly on a single line.

### Controls
* **W / A / S / D (or Arrow keys):** Move the character around the yard and collide with the balls
* **Spacebar:** Jump
* **Click Me! button (top GUI):** Toggle button state
* **Mouse drag & scroll:** Orbit and zoom the camera