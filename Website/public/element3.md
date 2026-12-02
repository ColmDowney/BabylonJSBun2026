## Element 3: Character Controller & Havok Physics

This scene combines an animated 3D farmer character with Havok physics, solid tree colliders, and falling crates that react to gravity and collisions.

### What I Changed
I replaced the default grey floor with a green grass ground material and updated the falling boxes to use a custom `rock.png` texture instead of the original wood texture, increasing their bounciness (`restitution = 0.85`) so they bounce realistically on impact. I also spread the 3D trees out around the edges of the yard to open up more space to walk around.

### Controls
* **W / A / S / D (or Arrow keys):** Move the character around the yard
* **Spacebar:** Jump
* **Mouse drag & scroll:** Orbit and zoom the camera