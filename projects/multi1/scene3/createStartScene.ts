import {
  Scene, ArcRotateCamera, Vector3, HemisphericLight,
  MeshBuilder, Engine, StandardMaterial, Texture, Color3,
} from "@babylonjs/core";
import { type SceneData } from "../interfaces";

export default function createStartScene(engine: Engine) {
  let sceneData: SceneData = { scene: new Scene(engine) };

  const torus = MeshBuilder.CreateTorus("torus", { diameter: 1.0, thickness: 0.45, tessellation: 20 }, sceneData.scene);
  torus.position = new Vector3(-1.2, 2.3, 0.8);
  const torusMat = new StandardMaterial("reflective", sceneData.scene);
  torusMat.ambientTexture = new Texture("./assets/reflectivity.png", sceneData.scene);
  torus.material = torusMat;

  const sphere = MeshBuilder.CreateSphere("sphere", { diameter: 2, segments: 32 }, sceneData.scene);
  sphere.position.y = 1;
  const sphereMat = new StandardMaterial("emeraldMat", sceneData.scene);
  sphereMat.diffuseColor = new Color3(0.18, 0.75, 0.45);
  sphere.material = sphereMat;

  const ground = MeshBuilder.CreateGround("ground", { width: 6, height: 6 }, sceneData.scene);
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), sceneData.scene);
  light.intensity = 0.8;

  const camera = new ArcRotateCamera("camera1", -Math.PI / 2, Math.PI / 2.5, 10, new Vector3(0, 0, 0), sceneData.scene);
  camera.attachControl(true);

  sceneData.scene.registerBeforeRender(() => {
    torus.rotation.y += 0.03;
    torus.rotation.x += 0.02;
  });

  sceneData.torus = torus;
  sceneData.sphere = sphere;
  sceneData.ground = ground;
  sceneData.light = light;
  sceneData.camera = camera;
  return sceneData;
}
