import {
Scene,
ArcRotateCamera,
Vector3,
HemisphericLight,
MeshBuilder,
Engine,
StandardMaterial,
Texture,
Color3,
} from "@babylonjs/core";

import { type SceneData } from "../interfaces";

function createBox(scene: Scene) {
let box = MeshBuilder.CreateBox("box", { size: 1 }, scene);
box.position.x = -1.5; // Moved to the left
box.position.y = 3;

// Applied the texture from your cylinder
var texture = new StandardMaterial("reflective", scene);
texture.ambientTexture = new Texture("./assets/reflectivity.png", scene);
texture.diffuseColor = new Color3(1, 1, 1);
box.material = texture;

return box;
}

function createLight(scene: Scene) {
const light = new HemisphericLight("light", new Vector3(0, 1, 0), scene);
light.intensity = 0.7;
return light;
}

function createSphere(scene: Scene) {
let sphere = MeshBuilder.CreateSphere(
"sphere",
{ diameter: 2, segments: 32 },
scene,
);
sphere.position.y = 1;
return sphere;
}

function createGround(scene: Scene) {
let ground = MeshBuilder.CreateGround(
"ground",
{ width: 6, height: 6 },
scene,
);
return ground;
}

function createArcRotateCamera(scene: Scene) {
let camAlpha = -Math.PI / 2,
camBeta = Math.PI / 2.5,
camDist = 10,
camTarget = new Vector3(0, 0, 0);
let camera = new ArcRotateCamera(
"camera1",
camAlpha,
camBeta,
camDist,
camTarget,
 scene,
);
camera.attachControl(true);
return camera;
}
export default function createStartScene(engine: Engine) {
let sceneData: SceneData = { scene: new Scene(engine) };

sceneData.box = createBox(sceneData.scene);
sceneData.light = createLight(sceneData.scene);
sceneData.sphere = createSphere(sceneData.scene);
sceneData.ground = createGround(sceneData.scene);
sceneData.camera = createArcRotateCamera(sceneData.scene);
return sceneData;
}