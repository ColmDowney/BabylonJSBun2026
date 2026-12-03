import {
  Scene, ArcRotateCamera, Vector3, HemisphericLight,
  MeshBuilder, Engine, StandardMaterial, Texture, Color3,
} from "@babylonjs/core";
import { type SceneData } from "../interfaces";

export default function createStartScene(engine: Engine) {
  let sceneData: SceneData = { scene: new Scene(engine) };

  const box = MeshBuilder.CreateBox("box", { size: 1.1 }, sceneData.scene);
  box.position = new Vector3(-1.5, 2.6, 0);
  const boxMat = new StandardMaterial("reflective", sceneData.scene);
  boxMat.ambientTexture = new Texture("./assets/reflectivity.png", sceneData.scene);
  box.material = boxMat;

  const sphere = MeshBuilder.CreateSphere("sphere", { diameter: 2, segments: 32 }, sceneData.scene);
  sphere.position.y = 1;
  const sphereMat = new StandardMaterial("crimsonMat", sceneData.scene);
  sphereMat.diffuseColor = new Color3(0.85, 0.2, 0.3);
  sphere.material = sphereMat;

  const ground = MeshBuilder.CreateGround("ground", { width: 6, height: 6 }, sceneData.scene);
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), sceneData.scene);
  light.intensity = 0.8;

  const camera = new ArcRotateCamera("camera1", -Math.PI / 2, Math.PI / 2.5, 10, new Vector3(0, 0, 0), sceneData.scene);
  camera.attachControl(true);

  sceneData.scene.registerBeforeRender(() => {
    box.rotation.x += 0.02;
    box.rotation.y += 0.03;
  });

  sceneData.box = box;
  sceneData.sphere = sphere;
  sceneData.ground = ground;
  sceneData.light = light;
  sceneData.camera = camera;
  return sceneData;
}
