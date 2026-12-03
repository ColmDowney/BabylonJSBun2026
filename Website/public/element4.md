## Element 4: Collisions, GUI & Physics Spheres

This scene demonstrates Havok physics collisions between a player-controlled character, dynamic physics objects, and an on-screen BabylonJS GUI that updates in real time when collisions occur.

### What I Changed
To visually separate this scene from Element 3's crates, I replaced the falling boxes with dynamic 3D spheres (`MeshBuilder.CreateSphere`) paired with `PhysicsShapeType.SPHERE` Havok colliders and higher restitution (`0.85`) so they bounce and roll naturally on impact. I also applied a custom `ball.jpg` diffuse texture to both spheres, changed the ground material to a slate-blue tone, and kept the collision callbacks active so the GUI updates live whenever the balls hit the ground or player.

### Controls
* **W / A / S / D (or Arrow keys):** Move the character and collide with the balls
* **Spacebar:** Jump
* **Mouse drag & scroll:** Orbit and zoom the camera