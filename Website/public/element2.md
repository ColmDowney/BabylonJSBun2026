## Element 2: The Village Environment

This scene builds a small countryside village using merged meshes, instanced houses, a heightmap terrain, a skybox, and 2D tree sprites, along with a toggleable audio button in the top-right corner.

### What I Changed
I transformed the original daytime village into a night-time scene by darkening the skybox and shifting the hemispheric light to a cool silver-blue moonlight tint. I also recoloured the small houses red so they stand out in the twilight, increased the height of the trees, tinted them to match the night lighting, and repositioned the two forest patches to frame both sides of the village evenly. Finally, I swapped the daytime bird audio for a looping late-night cicada ambience track (`nightAudio.wav`) using `CreateSoundAsync`.

### Controls
* **Top-right speaker button (`🔇` / `🔊`):** Toggle the night-time ambience audio on or off
* **Left-click & drag:** Rotate around the village
* **Scroll wheel:** Zoom in and out